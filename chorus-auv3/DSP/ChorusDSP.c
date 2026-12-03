#include "ChorusDSP.h"

#include <math.h>
#include <stdatomic.h>
#include <stdlib.h>
#include <string.h>

// ---- Strojenie brzmienia -------------------------------------------------------------

#define BASE_DELAY_MS     7.0f   // środek modulacji
#define MAX_SWING_MS      3.5f   // przy DEPTH = 1: 3.5 … 10.5 ms
#define MIN_RATE_HZ       0.1f
#define RATE_SPAN         60.0f  // RATE 0…1 → 0.1 … 6 Hz (wykładniczo)
#define PRE_LPF_HZ        7500.0 // filtr antyaliasingowy przed BBD
#define POST_LPF_HZ       6000.0 // filtr rekonstrukcyjny po BBD (4. rzędu)
#define WET_HPF_HZ        90.0   // mniej basu w torze efektu – czystszy dół
#define BRIGHT_SHELF_HZ   2500.0 // tryb Bright: podbicie wysokich
#define BRIGHT_SHELF_DB   6.0
#define SMOOTH_MS         30.0
#define MAX_DELAY_MS      20.0

#define PI_D 3.14159265358979323846

// ---- Filtry ---------------------------------------------------------------------------

typedef struct { float b0, b1, b2, a1, a2, z1, z2; } Biquad;

static inline float bq_run(Biquad *f, float x) {
    float y = f->b0 * x + f->z1;
    f->z1 = f->b1 * x - f->a1 * y + f->z2;
    f->z2 = f->b2 * x - f->a2 * y;
    return y;
}

static void bq_set(Biquad *f, double b0, double b1, double b2, double a0, double a1, double a2) {
    f->b0 = (float)(b0 / a0); f->b1 = (float)(b1 / a0); f->b2 = (float)(b2 / a0);
    f->a1 = (float)(a1 / a0); f->a2 = (float)(a2 / a0);
}

static void bq_lowpass(Biquad *f, double fs, double fc, double q) {
    double w = 2.0 * PI_D * fc / fs, c = cos(w), a = sin(w) / (2.0 * q);
    bq_set(f, (1 - c) / 2, 1 - c, (1 - c) / 2, 1 + a, -2 * c, 1 - a);
}

static void bq_highshelf(Biquad *f, double fs, double fc, double gainDb) {
    double A = pow(10.0, gainDb / 40.0), w = 2.0 * PI_D * fc / fs, c = cos(w), s = sin(w);
    double alpha = s / 2.0 * sqrt(2.0); // nachylenie S = 1
    double k = 2.0 * sqrt(A) * alpha;
    bq_set(f,
           A * ((A + 1) + (A - 1) * c + k),
           -2 * A * ((A - 1) + (A + 1) * c),
           A * ((A + 1) + (A - 1) * c - k),
           (A + 1) - (A - 1) * c + k,
           2 * ((A - 1) - (A + 1) * c),
           (A + 1) - (A - 1) * c - k);
}

static void bq_clear(Biquad *f) { f->z1 = f->z2 = 0.0f; }

// ---- Stan -----------------------------------------------------------------------------

typedef struct {
    Biquad pre;        // przed linią opóźniającą
    Biquad post[2];    // po linii (kaskada = 4. rząd)
    Biquad shelf;      // tryb Bright
    float hpfState, hpfPrevIn;
} Channel;

struct ChorusDSP {
    _Atomic float target[CHORUS_PARAM_COUNT];
    float value[CHORUS_PARAM_COUNT]; // wygładzone
    float smoothCoef;
    float hpfCoef;

    double fs;
    int channels;
    float *line;   // channels × size
    int size, mask, writePos;
    float lfoPhase;
    float maxDelaySamples;

    Channel ch[CHORUS_MAX_CHANNELS];
};

static const float kDefaults[CHORUS_PARAM_COUNT] = {
    0.35f, // RATE ≈ 0.4 Hz
    0.60f, // DEPTH
    0.50f, // MIX 50/50 – klasyczny chorus
    0.0f   // MODE Standard
};

float chorus_default_param(int index) {
    return (index >= 0 && index < CHORUS_PARAM_COUNT) ? kDefaults[index] : 0.0f;
}

static float clamp01(float v) { return v < 0.0f ? 0.0f : (v > 1.0f ? 1.0f : v); }

ChorusDSP *chorus_create(void) {
    ChorusDSP *d = (ChorusDSP *)calloc(1, sizeof(ChorusDSP));
    if (!d) return NULL;
    for (int i = 0; i < CHORUS_PARAM_COUNT; i++) {
        atomic_init(&d->target[i], kDefaults[i]);
        d->value[i] = kDefaults[i];
    }
    return d;
}

void chorus_destroy(ChorusDSP *d) {
    if (!d) return;
    free(d->line);
    free(d);
}

int chorus_prepare(ChorusDSP *d, double fs, int channels) {
    if (!d || fs <= 0.0 || channels < 1) return -1;
    if (channels > CHORUS_MAX_CHANNELS) channels = CHORUS_MAX_CHANNELS;

    int needed = (int)ceil(MAX_DELAY_MS * 0.001 * fs) + 8, size = 1;
    while (size < needed) size <<= 1;

    float *line = (float *)calloc((size_t)size * (size_t)channels, sizeof(float));
    if (!line) return -1;
    free(d->line);
    d->line = line;
    d->size = size;
    d->mask = size - 1;
    d->fs = fs;
    d->channels = channels;
    d->maxDelaySamples = (float)(size - 4);

    d->smoothCoef = (float)exp(-1.0 / (SMOOTH_MS * 0.001 * fs));
    d->hpfCoef = (float)exp(-2.0 * PI_D * WET_HPF_HZ / fs);

    // Filtry nie mogą przekroczyć Nyquista przy niskich częstotliwościach próbkowania.
    double nyq = fs * 0.45;
    for (int c = 0; c < CHORUS_MAX_CHANNELS; c++) {
        Channel *ch = &d->ch[c];
        bq_lowpass(&ch->pre, fs, fmin(PRE_LPF_HZ, nyq), 0.7071);
        bq_lowpass(&ch->post[0], fs, fmin(POST_LPF_HZ, nyq), 0.5412); // Butterworth 4. rzędu
        bq_lowpass(&ch->post[1], fs, fmin(POST_LPF_HZ, nyq), 1.3066);
        bq_highshelf(&ch->shelf, fs, fmin(BRIGHT_SHELF_HZ, nyq), BRIGHT_SHELF_DB);
    }
    chorus_reset(d);
    return 0;
}

void chorus_reset(ChorusDSP *d) {
    if (!d) return;
    if (d->line) memset(d->line, 0, (size_t)d->size * (size_t)d->channels * sizeof(float));
    d->writePos = 0;
    d->lfoPhase = 0.25f; // start w środku trójkąta (opóźnienie = BASE)
    for (int c = 0; c < CHORUS_MAX_CHANNELS; c++) {
        Channel *ch = &d->ch[c];
        bq_clear(&ch->pre); bq_clear(&ch->post[0]); bq_clear(&ch->post[1]); bq_clear(&ch->shelf);
        ch->hpfState = ch->hpfPrevIn = 0.0f;
    }
    for (int i = 0; i < CHORUS_PARAM_COUNT; i++)
        d->value[i] = atomic_load_explicit(&d->target[i], memory_order_relaxed);
}

void chorus_set_param(ChorusDSP *d, int index, float v) {
    if (!d || index < 0 || index >= CHORUS_PARAM_COUNT) return;
    if (!(v == v)) return; // NaN
    atomic_store_explicit(&d->target[index], clamp01(v), memory_order_relaxed);
}

float chorus_get_param(const ChorusDSP *d, int index) {
    if (!d || index < 0 || index >= CHORUS_PARAM_COUNT) return 0.0f;
    return atomic_load_explicit((_Atomic float *)&d->target[index], memory_order_relaxed);
}

// Łagodne nasycenie (przybliżenie tanh) – charakter kompandera/BBD przy mocnym sygnale.
static inline float soft_sat(float x) {
    if (x > 3.0f) x = 3.0f; else if (x < -3.0f) x = -3.0f;
    float x2 = x * x;
    return x * (27.0f + x2) / (27.0f + 9.0f * x2);
}

// Interpolacja Hermite'a (4 punkty) – gładka zmiana wysokości bez „ziarna”.
static inline float read_hermite(const float *buf, int mask, int writePos, float delay) {
    float pos = (float)writePos - delay;
    int i = (int)floorf(pos);
    float t = pos - (float)i;
    float xm1 = buf[(i - 1) & mask], x0 = buf[i & mask], x1 = buf[(i + 1) & mask], x2 = buf[(i + 2) & mask];
    float c1 = 0.5f * (x1 - xm1);
    float c2 = xm1 - 2.5f * x0 + 2.0f * x1 - 0.5f * x2;
    float c3 = 0.5f * (x2 - xm1) + 1.5f * (x0 - x1);
    return ((c3 * t + c2) * t + c1) * t + x0;
}

void chorus_process(ChorusDSP *d, const float *const *in, float *const *out, int channels, int frames) {
    if (!d || !d->line || frames <= 0) return;
    if (channels > d->channels) channels = d->channels;

    float tgt[CHORUS_PARAM_COUNT];
    for (int p = 0; p < CHORUS_PARAM_COUNT; p++)
        tgt[p] = atomic_load_explicit(&d->target[p], memory_order_relaxed);

    const float sm = d->smoothCoef, fs = (float)d->fs, msToSamples = 0.001f * fs;
    const float hpfA = d->hpfCoef, minDelay = 2.0f, maxDelay = d->maxDelaySamples;
    float *v = d->value;

    for (int n = 0; n < frames; n++) {
        for (int p = 0; p < CHORUS_PARAM_COUNT; p++) v[p] = tgt[p] + sm * (v[p] - tgt[p]);

        // Trójkątne LFO jak w analogowych chorusach.
        float rateHz = MIN_RATE_HZ * powf(RATE_SPAN, v[CHORUS_PARAM_RATE]);
        d->lfoPhase += rateHz / fs;
        if (d->lfoPhase >= 1.0f) d->lfoPhase -= 1.0f;
        float tri = 1.0f - 4.0f * fabsf(d->lfoPhase - 0.5f); // -1 … 1

        float delay = (BASE_DELAY_MS + MAX_SWING_MS * v[CHORUS_PARAM_DEPTH] * tri) * msToSamples;
        if (delay < minDelay) delay = minDelay; else if (delay > maxDelay) delay = maxDelay;

        float mix = v[CHORUS_PARAM_MIX];
        float dryGain = cosf(mix * (float)(PI_D / 2.0)), wetGain = sinf(mix * (float)(PI_D / 2.0));
        float bright = v[CHORUS_PARAM_MODE];

        for (int c = 0; c < channels; c++) {
            Channel *ch = &d->ch[c];
            float *buf = d->line + (size_t)c * (size_t)d->size;
            float x = in[c][n];

            // Wejście do „BBD”: antyaliasing + nasycenie. Mały offset chroni przed denormalami.
            buf[d->writePos] = bq_run(&ch->pre, soft_sat(x)) + 1e-18f;

            float w = read_hermite(buf, d->mask, d->writePos, delay);
            w = bq_run(&ch->post[1], bq_run(&ch->post[0], w));

            // Górnoprzepustowy 1. rzędu na torze efektu.
            float hp = hpfA * (ch->hpfState + w - ch->hpfPrevIn);
            ch->hpfPrevIn = w;
            ch->hpfState = hp;

            float y = dryGain * x + wetGain * hp;
            float yb = bq_run(&ch->shelf, y);
            out[c][n] = y + bright * (yb - y);
        }
        d->writePos = (d->writePos + 1) & d->mask;
    }
}

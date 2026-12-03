// Test silnika chorusa (bez Xcode): sprawdza stabilność i działanie efektu,
// a z argumentem katalogu zapisuje próbki WAV do odsłuchu.
//   cc -O2 -std=c11 -I../DSP dsp_test.c ../DSP/ChorusDSP.c -lm -o dsp_test && ./dsp_test [katalog]
#include "ChorusDSP.h"

#include <math.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int failures = 0;
#define CHECK(cond, ...) do { if (!(cond)) { failures++; printf("BŁĄD: " __VA_ARGS__); printf("\n"); } } while (0)

// Prosta „gitara”: akord z syntezy Karplusa-Stronga.
static void make_guitar(float *dst, int frames, double fs) {
    const double notes[] = { 82.41, 123.47, 164.81, 207.65, 246.94, 329.63 }; // akord E-dur
    memset(dst, 0, sizeof(float) * (size_t)frames);
    unsigned seed = 12345;
    for (int k = 0; k < 6; k++) {
        int start = (int)(fs * (0.03 * k)), len = (int)(fs / notes[k]);
        float *ring = calloc((size_t)len, sizeof(float));
        for (int i = 0; i < len; i++) { seed = seed * 1103515245u + 12345u; ring[i] = ((seed >> 16) & 0x7fff) / 16384.0f - 1.0f; }
        int idx = 0;
        for (int n = start; n < frames; n++) {
            int nxt = (idx + 1) % len;
            float s = ring[idx];
            ring[idx] = 0.4985f * (ring[idx] + ring[nxt]);
            idx = nxt;
            dst[n] += 0.12f * s;
        }
        free(ring);
    }
}

static void write_wav(const char *path, const float *l, const float *r, int frames, int fs) {
    FILE *f = fopen(path, "wb");
    if (!f) { printf("Nie mogę zapisać %s\n", path); return; }
    uint32_t data = (uint32_t)frames * 4, riff = 36 + data, fmtLen = 16, rate = (uint32_t)fs, byteRate = rate * 4;
    uint16_t pcm = 1, ch = 2, align = 4, bits = 16;
    fwrite("RIFF", 1, 4, f); fwrite(&riff, 4, 1, f); fwrite("WAVEfmt ", 1, 8, f);
    fwrite(&fmtLen, 4, 1, f); fwrite(&pcm, 2, 1, f); fwrite(&ch, 2, 1, f); fwrite(&rate, 4, 1, f);
    fwrite(&byteRate, 4, 1, f); fwrite(&align, 2, 1, f); fwrite(&bits, 2, 1, f);
    fwrite("data", 1, 4, f); fwrite(&data, 4, 1, f);
    for (int n = 0; n < frames; n++) {
        float s[2]; s[0] = l[n]; s[1] = r[n];
        for (int c = 0; c < 2; c++) {
            float v = s[c] > 1 ? 1 : (s[c] < -1 ? -1 : s[c]);
            int16_t q = (int16_t)lrintf(v * 32767.0f);
            fwrite(&q, 2, 1, f);
        }
    }
    fclose(f);
}

typedef struct { float rate, depth, mix, mode; const char *name; } Setting;

// Przetwarza blokami o zmiennej długości (jak host) i zwraca szczyt sygnału.
static float render(double fs, int channels, const Setting *s, const float *src, float *outL, float *outR, int frames) {
    ChorusDSP *d = chorus_create();
    CHECK(d != NULL, "chorus_create");
    CHECK(chorus_prepare(d, fs, channels) == 0, "chorus_prepare %g", fs);
    chorus_set_param(d, CHORUS_PARAM_RATE, s->rate);
    chorus_set_param(d, CHORUS_PARAM_DEPTH, s->depth);
    chorus_set_param(d, CHORUS_PARAM_MIX, s->mix);
    chorus_set_param(d, CHORUS_PARAM_MODE, s->mode);
    chorus_reset(d);

    memcpy(outL, src, sizeof(float) * (size_t)frames);
    memcpy(outR, src, sizeof(float) * (size_t)frames);
    const int blocks[] = { 512, 37, 1024, 1, 256, 4096 };
    float peak = 0;
    for (int pos = 0, b = 0; pos < frames; b++) {
        int len = blocks[b % 6];
        if (pos + len > frames) len = frames - pos;
        float *bufs[2] = { outL + pos, outR + pos };
        chorus_process(d, (const float *const *)bufs, bufs, channels, len); // w miejscu
        pos += len;
    }
    for (int n = 0; n < frames; n++) {
        float a = fabsf(outL[n]), b = fabsf(outR[n]);
        CHECK(isfinite(outL[n]) && isfinite(outR[n]), "%s @%g: wartość nieskończona w próbce %d", s->name, fs, n);
        if (!isfinite(outL[n])) break;
        if (a > peak) peak = a;
        if (channels == 2 && b > peak) peak = b;
    }
    chorus_destroy(d);
    return peak;
}

int main(int argc, char **argv) {
    const char *outDir = argc > 1 ? argv[1] : NULL;
    const double rates[] = { 44100, 48000, 96000 };
    const Setting settings[] = {
        { 0.35f, 0.60f, 0.50f, 0.0f, "klasyczny" },
        { 0.35f, 0.60f, 0.50f, 1.0f, "bright" },
        { 0.10f, 1.00f, 0.50f, 0.0f, "wolny-gleboki" },
        { 0.85f, 0.70f, 0.50f, 0.0f, "szybki" },
        { 1.00f, 1.00f, 1.00f, 1.0f, "ekstremalny" },
    };
    const int nSet = sizeof settings / sizeof settings[0];

    for (int r = 0; r < 3; r++) {
        double fs = rates[r];
        int frames = (int)(fs * 6.0);
        float *src = malloc(sizeof(float) * (size_t)frames), *l = malloc(sizeof(float) * (size_t)frames), *rr = malloc(sizeof(float) * (size_t)frames);
        make_guitar(src, frames, fs);
        float srcPeak = 0;
        for (int n = 0; n < frames; n++) if (fabsf(src[n]) > srcPeak) srcPeak = fabsf(src[n]);

        for (int s = 0; s < nSet; s++) {
            for (int channels = 1; channels <= 2; channels++) {
                float peak = render(fs, channels, &settings[s], src, l, rr, frames);
                CHECK(peak < 3.0f * srcPeak, "%s @%g: za głośno (%.3f vs %.3f)", settings[s].name, fs, peak, srcPeak);
                CHECK(peak > 0.3f * srcPeak, "%s @%g: za cicho (%.3f)", settings[s].name, fs, peak);

                // Efekt musi faktycznie zmieniać sygnał.
                double diff = 0, energy = 0;
                for (int n = 0; n < frames; n++) { double e = l[n] - src[n]; diff += e * e; energy += (double)src[n] * src[n]; }
                CHECK(diff > 0.01 * energy, "%s @%g: efekt nie zmienia sygnału", settings[s].name, fs);
                if (channels == 1 && s == 0)
                    printf("%6.0f Hz  %-14s  szczyt %.3f (wejście %.3f), różnica %.1f dB\n",
                           fs, settings[s].name, peak, srcPeak, 10 * log10(diff / energy));
            }
            if (outDir && fs == 48000) {
                char path[512];
                render(fs, 1, &settings[s], src, l, rr, frames);
                snprintf(path, sizeof path, "%s/chorus-%s.wav", outDir, settings[s].name);
                write_wav(path, l, l, frames, (int)fs);
            }
        }
        if (outDir && fs == 48000) {
            char path[512];
            snprintf(path, sizeof path, "%s/chorus-0-bez-efektu.wav", outDir);
            write_wav(path, src, src, frames, (int)fs);
        }

        // MIX = 0 musi dać sygnał czysty.
        Setting dry = { 0.5f, 0.5f, 0.0f, 0.0f, "suchy" };
        render(fs, 1, &dry, src, l, rr, frames);
        double maxErr = 0;
        for (int n = 0; n < frames; n++) if (fabs(l[n] - src[n]) > maxErr) maxErr = fabs(l[n] - src[n]);
        CHECK(maxErr < 1e-5, "MIX=0 @%g: sygnał nie jest czysty (błąd %g)", fs, maxErr);

        free(src); free(l); free(rr);
    }

    // Cisza na wejściu → cisza na wyjściu (brak szumu własnego / denormali).
    {
        ChorusDSP *d = chorus_create();
        chorus_prepare(d, 48000, 2);
        float L[4800] = {0}, R[4800] = {0};
        float *b[2] = { L, R };
        for (int i = 0; i < 200; i++) { // wejście zerowane co blok (przetwarzanie w miejscu)
            memset(L, 0, sizeof L); memset(R, 0, sizeof R);
            chorus_process(d, (const float *const *)b, b, 2, 4800);
        }
        float m = 0;
        for (int n = 0; n < 4800; n++) if (fabsf(L[n]) > m) m = fabsf(L[n]);
        CHECK(m < 1e-9f, "cisza: szum %g", m);
        chorus_set_param(d, CHORUS_PARAM_RATE, NAN);
        CHECK(chorus_get_param(d, CHORUS_PARAM_RATE) == chorus_default_param(CHORUS_PARAM_RATE), "NaN zmienił parametr");
        chorus_set_param(d, CHORUS_PARAM_DEPTH, 5.0f);
        CHECK(chorus_get_param(d, CHORUS_PARAM_DEPTH) == 1.0f, "brak ograniczenia do 0…1");
        chorus_destroy(d);
    }

    if (failures) { printf("%d błędów\n", failures); return 1; }
    printf("Wszystkie testy OK\n");
    return 0;
}

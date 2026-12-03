// Silnik chorusa w stylu analogowych chorusów na układach BBD (np. klasyczne
// kompaktowe chorusy z lat 80.): jedna linia opóźniająca modulowana trójkątnym LFO,
// filtry antyaliasingowe/rekonstrukcyjne jak przy BBD, lekkie nasycenie, miks z sygnałem czystym.
//
// Czyste C bez zależności: ten sam kod działa we wtyczce AUv3 (iOS) i w teście na Linuksie.
#ifndef CHORUS_DSP_H
#define CHORUS_DSP_H

#ifdef __cplusplus
extern "C" {
#endif

typedef struct ChorusDSP ChorusDSP;

// Parametry; wszystkie w zakresie 0…1 (MODE: 0 = Standard, 1 = Bright).
enum {
    CHORUS_PARAM_RATE  = 0,
    CHORUS_PARAM_DEPTH = 1,
    CHORUS_PARAM_MIX   = 2,
    CHORUS_PARAM_MODE  = 3,
    CHORUS_PARAM_COUNT = 4
};

enum { CHORUS_MAX_CHANNELS = 2 };

ChorusDSP *chorus_create(void);
void chorus_destroy(ChorusDSP *dsp);

// Przydziela pamięć – wywoływać poza wątkiem audio. Zwraca 0 przy powodzeniu.
int chorus_prepare(ChorusDSP *dsp, double sampleRate, int channels);
// Czyści stan (linię opóźniającą, filtry, LFO). Bez alokacji.
void chorus_reset(ChorusDSP *dsp);

// Bezpieczne z dowolnego wątku (atomowe).
void chorus_set_param(ChorusDSP *dsp, int index, float value);
float chorus_get_param(const ChorusDSP *dsp, int index);

// Przetwarza `frames` próbek. `in` i `out` mogą wskazywać te same bufory (przetwarzanie w miejscu).
// Czasu rzeczywistego: bez alokacji i blokad.
void chorus_process(ChorusDSP *dsp, const float *const *in, float *const *out, int channels, int frames);

// Wartości domyślne parametrów.
float chorus_default_param(int index);

#ifdef __cplusplus
}
#endif

#endif

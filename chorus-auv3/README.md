# BBD Chorus – wtyczka dla GarageBand na iPad/iPhone

Chorus w stylu klasycznych analogowych chorusów na układach BBD z lat 80. (np. kompaktowe
kostki typu CS-1): jedna linia opóźniająca modulowana trójkątnym LFO, ciemniejszy tor efektu
jak przy BBD, lekkie nasycenie, miks 50/50 z czystym sygnałem. Działa jako **Audio Unit (AUv3)**,
więc GarageBand widzi go jak każdą inną wtyczkę.

To niezależna implementacja brzmienia – nie kopiuje kodu ani układu żadnego producenta.

## Pokrętła

| Pokrętło | Co robi |
|---|---|
| **RATE** | prędkość falowania, 0,1–6 Hz |
| **DEPTH** | głębokość modulacji (opóźnienie 7 ms ± do 3,5 ms) |
| **MIX** | 50% = klasyczny chorus, 100% = sam efekt (vibrato) |
| **MODE** | Standard albo Bright (podbite wysokie tony) |

Brzmienie zbliżone do kostki CS-1: RATE ok. 30–40%, DEPTH ok. 60%, MIX 50%.
W menu „Presety” na wtyczce jest 6 gotowych ustawień. Dwuklik na pokrętle przywraca wartość domyślną.

## Instalacja na iPadzie/iPhonie (bez Maca)

Apple pozwala instalować aplikacje spoza App Store tylko po podpisaniu ich własnym Apple ID.
Najprościej przez **Sideloadly** (Windows albo Mac):

1. Pobierz `BBDChorus.ipa`:
   https://github.com/kowalewskiwitek-code/Guitar-TUNER/releases/download/chorus-ios/BBDChorus.ipa
2. Zainstaluj Sideloadly (sideloadly.io) oraz iTunes i iCloud w wersji ze strony Apple (nie ze sklepu Microsoft).
3. Podłącz iPada kablem, otwórz Sideloadly, przeciągnij `BBDChorus.ipa`, wpisz swoje Apple ID i kliknij Start.
4. Na iPadzie: **Ustawienia → Ogólne → VPN i urządzenia** → zaufaj swojemu Apple ID.
   W iOS 16 i nowszych włącz też **Ustawienia → Prywatność i ochrona → Tryb dewelopera** (wymaga restartu).
5. Uruchom raz aplikację **BBD Chorus**, żeby system zarejestrował wtyczkę.

Z darmowym Apple ID podpis wygasa po **7 dniach**: trzeba wtedy powtórzyć krok 3 (ustawienia
w projektach GarageBand zostają). Z płatnym kontem dewelopera Apple podpis działa rok.

## Użycie w GarageBand

1. Otwórz projekt i ścieżkę gitary (Amp albo Audio Recorder).
2. Ustawienia ścieżki → **Wtyczki i EQ** → **Edytuj** → **+** w pustym slocie.
3. **Audio Units** → **DIY FX** → **BBD Chorus**.
4. Stuknij nazwę wtyczki, żeby otworzyć pokrętła.

Chorus brzmi najlepiej **po** przesterze/wzmacniaczu, więc postaw go w slocie za nim.

## Budowanie samemu (Mac z Xcode)

```sh
brew install xcodegen
cd chorus-auv3
xcodegen generate
open BBDChorus.xcodeproj
```

W Xcode wybierz swój zespół (Signing & Capabilities) dla obu celów, podłącz iPada i uruchom.

Plik IPA buduje też automatycznie GitHub Actions (`.github/workflows/chorus-ios.yml`)
przy każdej zmianie w tym folderze.

## Struktura

- `DSP/ChorusDSP.c` – silnik dźwięku w czystym C (czas rzeczywisty, bez alokacji przy przetwarzaniu)
- `Extension/` – Audio Unit (`BBDChorusAudioUnit.swift`) i interfejs z pokrętłami
- `App/` – aplikacja-kontener z instrukcją
- `Tests/dsp_test.c` – test silnika; z argumentem katalogu zapisuje próbki WAV do odsłuchu:

```sh
cd chorus-auv3/Tests
cc -O2 -std=c11 -I../DSP dsp_test.c ../DSP/ChorusDSP.c -lm -o dsp_test && ./dsp_test .
```

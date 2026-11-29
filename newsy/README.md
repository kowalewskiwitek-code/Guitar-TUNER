# Prasówka — newsy z RSS i X na iPhone'a

Aplikacja webowa (PWA) do dodania na ekran początkowy iPhone'a + skrót iOS, który o 07:00, 12:00, 17:00 i 19:30 pokazuje nagłówki na zablokowanym ekranie (i opcjonalnie czyta je na głos).

- **Newsy** — wydanie z wybranych kanałów RSS, filtr po źródle, „Nieprzeczytane”, „★ Zapisane” (na później), wyszukiwarka, „Odczytaj” (czytanie na głos po polsku).
- **Czytnik bez reklam** — najnowsze nieprzeczytane artykuły są w tle przygotowywane do czytnika i trzymane tylko w telefonie (oznaczone ⚡), więc otwierają się od razu; stuknięty news otwiera się w czytniku: sam tekst i zdjęcia, bez reklam i banerów (wyciąganie treści: Mozilla Readability, `readability.js`, licencja Apache 2.0). „Oryginał ↗” otwiera stronę portalu.
- **Dodaj treści** — wpisz frazę (np. `oko`, `tvn`, `kultura`), a aplikacja podpowie kanały RSS, konta z X i strony WWW (z linkami „WWW ↗” i „𝕏 ↗”); można też wkleić adres strony (aplikacja poszuka jej kanału RSS albo doda ją jako szybki link) lub wpisać `@konto`.
- **Powiadomienia** — instrukcja krok po kroku dla aplikacji Skróty, lista kanałów do skopiowania, godziny wydań, udostępnianie znajomemu.

Instalacja: otwórz stronę w Safari → Udostępnij → Do ekranu początkowego.

Konta z X: X nie ma darmowego RSS, więc domyślnie konta otwierają się w aplikacji X. Wpisy z X trafiają do listy po ustawieniu mostka RSS (RSSHub/Nitter) w zakładce Powiadomienia.

## Szybkie ładowanie

Workflow `.github/workflows/newsy-feeds.yml` co ~10 minut próbuje pobrać wszystkie kanały z `newsy/sources.js` i zapisuje je jako jeden plik `feeds.json` na gałęzi `newsy-data` (jeden commit, nadpisywany). Aplikacja wczytuje go jednym żądaniem z `raw.githubusercontent.com`; na żywo pobiera tylko kanały spoza katalogu. Log workflowu pokazuje, które adresy kanałów nie działają.

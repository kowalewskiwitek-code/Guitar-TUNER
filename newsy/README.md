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

## Powiadomienia push o nowych artykułach (ntfy)

Przy każdym odświeżeniu workflow porównuje artykuły ze źródeł z `PUSH_SOURCES` (w `newsy/sources.js`) z poprzednim `feeds.json` i każdy nowy wysyła przez [ntfy.sh](https://ntfy.sh) — tytuł artykułu i zajawkę z opisu RSS (do ok. 300 znaków, pełne zdania); stuknięcie uruchamia skrót iOS „Czytaj” (Pokaż widok WWW + tryb Reader), który pokazuje artykuł w osobnym oknie bez kart w Safari; zapasowy przycisk „Safari” otwiera czytnik Prasówki (aplikacja ntfy na iOS; przy więcej niż 6 naraz — jedno zbiorcze powiadomienie). Kanał ntfy jest w sekrecie repozytorium **`NTFY_TOPIC`** (Settings → Secrets and variables → Actions); bez niego krok powiadomień niczego nie wysyła. Nazwa kanału działa jak hasło — nie umieszczaj jej w kodzie.

## Bot Telegrama

`.github/scripts/newsy-telegram.mjs` działa przy każdym odświeżeniu (co ok. 10 min): odbiera polecenia `/start`, `/stop`, `/teraz`, wysyła każdy nowy artykuł z `PUSH_SOURCES` (tytuł, zajawka, przycisk „📖 Czytaj” — czytnik Prasówki jako Mini App w Telegramie, z linkiem do oryginału w środku) oraz wydania o 7:00, 12:00, 17:00 i 19:30. Token bota w sekrecie **`TELEGRAM_TOKEN`**; stan (zapisane czaty, ostatnie wydanie, offset poleceń) w `telegram.json` na gałęzi `newsy-data`.

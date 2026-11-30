# Prasówka na Androida

Natywna wersja Prasówki (Kotlin, Jetpack Compose):

- lista newsów z tych samych kanałów RSS co wersja WWW (pobierana bezpośrednio przez telefon, bez pośredników),
- wbudowany czytnik bez reklam (Readability4J + oczyszczony HTML w WebView bez JavaScriptu), czytanie na głos, „Oryginał”,
- powiadomienia o nowych artykułach z wybranych źródeł — sprawdzane w tle co ok. 15 min (WorkManager); stuknięcie otwiera artykuł w czytniku aplikacji,
- wybór źródeł: osobno do listy i do powiadomień.

**Instalacja:** na telefonie z Androidem pobierz
https://github.com/kowalewskiwitek-code/Guitar-TUNER/releases/download/android-test/Prasowka.apk
i otwórz plik (system poprosi o zgodę na instalację z tego źródła).

APK buduje workflow `.github/workflows/android.yml` przy każdej zmianie w `android/`. Podpis: testowy klucz `app/prasowka-test.keystore` (hasło jawne, jak klucz debug) — kolejne wersje instalują się jako aktualizacja; do Google Play trzeba będzie prywatnego klucza.

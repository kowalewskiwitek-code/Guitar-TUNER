import SwiftUI

/// Aplikacja-kontener. Sama nie przetwarza dźwięku – „wiezie” wtyczkę Audio Unit,
/// którą GarageBand znajduje po instalacji (warto uruchomić tę aplikację raz).
@main
struct BBDChorusApp: App {
    var body: some Scene {
        WindowGroup { InstructionsView() }
    }
}

struct InstructionsView: View {
    var body: some View {
        NavigationView {
            List {
                Section {
                    Text("Wtyczka jest zainstalowana. Używasz jej w GarageBand (lub innej aplikacji obsługującej Audio Unit), ta aplikacja nie musi być otwarta.")
                }
                Section("Jak włączyć w GarageBand") {
                    Label("Otwórz projekt i wybierz ścieżkę gitary (Amp lub Audio Recorder).", systemImage: "1.circle")
                    Label("Stuknij ikonę ustawień ścieżki, potem „Wtyczki i EQ”.", systemImage: "2.circle")
                    Label("Stuknij „Edytuj”, potem „+” w pustym slocie.", systemImage: "3.circle")
                    Label("Wybierz „Audio Units” → „DIY FX” → „BBD Chorus”.", systemImage: "4.circle")
                    Label("Stuknij nazwę wtyczki, żeby otworzyć pokrętła.", systemImage: "5.circle")
                }
                Section("Pokrętła") {
                    Text("RATE – prędkość falowania (0,1–6 Hz)")
                    Text("DEPTH – głębokość modulacji")
                    Text("MIX – proporcja efektu; 50% to klasyczny chorus, 100% to vibrato")
                    Text("MODE – Standard albo Bright (podbite wysokie tony)")
                }
                Section("Na start") {
                    Text("Klasyczny chorus: RATE ok. 35%, DEPTH ok. 60%, MIX 50%. Gotowe presety są w menu „Presety” na wtyczce.")
                }
            }
            .navigationTitle("BBD Chorus")
        }
        .navigationViewStyle(.stack)
    }
}

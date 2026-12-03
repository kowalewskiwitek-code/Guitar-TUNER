import AudioToolbox
import CoreAudioKit
import SwiftUI

/// Punkt wejścia rozszerzenia: GarageBand tworzy przez tę klasę Audio Unit i jego widok.
public final class AudioUnitViewController: AUViewController, AUAudioUnitFactory {

    private var audioUnit: BBDChorusAudioUnit?
    private var hosting: UIHostingController<PedalView>?
    private let model = PedalModel()

    public override func viewDidLoad() {
        super.viewDidLoad()
        preferredContentSize = CGSize(width: 420, height: 320)

        let host = UIHostingController(rootView: PedalView(model: model))
        host.view.backgroundColor = .clear
        addChild(host)
        host.view.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(host.view)
        NSLayoutConstraint.activate([
            host.view.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            host.view.trailingAnchor.constraint(equalTo: view.trailingAnchor),
            host.view.topAnchor.constraint(equalTo: view.topAnchor),
            host.view.bottomAnchor.constraint(equalTo: view.bottomAnchor),
        ])
        host.didMove(toParent: self)
        hosting = host
    }

    public func createAudioUnit(with componentDescription: AudioComponentDescription) throws -> AUAudioUnit {
        let unit = try BBDChorusAudioUnit(componentDescription: componentDescription, options: [])
        audioUnit = unit
        DispatchQueue.main.async { [model] in model.connect(to: unit) }
        return unit
    }
}

/// Łączy pokrętła z parametrami Audio Unit (w obie strony – także automatyka i presety hosta).
final class PedalModel: ObservableObject {
    @Published var rate: Double = 35
    @Published var depth: Double = 60
    @Published var mix: Double = 50
    @Published var bright = false
    @Published var presetName = ""

    private weak var tree: AUParameterTree?
    private var token: AUParameterObserverToken?
    private weak var unit: AUAudioUnit?
    private var presetObservation: NSKeyValueObservation?

    func connect(to unit: AUAudioUnit) {
        guard let tree = unit.parameterTree else { return }
        self.unit = unit
        self.tree = tree
        refreshAll()
        token = tree.token(byAddingParameterObserver: { [weak self] _, _ in
            DispatchQueue.main.async { self?.refreshAll() }
        })
        presetObservation = unit.observe(\.currentPreset, options: [.initial, .new]) { [weak self] unit, _ in
            DispatchQueue.main.async { self?.presetName = unit.currentPreset?.name ?? "" }
        }
    }

    deinit {
        if let token = token { tree?.removeParameterObserver(token) }
    }

    private func value(_ p: BBDChorusAudioUnit.Param) -> Double {
        Double(tree?.parameter(withAddress: p.rawValue)?.value ?? 0)
    }

    private func refreshAll() {
        rate = value(.rate)
        depth = value(.depth)
        mix = value(.mix)
        bright = value(.mode) >= 0.5
    }

    func set(_ p: BBDChorusAudioUnit.Param, _ v: Double) {
        guard let param = tree?.parameter(withAddress: p.rawValue) else { return }
        param.setValue(AUValue(v), originator: token)
        switch p {
        case .rate: rate = v
        case .depth: depth = v
        case .mix: mix = v
        case .mode: bright = v >= 0.5
        }
    }

    var presets: [AUAudioUnitPreset] { unit?.factoryPresets ?? [] }

    func apply(_ preset: AUAudioUnitPreset) {
        unit?.currentPreset = preset
        refreshAll()
    }
}

struct PedalView: View {
    @ObservedObject var model: PedalModel

    var body: some View {
        VStack(spacing: 14) {
            HStack {
                VStack(alignment: .leading, spacing: 2) {
                    Text("BBD CHORUS").font(.system(size: 20, weight: .heavy, design: .rounded))
                    Text("analogowy chorus z lat 80.").font(.caption).opacity(0.75)
                }
                Spacer()
                Menu {
                    ForEach(model.presets, id: \.number) { preset in
                        Button(preset.name) { model.apply(preset) }
                    }
                } label: {
                    Label(model.presetName.isEmpty ? "Presety" : model.presetName, systemImage: "slider.horizontal.3")
                        .font(.footnote.weight(.semibold))
                        .padding(.horizontal, 10).padding(.vertical, 6)
                        .background(Capsule().fill(Color.white.opacity(0.18)))
                }
            }

            HStack(spacing: 18) {
                Knob(title: "RATE", value: Binding(get: { model.rate }, set: { model.set(.rate, $0) }), defaultValue: 35)
                Knob(title: "DEPTH", value: Binding(get: { model.depth }, set: { model.set(.depth, $0) }), defaultValue: 60)
                Knob(title: "MIX", value: Binding(get: { model.mix }, set: { model.set(.mix, $0) }), defaultValue: 50)
            }

            HStack(spacing: 10) {
                Text("MODE").font(.caption.weight(.bold)).opacity(0.8)
                Picker("Mode", selection: Binding(get: { model.bright }, set: { model.set(.mode, $0 ? 1 : 0) })) {
                    Text("Standard").tag(false)
                    Text("Bright").tag(true)
                }
                .pickerStyle(.segmented)
                .frame(maxWidth: 220)
            }
        }
        .foregroundColor(.white)
        .padding(18)
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(
            RoundedRectangle(cornerRadius: 18)
                .fill(LinearGradient(colors: [Color(red: 0.16, green: 0.45, blue: 0.78),
                                              Color(red: 0.08, green: 0.27, blue: 0.55)],
                                     startPoint: .top, endPoint: .bottom))
        )
        .padding(8)
    }
}

/// Pokrętło 0…100: przeciągnij w górę/dół, dwuklik = wartość domyślna.
struct Knob: View {
    let title: String
    @Binding var value: Double
    var defaultValue: Double = 50
    @State private var dragStart: Double?

    private var angle: Angle { .degrees(-135 + 270 * value / 100) }

    var body: some View {
        VStack(spacing: 6) {
            ZStack {
                Circle()
                    .trim(from: 0, to: 0.75)
                    .stroke(Color.white.opacity(0.25), style: StrokeStyle(lineWidth: 4, lineCap: .round))
                    .rotationEffect(.degrees(135))
                Circle()
                    .trim(from: 0, to: 0.75 * value / 100)
                    .stroke(Color.white, style: StrokeStyle(lineWidth: 4, lineCap: .round))
                    .rotationEffect(.degrees(135))
                Circle()
                    .fill(RadialGradient(colors: [Color(white: 0.32), Color(white: 0.08)],
                                         center: .topLeading, startRadius: 2, endRadius: 60))
                    .padding(9)
                    .shadow(radius: 3, y: 2)
                Capsule()
                    .fill(Color.white)
                    .frame(width: 4, height: 18)
                    .offset(y: -22)
                    .rotationEffect(angle)
            }
            .frame(width: 84, height: 84)
            .contentShape(Rectangle())
            .gesture(
                DragGesture(minimumDistance: 0)
                    .onChanged { g in
                        if dragStart == nil { dragStart = value }
                        let v = (dragStart ?? value) - Double(g.translation.height) * 0.6
                        value = min(100, max(0, v.rounded()))
                    }
                    .onEnded { _ in dragStart = nil }
            )
            .onTapGesture(count: 2) { value = defaultValue }
            .accessibilityElement()
            .accessibilityLabel(title)
            .accessibilityValue("\(Int(value)) procent")
            .accessibilityAdjustableAction { dir in
                value = min(100, max(0, value + (dir == .increment ? 5 : -5)))
            }

            Text(title).font(.caption.weight(.bold))
            Text("\(Int(value))%").font(.caption2.monospacedDigit()).opacity(0.8)
        }
    }
}

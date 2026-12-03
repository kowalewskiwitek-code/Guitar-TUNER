import AVFoundation
import AudioToolbox

/// Audio Unit (AUv3) chorusa. Dźwięk liczy silnik w C (ChorusDSP.c); ta klasa
/// wystawia parametry dla GarageBand, presety i blok renderowania.
public final class BBDChorusAudioUnit: AUAudioUnit {

    enum Param: AUParameterAddress, CaseIterable {
        case rate = 0, depth = 1, mix = 2, mode = 3

        var dspIndex: Int32 { Int32(rawValue) }
    }

    private let dsp: OpaquePointer
    private var inputBus: AUAudioUnitBus!
    private var outputBus: AUAudioUnitBus!
    private var _inputBusArray: AUAudioUnitBusArray!
    private var _outputBusArray: AUAudioUnitBusArray!
    private var _parameterTree: AUParameterTree!

    /// Zasoby czytane przez blok renderowania. Host może pobrać blok przed
    /// allocateRenderResources, więc blok trzyma ten obiekt, a nie sam bufor.
    private final class RenderResources {
        var inputBuffer: AVAudioPCMBuffer?
        var maxFrames: AUAudioFrameCount = 0
    }
    private let resources = RenderResources()
    /// Tablice wskaźników kanałów przydzielone raz – w wątku audio nic nie alokujemy.
    private let inPointers = UnsafeMutablePointer<UnsafePointer<Float>?>.allocate(capacity: 2)
    private let outPointers = UnsafeMutablePointer<UnsafeMutablePointer<Float>?>.allocate(capacity: 2)

    private static let presetValues: [(name: String, rate: AUValue, depth: AUValue, mix: AUValue, mode: AUValue)] = [
        ("Klasyczny chorus", 35, 60, 50, 0),
        ("Wolny i szeroki", 12, 100, 50, 0),
        ("Jasny (Bright)", 30, 55, 50, 1),
        ("Delikatny dubler", 20, 25, 40, 0),
        ("Szybkie falowanie", 80, 70, 50, 0),
        ("Prawie vibrato", 65, 60, 90, 0),
    ]

    private lazy var _factoryPresets: [AUAudioUnitPreset] = Self.presetValues.enumerated().map { index, preset in
        let p = AUAudioUnitPreset()
        p.number = index
        p.name = preset.name
        return p
    }
    private var _currentPreset: AUAudioUnitPreset?

    public override init(componentDescription: AudioComponentDescription,
                         options: AudioComponentInstantiationOptions = []) throws {
        guard let created = chorus_create() else {
            throw NSError(domain: NSOSStatusErrorDomain, code: Int(kAudioUnitErr_FailedInitialization))
        }
        dsp = created
        try super.init(componentDescription: componentDescription, options: options)

        let format = AVAudioFormat(standardFormatWithSampleRate: 44_100, channels: 2)!
        inputBus = try AUAudioUnitBus(format: format)
        outputBus = try AUAudioUnitBus(format: format)
        inputBus.maximumChannelCount = 2
        outputBus.maximumChannelCount = 2
        _inputBusArray = AUAudioUnitBusArray(audioUnit: self, busType: .input, busses: [inputBus])
        _outputBusArray = AUAudioUnitBusArray(audioUnit: self, busType: .output, busses: [outputBus])

        _parameterTree = makeParameterTree()
        maximumFramesToRender = 4096
        currentPreset = _factoryPresets.first
    }

    deinit {
        chorus_destroy(dsp)
        inPointers.deallocate()
        outPointers.deallocate()
    }

    // MARK: Parametry

    private func makeParameterTree() -> AUParameterTree {
        func percent(_ id: String, _ name: String, _ param: Param) -> AUParameter {
            let p = AUParameterTree.createParameter(
                withIdentifier: id, name: name, address: param.rawValue,
                min: 0, max: 100, unit: .percent, unitName: nil,
                flags: [.flag_IsReadable, .flag_IsWritable, .flag_CanRamp],
                valueStrings: nil, dependentParameters: nil)
            p.value = chorus_default_param(param.dspIndex) * 100
            return p
        }
        let mode = AUParameterTree.createParameter(
            withIdentifier: "mode", name: "Mode", address: Param.mode.rawValue,
            min: 0, max: 1, unit: .indexed, unitName: nil,
            flags: [.flag_IsReadable, .flag_IsWritable],
            valueStrings: ["Standard", "Bright"], dependentParameters: nil)
        mode.value = chorus_default_param(Param.mode.dspIndex)

        let tree = AUParameterTree.createTree(withChildren: [
            percent("rate", "Rate", .rate),
            percent("depth", "Depth", .depth),
            percent("mix", "Mix", .mix),
            mode,
        ])

        let dsp = self.dsp
        tree.implementorValueObserver = { param, value in
            chorus_set_param(dsp, Int32(param.address), Self.normalized(param.address, value))
        }
        tree.implementorValueProvider = { param in
            Self.denormalized(param.address, chorus_get_param(dsp, Int32(param.address)))
        }
        tree.implementorStringFromValueCallback = { param, valuePtr in
            let value = valuePtr?.pointee ?? param.value
            if param.address == Param.mode.rawValue { return value >= 0.5 ? "Bright" : "Standard" }
            return String(format: "%.0f%%", value)
        }
        return tree
    }

    static func normalized(_ address: AUParameterAddress, _ value: AUValue) -> Float {
        address == Param.mode.rawValue ? (value >= 0.5 ? 1 : 0) : value / 100
    }

    static func denormalized(_ address: AUParameterAddress, _ value: Float) -> AUValue {
        address == Param.mode.rawValue ? value : value * 100
    }

    public override var parameterTree: AUParameterTree? {
        get { _parameterTree }
        set { /* drzewo jest stałe */ }
    }

    public override var inputBusses: AUAudioUnitBusArray { _inputBusArray }
    public override var outputBusses: AUAudioUnitBusArray { _outputBusArray }

    /// Mono → mono i stereo → stereo.
    public override var channelCapabilities: [NSNumber]? { [1, 1, 2, 2] }
    public override var canProcessInPlace: Bool { true }
    public override var latency: TimeInterval { 0 }
    public override var tailTime: TimeInterval { 0.05 }
    public override var supportsUserPresets: Bool { true }

    // MARK: Presety

    public override var factoryPresets: [AUAudioUnitPreset]? { _factoryPresets }

    public override var currentPreset: AUAudioUnitPreset? {
        get { _currentPreset }
        set {
            guard let preset = newValue else { _currentPreset = nil; return }
            if preset.number >= 0 {
                guard preset.number < Self.presetValues.count else { return }
                let v = Self.presetValues[preset.number]
                setParameter(.rate, v.rate)
                setParameter(.depth, v.depth)
                setParameter(.mix, v.mix)
                setParameter(.mode, v.mode)
                _currentPreset = preset
            } else if let state = try? presetState(for: preset) {
                fullStateForDocument = state
                _currentPreset = preset
            }
        }
    }

    private func setParameter(_ param: Param, _ value: AUValue) {
        _parameterTree.parameter(withAddress: param.rawValue)?.value = value
    }

    // MARK: Zasoby renderowania

    public override func allocateRenderResources() throws {
        try super.allocateRenderResources()
        let inFormat = inputBus.format, outFormat = outputBus.format
        guard inFormat.channelCount == outFormat.channelCount, outFormat.channelCount <= 2 else {
            throw NSError(domain: NSOSStatusErrorDomain, code: Int(kAudioUnitErr_FormatNotSupported))
        }
        guard chorus_prepare(dsp, outFormat.sampleRate, Int32(outFormat.channelCount)) == 0,
              let buffer = AVAudioPCMBuffer(pcmFormat: inFormat, frameCapacity: maximumFramesToRender) else {
            throw NSError(domain: NSOSStatusErrorDomain, code: Int(kAudioUnitErr_FailedInitialization))
        }
        resources.maxFrames = maximumFramesToRender
        resources.inputBuffer = buffer
    }

    public override func deallocateRenderResources() {
        resources.inputBuffer = nil
        resources.maxFrames = 0
        super.deallocateRenderResources()
    }

    public override func reset() {
        super.reset()
        chorus_reset(dsp)
    }

    // MARK: Renderowanie (wątek audio)

    public override var internalRenderBlock: AUInternalRenderBlock {
        let dsp = self.dsp
        let inPointers = self.inPointers, outPointers = self.outPointers
        let resources = self.resources

        return { _, timestamp, frameCount, _, outputData, eventList, pullInputBlock in
            guard let pullInput = pullInputBlock else { return kAudioUnitErr_NoConnection }
            guard let inputABL = resources.inputBuffer?.mutableAudioBufferList else { return kAudioUnitErr_Uninitialized }
            guard frameCount <= resources.maxFrames else { return kAudioUnitErr_TooManyFramesToProcess }

            // Automatyka parametrów z hosta.
            var event = eventList
            while let e = event {
                let type = e.pointee.head.eventType
                if type == .parameter || type == .parameterRamp {
                    let address = e.pointee.parameter.parameterAddress
                    chorus_set_param(dsp, Int32(address),
                                     BBDChorusAudioUnit.normalized(address, e.pointee.parameter.value))
                }
                event = UnsafePointer(e.pointee.head.next)
            }

            // Pobierz wejście do własnego bufora.
            let input = UnsafeMutableAudioBufferListPointer(inputABL)
            let byteSize = frameCount * UInt32(MemoryLayout<Float>.size)
            for i in 0..<input.count { input[i].mDataByteSize = byteSize }
            var pullFlags = AudioUnitRenderActionFlags()
            let status = pullInput(&pullFlags, timestamp, frameCount, 0, inputABL)
            if status != noErr { return status }

            // Bez bufora od hosta przetwarzamy w miejscu, w buforze wejściowym.
            let output = UnsafeMutableAudioBufferListPointer(outputData)
            let channels = min(input.count, output.count, 2)
            for i in 0..<output.count {
                if output[i].mData == nil { output[i].mData = input[min(i, input.count - 1)].mData }
                output[i].mDataByteSize = byteSize
            }
            for c in 0..<channels {
                inPointers[c] = UnsafePointer(input[c].mData?.assumingMemoryBound(to: Float.self))
                outPointers[c] = output[c].mData?.assumingMemoryBound(to: Float.self)
                if inPointers[c] == nil || outPointers[c] == nil { return kAudioUnitErr_InvalidParameter }
            }
            chorus_process(dsp, inPointers, outPointers, Int32(channels), Int32(frameCount))
            return noErr
        }
    }
}

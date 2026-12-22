import AVFoundation
import CallKit
import Foundation
import PushKit
import UIKit
import WebKit

/// Pont natif appels / haut-parleur : PushKit VoIP + CallKit + AVAudioSession.
/// Contrat JS : NATIVE_CALL_BRIDGE.md (`zakiNative` / `window.ZakiNativeCall`).
final class ZakiCallManager: NSObject, PKPushRegistryDelegate, CXProviderDelegate {
    static let shared = ZakiCallManager()
    static let gameOrigin = "https://donchao30.github.io/zaki/"

    weak var webView: WKWebView?
    var pageReady = false
    var pendingLaunchURL: URL?

    private var pushRegistry: PKPushRegistry?
    private let provider: CXProvider
    private let callController = CXCallController()
    private var calls: [UUID: CallInfo] = [:]
    private var uuidByCallId: [String: UUID] = [:]
    private var storedPushToken: String?
    private var answeringFromJS = false
    private var endingFromJS = false
    private var routeObserver: NSObjectProtocol?

    struct CallInfo {
        let uuid: UUID
        let callId: String
        let roomCode: String
        let callerName: String
        var answered: Bool
    }

    private override init() {
        let config = CXProviderConfiguration()
        config.supportsVideo = false
        config.maximumCallsPerCallGroup = 1
        config.maximumCallGroups = 1
        config.supportedHandleTypes = [.generic]
        config.includesCallsInRecents = true
        provider = CXProvider(configuration: config)
        super.init()
        provider.setDelegate(self, queue: nil)
    }

    func start() {
        if pushRegistry == nil {
            let registry = PKPushRegistry(queue: DispatchQueue.main)
            registry.delegate = self
            registry.desiredPushTypes = [.voIP]
            pushRegistry = registry
        }
        if routeObserver == nil {
            routeObserver = NotificationCenter.default.addObserver(
                forName: AVAudioSession.routeChangeNotification,
                object: AVAudioSession.sharedInstance(),
                queue: .main
            ) { [weak self] _ in
                self?.syncSpeakerphoneStateToJS()
            }
        }
    }

    func attach(webView: WKWebView) {
        self.webView = webView
        injectPushTokenIfPossible()
    }

    func markPageReady() {
        pageReady = true
        injectPushTokenIfPossible()
        flushPendingIncomingCallIfNeeded()
    }

    func handleJSMessage(_ body: [String: Any]) {
        let action = (body["action"] as? String) ?? ""
        switch action {
        case "setSpeakerphone":
            let enabled = Self.boolValue(body["enabled"])
            setSpeakerphone(enabled)
        case "callAccepted":
            let callId = (body["callId"] as? String) ?? ""
            let roomCode = (body["roomCode"] as? String) ?? ""
            markCallAccepted(callId: callId, roomCode: roomCode)
        case "callDeclined":
            let callId = (body["callId"] as? String) ?? ""
            endCallFromJS(callId: callId)
        case "startOutgoingCall":
            startOutgoingCall(body)
        default:
            NSLog("[ZakiCall] action JS inconnue: %@", action)
        }
    }

    // MARK: - Speakerphone

    func setSpeakerphone(_ enabled: Bool) {
        let session = AVAudioSession.sharedInstance()
        do {
            try session.setCategory(.playAndRecord, mode: .voiceChat, options: [.allowBluetoothHFP, .allowBluetoothA2DP])
            try session.setActive(true)
            try session.overrideOutputAudioPort(enabled ? .speaker : .none)
        } catch {
            NSLog("[ZakiCall] setSpeakerphone failed: %@", error.localizedDescription)
        }
        syncSpeakerphoneStateToJS()
    }

    func configureCallAudioSession() {
        let session = AVAudioSession.sharedInstance()
        do {
            try session.setCategory(.playAndRecord, mode: .voiceChat, options: [.allowBluetoothHFP, .allowBluetoothA2DP])
            try session.setActive(true)
        } catch {
            NSLog("[ZakiCall] audio session failed: %@", error.localizedDescription)
        }
    }

    private func currentSpeakerphoneEnabled() -> Bool {
        AVAudioSession.sharedInstance().currentRoute.outputs.contains { $0.portType == .builtInSpeaker }
    }

    private func syncSpeakerphoneStateToJS() {
        let enabled = currentSpeakerphoneEnabled()
        evalJS("window.ZakiNativeCall && window.ZakiNativeCall.setSpeakerphoneState(\(enabled ? "true" : "false"))")
    }

    // MARK: - PushKit

    func pushRegistry(_ registry: PKPushRegistry, didUpdate pushCredentials: PKPushCredentials, for type: PKPushType) {
        guard type == .voIP else { return }
        let token = pushCredentials.token.map { String(format: "%02x", $0) }.joined()
        storedPushToken = token
        injectPushTokenIfPossible()
    }

    func pushRegistry(_ registry: PKPushRegistry, didInvalidatePushTokenFor type: PKPushType) {
        if type == .voIP { storedPushToken = nil }
    }

    func pushRegistry(_ registry: PKPushRegistry, didReceiveIncomingPushWith payload: PKPushPayload, for type: PKPushType, completion: @escaping () -> Void) {
        guard type == .voIP else { completion(); return }
        let data = Self.flatten(payload.dictionaryPayload)
        let callId = Self.string(data["callId"]) ?? UUID().uuidString
        let roomCode = Self.string(data["roomCode"]) ?? Self.string(data["incomingCall"]) ?? ""
        let callerName = Self.string(data["callerName"]) ?? Self.string(data["caller"]) ?? "Zaki"
        reportIncomingCall(callId: callId, roomCode: roomCode, callerName: callerName)
        completion()
    }

    private func reportIncomingCall(callId: String, roomCode: String, callerName: String) {
        let uuid = UUID()
        let info = CallInfo(uuid: uuid, callId: callId, roomCode: roomCode, callerName: callerName, answered: false)
        calls[uuid] = info
        uuidByCallId[callId] = uuid

        let update = CXCallUpdate()
        update.remoteHandle = CXHandle(type: .generic, value: callerName)
        update.localizedCallerName = callerName
        update.hasVideo = false
        update.supportsHolding = false
        update.supportsGrouping = false
        update.supportsUngrouping = false
        update.supportsDTMF = false

        // Apple PushKit : signaler l'appel CallKit immédiatement, avant tout autre travail.
        provider.reportNewIncomingCall(with: uuid, update: update) { [weak self] error in
            if let error {
                NSLog("[ZakiCall] reportNewIncomingCall failed: %@", error.localizedDescription)
                self?.forget(uuid: uuid)
            }
        }
    }

    // MARK: - CallKit

    func providerDidReset(_ provider: CXProvider) {
        calls.removeAll()
        uuidByCallId.removeAll()
    }

    func provider(_ provider: CXProvider, perform action: CXAnswerCallAction) {
        configureCallAudioSession()
        if var info = calls[action.callUUID] {
            info.answered = true
            calls[action.callUUID] = info
            deliverAnsweredCall(info)
        }
        action.fulfill()
    }

    func provider(_ provider: CXProvider, perform action: CXEndCallAction) {
        if let info = calls[action.callUUID] {
            if !endingFromJS {
                evalJS("window.ZakiNativeCall && window.ZakiNativeCall.declineCall(\(Self.jsonString(info.callId)))")
            }
            forget(uuid: action.callUUID)
        }
        endingFromJS = false
        action.fulfill()
    }

    func provider(_ provider: CXProvider, perform action: CXStartCallAction) {
        configureCallAudioSession()
        action.fulfill()
        provider.reportOutgoingCall(with: action.callUUID, startedConnectingAt: Date())
        provider.reportOutgoingCall(with: action.callUUID, connectedAt: Date())
    }

    func provider(_ provider: CXProvider, didActivate audioSession: AVAudioSession) {
        configureCallAudioSession()
    }

    // MARK: - JS call actions

    private func markCallAccepted(callId: String, roomCode: String) {
        guard let uuid = uuidByCallId[callId], var info = calls[uuid] else { return }
        info.answered = true
        calls[uuid] = info
        if answeringFromJS { answeringFromJS = false; return }
        answeringFromJS = true
        let answer = CXAnswerCallAction(call: uuid)
        callController.request(CXTransaction(action: answer)) { [weak self] error in
            if let error {
                NSLog("[ZakiCall] answer from JS failed: %@", error.localizedDescription)
            }
            self?.answeringFromJS = false
        }
        _ = roomCode
    }

    private func endCallFromJS(callId: String) {
        guard let uuid = uuidByCallId[callId] else { return }
        endingFromJS = true
        let end = CXEndCallAction(call: uuid)
        callController.request(CXTransaction(action: end)) { [weak self] error in
            if let error {
                NSLog("[ZakiCall] end from JS failed: %@", error.localizedDescription)
                self?.endingFromJS = false
                self?.forget(uuid: uuid)
            }
        }
    }

    private func startOutgoingCall(_ body: [String: Any]) {
        let callId = Self.string(body["callId"]) ?? UUID().uuidString
        let roomCode = Self.string(body["roomCode"]) ?? ""
        let callerName = Self.string(body["callerName"]) ?? "Zaki"
        let targetId = Self.string(body["targetId"]) ?? ""
        NSLog("[ZakiCall] startOutgoingCall callId=%@ room=%@ target=%@", callId, roomCode, targetId)

        let uuid = UUID()
        calls[uuid] = CallInfo(uuid: uuid, callId: callId, roomCode: roomCode, callerName: callerName, answered: true)
        uuidByCallId[callId] = uuid
        let handle = CXHandle(type: .generic, value: targetId.isEmpty ? callerName : targetId)
        let start = CXStartCallAction(call: uuid, handle: handle)
        start.isVideo = false
        callController.request(CXTransaction(action: start)) { error in
            if let error {
                NSLog("[ZakiCall] CXStartCallAction failed: %@", error.localizedDescription)
            }
        }
        // Le réveil PushKit / FCM du destinataire est déclenché côté serveur via Firestore callSignals/<callId>.
    }

    private func deliverAnsweredCall(_ info: CallInfo) {
        if pageReady, webView != nil {
            let payload: [String: Any] = [
                "callId": info.callId,
                "roomCode": info.roomCode,
                "callerName": info.callerName,
                "autoAccept": true
            ]
            evalJS("window.ZakiNativeCall && window.ZakiNativeCall.receiveIncomingCall(\(Self.json(payload)))")
            return
        }
        pendingLaunchURL = Self.incomingCallURL(roomCode: info.roomCode, callerName: info.callerName, callId: info.callId, autoAccept: true)
        NotificationCenter.default.post(name: .zakiLoadIncomingCallURL, object: pendingLaunchURL)
    }

    private func flushPendingIncomingCallIfNeeded() {
        guard let url = pendingLaunchURL else { return }
        pendingLaunchURL = nil
        NotificationCenter.default.post(name: .zakiLoadIncomingCallURL, object: url)
    }

    func injectPushTokenIfPossible() {
        guard pageReady, let token = storedPushToken, !token.isEmpty else { return }
        evalJS("window.ZakiNativeCall && window.ZakiNativeCall.registerPushToken('ios', \(Self.jsonString(token)))")
    }

    static func incomingCallURL(roomCode: String, callerName: String, callId: String, autoAccept: Bool) -> URL {
        var comps = URLComponents(string: gameOrigin)!
        comps.queryItems = [
            URLQueryItem(name: "incomingCall", value: roomCode),
            URLQueryItem(name: "caller", value: callerName),
            URLQueryItem(name: "callId", value: callId),
            URLQueryItem(name: "autoAccept", value: autoAccept ? "1" : "0")
        ]
        return comps.url ?? URL(string: gameOrigin)!
    }

    private func forget(uuid: UUID) {
        if let info = calls.removeValue(forKey: uuid) {
            uuidByCallId.removeValue(forKey: info.callId)
        }
    }

    private func evalJS(_ js: String) {
        DispatchQueue.main.async { [weak self] in
            self?.webView?.evaluateJavaScript(js, completionHandler: nil)
        }
    }

    private static func flatten(_ payload: [AnyHashable: Any]) -> [String: Any] {
        var out: [String: Any] = [:]
        for (k, v) in payload {
            guard let key = k as? String else { continue }
            if key == "aps", let nested = v as? [AnyHashable: Any] {
                for (nk, nv) in flatten(nested) { out[nk] = nv }
            } else {
                out[key] = v
            }
        }
        return out
    }

    private static func string(_ value: Any?) -> String? {
        if let s = value as? String, !s.isEmpty { return s }
        if let n = value as? NSNumber { return n.stringValue }
        return nil
    }

    private static func boolValue(_ value: Any?) -> Bool {
        if let b = value as? Bool { return b }
        if let n = value as? NSNumber { return n.boolValue }
        if let s = value as? String { return s == "1" || s.lowercased() == "true" }
        return false
    }

    private static func json(_ obj: [String: Any]) -> String {
        guard let data = try? JSONSerialization.data(withJSONObject: obj), let s = String(data: data, encoding: .utf8) else { return "{}" }
        return s
    }

    private static func jsonString(_ s: String) -> String {
        let data = try? JSONSerialization.data(withJSONObject: s, options: .fragmentsAllowed)
        return String(data: data ?? Data("\"\"".utf8), encoding: .utf8) ?? "\"\""
    }
}

extension Notification.Name {
    static let zakiLoadIncomingCallURL = Notification.Name("zakiLoadIncomingCallURL")
}

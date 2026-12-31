import UIKit
import WebKit
import AVFoundation
import Network

/// Plein écran paysage : le jeu GitHub Pages dans une WKWebView, ponts Auth / StoreKit, écran hors-ligne.
final class GameViewController: UIViewController, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
    static let gameURL = URL(string: "https://donchao30.github.io/zaki/")!
    static let allowedHost = "donchao30.github.io"

    private var webView: WKWebView!
    private let offlineView = OfflineView()
    private let monitor = NWPathMonitor()
    private var lastOnline = true

    override var prefersStatusBarHidden: Bool { true }
    override var prefersHomeIndicatorAutoHidden: Bool { true }
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }
    override var supportedInterfaceOrientations: UIInterfaceOrientationMask { .landscape }
    override var preferredInterfaceOrientationForPresentation: UIInterfaceOrientation { .landscapeRight }
    override var shouldAutorotate: Bool { true }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(red: 0.165, green: 0.078, blue: 0.376, alpha: 1)
        configureAudioSession()
        buildWebView()
        buildOffline()
        startNetworkMonitor()
        IOSAuth.shared.presenter = self
        IOSAuth.shared.webView = webView
        IOSBilling.shared.webView = webView
        IOSBilling.shared.start()
        IOSAds.shared.webView = webView
        IOSAds.shared.presenter = self
        IOSAds.shared.start()
        ZakiCallManager.shared.attach(webView: webView)
        NotificationCenter.default.addObserver(self, selector: #selector(loadIncomingCallURL(_:)), name: .zakiLoadIncomingCallURL, object: nil)
        loadGame()
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        setNeedsUpdateOfHomeIndicatorAutoHidden()
        setNeedsUpdateOfScreenEdgesDeferringSystemGestures()
    }

    deinit {
        monitor.cancel()
        NotificationCenter.default.removeObserver(self)
    }

    private func configureAudioSession() {
        let session = AVAudioSession.sharedInstance()
        try? session.setCategory(.playAndRecord, mode: .voiceChat, options: [.defaultToSpeaker, .allowBluetooth, .mixWithOthers])
        try? session.setActive(true)
    }

    private func buildWebView() {
        let config = WKWebViewConfiguration()
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.allowsAirPlayForMediaPlayback = true
        config.allowsPictureInPictureMediaPlayback = false
        config.defaultWebpagePreferences.allowsContentJavaScript = true
        config.preferences.javaScriptCanOpenWindowsAutomatically = false
        config.applicationNameForUserAgent = "ZakiIOS/1.0"
        config.userContentController.add(self, name: "iosAuth")
        config.userContentController.add(self, name: "iosBilling")
        config.userContentController.add(self, name: "zakiNative")
        config.userContentController.add(self, name: "iosAds")
        config.userContentController.addUserScript(WKUserScript(source: IOSAds.bridgeJS, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        config.userContentController.addUserScript(WKUserScript(source: Self.bridgeJS, injectionTime: .atDocumentStart, forMainFrameOnly: true))

        let wv = WKWebView(frame: .zero, configuration: config)
        wv.navigationDelegate = self
        wv.uiDelegate = self
        wv.scrollView.contentInsetAdjustmentBehavior = .never
        wv.scrollView.bounces = false
        wv.scrollView.isScrollEnabled = false
        wv.isOpaque = false
        wv.backgroundColor = view.backgroundColor
        wv.scrollView.backgroundColor = view.backgroundColor
        if #available(iOS 16.4, *) { wv.isInspectable = false }
        wv.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(wv)
        NSLayoutConstraint.activate([
            wv.topAnchor.constraint(equalTo: view.topAnchor),
            wv.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            wv.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            wv.trailingAnchor.constraint(equalTo: view.trailingAnchor)
        ])
        webView = wv
    }

    private func buildOffline() {
        offlineView.translatesAutoresizingMaskIntoConstraints = false
        offlineView.isHidden = true
        offlineView.onRetry = { [weak self] in self?.loadGame() }
        view.addSubview(offlineView)
        NSLayoutConstraint.activate([
            offlineView.topAnchor.constraint(equalTo: view.topAnchor),
            offlineView.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            offlineView.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            offlineView.trailingAnchor.constraint(equalTo: view.trailingAnchor)
        ])
    }

    private func startNetworkMonitor() {
        monitor.pathUpdateHandler = { [weak self] path in
            DispatchQueue.main.async {
                guard let self else { return }
                let online = path.status == .satisfied
                if online && !self.lastOnline { self.loadGame() }
                self.lastOnline = online
                if !online { self.showOffline(true) }
            }
        }
        monitor.start(queue: DispatchQueue(label: "zaki.net"))
    }

    private func loadGame() {
        showOffline(false)
        ZakiCallManager.shared.pageReady = false
        let url = ZakiCallManager.shared.pendingLaunchURL ?? Self.gameURL
        ZakiCallManager.shared.pendingLaunchURL = nil
        webView.load(URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 30))
    }

    @objc private func loadIncomingCallURL(_ note: Notification) {
        guard let url = note.object as? URL else { return }
        showOffline(false)
        ZakiCallManager.shared.pageReady = false
        webView.load(URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 30))
    }

    private func showOffline(_ show: Bool) {
        offlineView.isHidden = !show
        webView.isHidden = show
    }

    // MARK: - JS bridges

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        if message.name == "iosAuth" {
            let body = message.body as? [String: Any]
            let provider = (body?["provider"] as? String) ?? (message.body as? String) ?? ""
            Task { @MainActor in IOSAuth.shared.signIn(provider: provider) }
            return
        }
        if message.name == "iosBilling" {
            let body = message.body as? [String: Any] ?? [:]
            let action = (body["action"] as? String) ?? "purchase"
            Task { @MainActor in
                switch action {
                case "restore":
                    IOSBilling.shared.restore()
                case "confirm":
                    let tid = (body["transactionId"] as? String) ?? ""
                    IOSBilling.shared.confirm(transactionId: tid)
                default:
                    let sku = (body["sku"] as? String) ?? ""
                    IOSBilling.shared.purchase(sku: sku)
                }
            }
            return
        }
        if message.name == "iosAds" {
            let body = message.body as? [String: Any] ?? [:]
            Task { @MainActor in IOSAds.shared.handle(body) }
            return
        }
        if message.name == "zakiNative" {
            let body = message.body as? [String: Any] ?? [:]
            Task { @MainActor in ZakiCallManager.shared.handleJSMessage(body) }
        }
    }

    // MARK: - Navigation

    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = navigationAction.request.url else { decisionHandler(.allow); return }
        if url.scheme == "about" || url.scheme == "blob" { decisionHandler(.allow); return }
        if let host = url.host, host == Self.allowedHost || host.hasSuffix(".firebaseapp.com") || host.hasSuffix(".google.com") || host.hasSuffix(".gstatic.com") || host.hasSuffix(".googleapis.com") || host.hasSuffix(".facebook.com") || host.hasSuffix(".apple.com") {
            decisionHandler(.allow)
            return
        }
        if navigationAction.navigationType == .linkActivated {
            UIApplication.shared.open(url)
            decisionHandler(.cancel)
            return
        }
        decisionHandler(.allow)
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        showOffline(true)
    }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        let ns = error as NSError
        if ns.domain == NSURLErrorDomain { showOffline(true) }
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        showOffline(false)
        ZakiCallManager.shared.markPageReady()
        Task { await IOSBilling.shared.deliverUnfinished() }
        IOSAds.shared.pushState()
    }

    // MARK: - Media capture (Party vocale WebRTC)

    @available(iOS 15.0, *)
    func webView(_ webView: WKWebView, requestMediaCapturePermissionFor origin: WKSecurityOrigin, initiatedByFrame frame: WKFrameInfo, type: WKMediaCaptureType, decisionHandler: @escaping (WKPermissionDecision) -> Void) {
        if type == .microphone || type == .cameraAndMicrophone {
            AVAudioSession.sharedInstance().requestRecordPermission { granted in
                DispatchQueue.main.async { decisionHandler(granted ? .grant : .deny) }
            }
        } else {
            decisionHandler(.deny)
        }
    }

    private static let bridgeJS = """
    (function () {
      if (window.IOSAuth && window.IOSBilling) return;
      window.IOSAuth = {
        signIn: function (provider) {
          window.webkit.messageHandlers.iosAuth.postMessage({ provider: String(provider || '') });
        }
      };
      window.IOSBilling = {
        purchase: function (sku) {
          window.webkit.messageHandlers.iosBilling.postMessage({ action: 'purchase', sku: String(sku || '') });
        },
        restore: function () {
          window.webkit.messageHandlers.iosBilling.postMessage({ action: 'restore' });
        },
        confirm: function (payload) {
          var p = payload || {};
          p.action = 'confirm';
          window.webkit.messageHandlers.iosBilling.postMessage(p);
        }
      };
    })();
    """
}

final class OfflineView: UIView {
    var onRetry: (() -> Void)?

    override init(frame: CGRect) {
        super.init(frame: frame)
        backgroundColor = UIColor(red: 0.23, green: 0.10, blue: 0.48, alpha: 1)
        let title = UILabel()
        title.text = "ZAKI"
        title.font = .systemFont(ofSize: 44, weight: .black)
        title.textColor = UIColor(red: 1, green: 0.82, blue: 0.25, alpha: 1)
        title.textAlignment = .center
        let msg = UILabel()
        msg.text = "Pas de connexion internet.\nVérifie ton wifi ou tes données mobiles."
        msg.font = .systemFont(ofSize: 18, weight: .semibold)
        msg.textColor = .white
        msg.textAlignment = .center
        msg.numberOfLines = 0
        let btn = UIButton(type: .system)
        btn.setTitle("Réessayer", for: .normal)
        btn.titleLabel?.font = .systemFont(ofSize: 22, weight: .black)
        btn.setTitleColor(UIColor(red: 0.29, green: 0.11, blue: 0.56, alpha: 1), for: .normal)
        btn.backgroundColor = UIColor(red: 1, green: 0.76, blue: 0.10, alpha: 1)
        btn.layer.cornerRadius = 24
        btn.widthAnchor.constraint(greaterThanOrEqualToConstant: 180).isActive = true
        btn.heightAnchor.constraint(equalToConstant: 48).isActive = true
        btn.addTarget(self, action: #selector(retry), for: .touchUpInside)
        let stack = UIStackView(arrangedSubviews: [title, msg, btn])
        stack.axis = .vertical
        stack.alignment = .center
        stack.spacing = 16
        stack.translatesAutoresizingMaskIntoConstraints = false
        addSubview(stack)
        NSLayoutConstraint.activate([
            stack.centerXAnchor.constraint(equalTo: safeAreaLayoutGuide.centerXAnchor),
            stack.centerYAnchor.constraint(equalTo: safeAreaLayoutGuide.centerYAnchor),
            stack.leadingAnchor.constraint(greaterThanOrEqualTo: safeAreaLayoutGuide.leadingAnchor, constant: 24),
            stack.trailingAnchor.constraint(lessThanOrEqualTo: safeAreaLayoutGuide.trailingAnchor, constant: -24)
        ])
    }

    required init?(coder: NSCoder) { fatalError("init(coder:)") }

    @objc private func retry() { onRetry?() }
}

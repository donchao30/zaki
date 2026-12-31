import Foundation
import UIKit
import WebKit
import GoogleMobileAds
import UserMessagingPlatform
import AppTrackingTransparency

/// Pubs vidéo récompensées AdMob pour la Roue Zaki (branche feature/rewarded-ads-wheel).
///
/// NON ACTIVÉ : `adsEnabled` vaut false. Tant qu'il vaut false, le pont répond ready = false,
/// le bouton « Regarder une vidéo » reste caché, le SDK n'est pas initialisé et aucune demande ATT n'est faite.
///
/// Sécurité enfants : Zaki est classé 4+ et présenté « dès 4 ans », hors catégorie Enfants.
/// Tant que le public cible n'est pas confirmé, réglages les plus protecteurs :
///  - contenu publicitaire limité à « G » ;
///  - tagForChildDirectedTreatment = true et tagForUnderAgeOfConsent = true (pas de pub personnalisée) ;
///  - pas de demande ATT quand childDirected = true (pas de suivi publicitaire).
///
/// Identifiants : uniquement l'identifiant de TEST officiel Google. Le vrai identifiant AdMob ira dans
/// `rewardedUnitID` et dans Info.plist (GADApplicationIdentifier) avant publication.
@MainActor
final class IOSAds: NSObject, FullScreenContentDelegate {
    static let shared = IOSAds()

    static let adsEnabled = false
    static let childDirected = true
    static let rewardedUnitID = "ca-app-pub-3940256099942544/1712485313" // TEST Google (iOS)

    weak var webView: WKWebView?
    weak var presenter: UIViewController?

    private var rewardedAd: RewardedAd?
    private var loading = false
    private var sdkStarted = false
    private var consentStarted = false
    private var showing = false
    private var currentID = ""
    private var earned = false

    /// À appeler au démarrage (GameViewController.viewDidLoad).
    func start() {
        guard Self.adsEnabled, !consentStarted, let vc = presenter else { return }
        consentStarted = true
        let params = RequestParameters()
        params.isTaggedForUnderAgeOfConsent = Self.childDirected
        ConsentInformation.shared.requestConsentInfoUpdate(with: params) { [weak self] _ in
            Task { @MainActor in
                guard let self else { return }
                try? await ConsentForm.loadAndPresentIfRequired(from: vc)
                if ConsentInformation.shared.canRequestAds {
                    await self.startSDK()
                }
                self.pushState()
            }
        }
    }

    private func startSDK() async {
        guard !sdkStarted else { return }
        sdkStarted = true
        let cfg = MobileAds.shared.requestConfiguration
        cfg.maxAdContentRating = GADMaxAdContentRating.general
        if Self.childDirected {
            cfg.tagForChildDirectedTreatment = true
            cfg.tagForUnderAgeOfConsent = true
        } else if #available(iOS 14, *) {
            // Public adulte uniquement : demande d'autorisation de suivi (ATT).
            _ = await ATTrackingManager.requestTrackingAuthorization()
        }
        await MobileAds.shared.start()
        await loadAd()
    }

    private func loadAd() async {
        guard sdkStarted, !loading, rewardedAd == nil else { return }
        loading = true
        defer { loading = false }
        do {
            let ad = try await RewardedAd.load(with: Self.rewardedUnitID, request: Request())
            ad.fullScreenContentDelegate = self
            rewardedAd = ad
        } catch {
            rewardedAd = nil
        }
        pushState()
    }

    // MARK: - Messages depuis le jeu

    func handle(_ body: [String: Any]) {
        let action = (body["action"] as? String) ?? ""
        switch action {
        case "ready":
            pushState()
        case "show":
            let id = (body["id"] as? String) ?? ""
            let nonce = (body["nonce"] as? String) ?? ""
            show(id: id, nonce: nonce)
        default:
            break
        }
    }

    private func show(id: String, nonce: String) {
        guard Self.adsEnabled, !showing, let ad = rewardedAd, let vc = presenter else {
            if Self.adsEnabled { Task { await loadAd() } }
            sendResult(id: id, ok: false, reason: "unavailable")
            return
        }
        rewardedAd = nil
        showing = true
        currentID = id
        earned = false
        // Vérification côté serveur (SSV) : Google rappelle zaki-api avec ce nonce (custom_data).
        let options = ServerSideVerificationOptions()
        options.customRewardString = nonce
        ad.serverSideVerificationOptions = options
        ad.present(from: vc) { [weak self] in
            self?.earned = true
        }
    }

    func adDidDismissFullScreenContent(_ ad: FullScreenPresentingAd) {
        showing = false
        sendResult(id: currentID, ok: earned, reason: earned ? "rewarded" : "dismissed")
        Task { await loadAd() }
    }

    func ad(_ ad: FullScreenPresentingAd, didFailToPresentFullScreenContentWithError error: Error) {
        showing = false
        sendResult(id: currentID, ok: false, reason: "error")
        Task { await loadAd() }
    }

    // MARK: - Natif -> JS

    private func sendResult(id: String, ok: Bool, reason: String) {
        let js = "window.ZakiAds && window.ZakiAds._result(\(Self.quote(id)),\(ok),\(Self.quote(reason)))"
        webView?.evaluateJavaScript(js, completionHandler: nil)
    }

    func pushState() {
        let ready = Self.adsEnabled
        let js = "window.IOSAds && (window.IOSAds.ready = \(ready)); window.ZakiAds && window.ZakiAds._state && window.ZakiAds._state();"
        webView?.evaluateJavaScript(js, completionHandler: nil)
    }

    private static func quote(_ s: String) -> String {
        let data = (try? JSONSerialization.data(withJSONObject: [s])) ?? Data("[\"\"]".utf8)
        let arr = String(data: data, encoding: .utf8) ?? "[\"\"]"
        return String(arr.dropFirst().dropLast())
    }

    /// Injecté au chargement de la page : window.IOSAds
    static let bridgeJS = """
    (function () {
      if (window.IOSAds) return;
      window.IOSAds = {
        ready: false,
        show: function (id, placement, nonce) {
          window.webkit.messageHandlers.iosAds.postMessage({ action: 'show', id: String(id || ''), placement: String(placement || ''), nonce: String(nonce || '') });
        }
      };
    })();
    """
}

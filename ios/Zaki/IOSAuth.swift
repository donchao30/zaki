import AuthenticationServices
import CryptoKit
import GoogleSignIn
import UIKit
import WebKit

/// Connexion native : Sign in with Apple + Google (sans popup WKWebView). Réponses : window.onZakiAuth / onZakiAuthError.
final class IOSAuth: NSObject, ASAuthorizationControllerDelegate, ASAuthorizationControllerPresentationContextProviding {
    static let shared = IOSAuth()
    weak var presenter: UIViewController?
    weak var webView: WKWebView?
    private var currentNonce: String?

    func signIn(provider: String) {
        DispatchQueue.main.async {
            switch provider {
            case "apple": self.appleSignIn()
            case "google": self.googleSignIn()
            case "facebook": self.facebookSignIn()
            default: self.fail("indisponible")
            }
        }
    }

    private func appleSignIn() {
        let nonce = Self.randomNonce()
        currentNonce = nonce
        let request = ASAuthorizationAppleIDProvider().createRequest()
        request.requestedScopes = [.fullName, .email]
        request.nonce = Self.sha256(nonce)
        let controller = ASAuthorizationController(authorizationRequests: [request])
        controller.delegate = self
        controller.presentationContextProvider = self
        controller.performRequests()
    }

    func presentationAnchor(for controller: ASAuthorizationController) -> ASPresentationAnchor {
        if let window = presenter?.view.window { return window }
        let windows = UIApplication.shared.connectedScenes
            .compactMap { $0 as? UIWindowScene }
            .flatMap { $0.windows }
        return windows.first { $0.isKeyWindow } ?? windows.first ?? UIWindow()
    }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithAuthorization authorization: ASAuthorization) {
        guard let cred = authorization.credential as? ASAuthorizationAppleIDCredential,
              let tokenData = cred.identityToken,
              let idToken = String(data: tokenData, encoding: .utf8),
              let nonce = currentNonce else {
            fail("erreur")
            return
        }
        currentNonce = nil
        var payload: [String: Any] = ["provider": "apple", "idToken": idToken, "nonce": nonce]
        if let code = cred.authorizationCode, let codeStr = String(data: code, encoding: .utf8) {
            payload["authorizationCode"] = codeStr
        }
        succeed(payload)
    }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: Error) {
        currentNonce = nil
        let cancelled = (error as NSError).code == ASAuthorizationError.canceled.rawValue
        fail(cancelled ? "annulé" : "erreur")
    }

    private func googleSignIn() {
        guard let presenter else { fail("erreur"); return }
        let iosClient = (Bundle.main.object(forInfoDictionaryKey: "GIDClientID") as? String)?.trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
        let serverClient = ((Bundle.main.object(forInfoDictionaryKey: "GIDServerClientID") as? String) ?? "465976346725-n1g4m10fnvl6kik5dacgfumt1f6db56q.apps.googleusercontent.com")
            .trimmingCharacters(in: .whitespacesAndNewlines)
        guard !iosClient.isEmpty, !iosClient.contains("REMPLACER"), !iosClient.hasPrefix("$(") else {
            fail("google-ios-client-manquant")
            return
        }
        GIDSignIn.sharedInstance.configuration = GIDConfiguration(clientID: iosClient, serverClientID: serverClient)
        GIDSignIn.sharedInstance.signIn(withPresenting: presenter) { [weak self] result, error in
            if let error {
                let ns = error as NSError
                let cancelled = (error as? GIDSignInError)?.code == .canceled
                    || (ns.domain == "com.google.GIDSignIn" && ns.code == GIDSignInError.canceled.rawValue)
                self?.fail(cancelled ? "annulé" : "erreur")
                return
            }
            guard let user = result?.user else { self?.fail("erreur"); return }
            user.refreshTokensIfNeeded { refreshed, refreshError in
                if refreshError != nil {
                    self?.fail("erreur")
                    return
                }
                guard let token = (refreshed ?? user).idToken?.tokenString, !token.isEmpty else {
                    self?.fail("erreur")
                    return
                }
                self?.succeed(["provider": "google", "idToken": token])
            }
        }
    }

    /// Facebook : le jeu web a facebook:false pour l'instant. On ouvre une session Safari si un App ID est fourni plus tard.
    private func facebookSignIn() {
        fail("indisponible")
    }

    private func succeed(_ payload: [String: Any]) {
        eval("window.onZakiAuth(\(Self.json(payload)))")
    }

    private func fail(_ message: String) {
        eval("window.onZakiAuthError({message:\(Self.jsonString(message))})")
    }

    private func eval(_ js: String) {
        DispatchQueue.main.async { self.webView?.evaluateJavaScript(js, completionHandler: nil) }
    }

    private static func json(_ obj: [String: Any]) -> String {
        guard let data = try? JSONSerialization.data(withJSONObject: obj), let s = String(data: data, encoding: .utf8) else { return "{}" }
        return s
    }

    private static func jsonString(_ s: String) -> String {
        let data = try? JSONSerialization.data(withJSONObject: s, options: .fragmentsAllowed)
        return String(data: data ?? Data("\"erreur\"".utf8), encoding: .utf8) ?? "\"erreur\""
    }

    private static func randomNonce(length: Int = 32) -> String {
        let chars = Array("0123456789ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvwxyz-._")
        var result = ""
        var remaining = length
        while remaining > 0 {
            var random: UInt8 = 0
            _ = SecRandomCopyBytes(kSecRandomDefault, 1, &random)
            if random < chars.count {
                result.append(chars[Int(random)])
                remaining -= 1
            }
        }
        return result
    }

    private static func sha256(_ input: String) -> String {
        let hash = SHA256.hash(data: Data(input.utf8))
        return hash.map { String(format: "%02x", $0) }.joined()
    }
}

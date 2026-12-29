import UIKit
import GoogleSignIn

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {
    var window: UIWindow?

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil) -> Bool {
        ZakiCallManager.shared.start()
        configureGoogleSignIn()
        let window = UIWindow(frame: UIScreen.main.bounds)
        window.rootViewController = GameViewController()
        window.makeKeyAndVisible()
        self.window = window
        return true
    }

    private func configureGoogleSignIn() {
        let iosClient = (Bundle.main.object(forInfoDictionaryKey: "GIDClientID") as? String)?
            .trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
        let serverClient = (Bundle.main.object(forInfoDictionaryKey: "GIDServerClientID") as? String)?
            .trimmingCharacters(in: .whitespacesAndNewlines)
            ?? "465976346725-n1g4m10fnvl6kik5dacgfumt1f6db56q.apps.googleusercontent.com"
        guard !iosClient.isEmpty, !iosClient.contains("REMPLACER") else { return }
        GIDSignIn.sharedInstance.configuration = GIDConfiguration(clientID: iosClient, serverClientID: serverClient)
    }

    func application(_ app: UIApplication, open url: URL, options: [UIApplication.OpenURLOptionsKey: Any] = [:]) -> Bool {
        GIDSignIn.sharedInstance.handle(url)
    }

    func application(_ application: UIApplication, supportedInterfaceOrientationsFor window: UIWindow?) -> UIInterfaceOrientationMask {
        .landscape
    }
}

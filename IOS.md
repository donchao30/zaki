# Appli iPhone Zaki — App Store (`fr.zaki.jeu`)

Le jeu web (`https://donchao30.github.io/zaki/`) tourne dans une `WKWebView` native.
Ori n'a pas de Mac : la compilation se fait sur GitHub Actions (`macos-latest`).

Bundle ID : `fr.zaki.jeu`  
iPhone uniquement, paysage, StoreKit 2, Sign in with Apple, Party vocale (micro).

## Ce qui est déjà dans le dépôt

- Jeu web : suppression de compte, bouton « Continuer avec Apple », pont `IOSBilling` / `IOSAuth`.
- Projet iOS : `ios/` (généré avec XcodeGen via `ios/project.yml`).
- Pont d’appel : `zakiNative` / `window.ZakiNativeCall`, haut-parleur, PushKit VoIP + CallKit (`NATIVE_CALL_BRIDGE.md`).
- Workflow : `.github/workflows/ios.yml`.

Le wrapper charge **le site en ligne**. Les changements `game.js` / `ui.js` / `index.html` ne sont visibles dans l'appli qu'après fusion sur `main` et publication GitHub Pages.

## Étapes manuelles restantes (Firebase / Apple / GitHub)

Le compte Apple Developer individuel a été payé le 22/12/2026. Attendre l'activation, puis :

### 1. Apple Developer

1. [developer.apple.com](https://developer.apple.com/account) > Certificates, IDs & Profiles.
2. Identifiant d'app **explicite** `fr.zaki.jeu`, nom « Zaki ».
3. Capacités à cocher : **Sign in with Apple**, **In-App Purchase**, **Push Notifications**. Créer aussi une clé APNs / certificat VoIP pour PushKit.
4. Créer un certificat **Apple Distribution** (sans Mac : CSR via l'outil d'Apple, ou depuis le Mac d'un proche). Exporter le `.p12`.
5. Créer un profil **App Store** pour `fr.zaki.jeu`, télécharger le `.mobileprovision`.

### 2. App Store Connect

1. Créer l'app iOS **Zaki**, bundle `fr.zaki.jeu`, langue principale français.
2. Créer les 7 achats intégrés **consommables**, mêmes identifiants que Google Play :

   | ID produit     | Description                 | Prix   |
   |----------------|-----------------------------|--------|
   | `gems_250`     | 100 gemmes                  | 1,99 € |
   | `gems_800`     | 280 gemmes                  | 4,99 € |
   | `gems_1600`    | 480 gemmes                  | 7,99 € |
   | `gems_3500`    | 950 gemmes                  | 14,99 € |
   | `gems_7500`    | 2 000 gemmes                | 29,99 € |
   | `gems_16000`   | 4 200 gemmes                | 59,99 € |
   | `pass_premium` | Passe Premium 1 semaine     | 4,99 € |

3. Remplir la fiche : captures iPhone paysage, description, âge, URL de confidentialité  
   `https://donchao30.github.io/zaki/confidentialite.html`.
4. Créer une clé API App Store Connect (Users and Access > Integrations > App Store Connect API) : noter **Key ID**, **Issuer ID**, télécharger le `.p8`.
5. Accords, fiscalité et banque (Paid Apps) pour vendre les gemmes.

### 3. Firebase (`zaki-14cfe`)

1. Authentication > Sign-in method > activer **Apple**.
   - Pour iOS natif, renseigner le Services ID / Team ID / clé `.p8` Apple si Firebase le demande (révocation des jetons à la suppression de compte).
2. Paramètres du projet > Ajouter une application **iOS**, bundle `fr.zaki.jeu`.
3. Télécharger `GoogleService-Info.plist` (ne pas le committer s'il contient des IDs que tu préfères garder hors dépôt). Recopier :
   - `CLIENT_ID` → secret GitHub `GOOGLE_IOS_CLIENT_ID` **et** `ios/Config.xcconfig`
   - `REVERSED_CLIENT_ID` → secret `GOOGLE_REVERSED_CLIENT_ID` **et** `ios/Config.xcconfig`
   Ces deux valeurs publiques sont déjà renseignées dans `ios/Config.xcconfig`.
4. Authentication > Settings > Domaines autorisés : `donchao30.github.io` (déjà nécessaire pour le web).
5. Les règles Firestore actuelles suffisent : chaque joueur lit / écrit / supprime uniquement `joueurs/{uid}`.

Sans `GOOGLE_IOS_CLIENT_ID`, Sign in with Apple et les achats fonctionnent ; « Continuer avec Google » dans l'appli iPhone affichera un message de configuration.

### 4. Secrets GitHub (dépôt `donchao30/zaki`)

Settings > Secrets and variables > Actions :

| Secret | Contenu |
|--------|---------|
| `ASC_KEY_ID` | Key ID de la clé API App Store Connect |
| `ASC_ISSUER_ID` | Issuer ID |
| `ASC_KEY_P8` | contenu du fichier `.p8` |
| `APPLE_TEAM_ID` | Team ID (Membership) |
| `IOS_CERTIFICATE_P12` | `.p12` Distribution encodé en base64 (`base64 -w0 cert.p12`) |
| `IOS_CERTIFICATE_PASSWORD` | mot de passe du `.p12` |
| `IOS_PROVISION_PROFILE` | `.mobileprovision` encodé en base64 |
| `GOOGLE_IOS_CLIENT_ID` | optionnel, client OAuth iOS |
| `GOOGLE_REVERSED_CLIENT_ID` | optionnel, `com.googleusercontent.apps.…` |

### 5. Lancer la compilation

1. Ouvrir **Actions** > **Appli iOS**.
2. Sur la PR : le job **Build simulateur** vérifie que le projet compile.
3. Quand les secrets sont en place : **Run workflow** (`workflow_dispatch`) pour archiver, signer et envoyer TestFlight.
4. Dans App Store Connect > TestFlight, ajouter des testeurs internes, puis soumettre à l'examen.

## Ponts JavaScript

Identiques à Android, avec les mêmes callbacks.

- `window.IOSAuth.signIn('apple'|'google'|'facebook')` → `window.onZakiAuth` / `window.onZakiAuthError`
- `window.IOSBilling.purchase(sku)` → `window.onZakiPurchase({ sku, ok, transactionId })`
- Le jeu crédite puis appelle `IOSBilling.confirm({ transactionId })` ; Swift n'appelle `transaction.finish()` qu'après cette confirmation.
- `window.IOSBilling.restore()` pour les transactions StoreKit encore non terminées.

Aucun paiement web n'est proposé sur iOS.

## Compte et Guideline Apple

- **4.8** : Sign in with Apple est proposé dès que Google / Facebook le sont.
- **5.1.1(v)** : Réglages > Général > Sauvegarde > **Supprimer mon compte** (confirmation, Firestore puis Firebase Auth).
- **3.1.1** : achats uniquement via StoreKit dans l'appli iPhone.

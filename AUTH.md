# Connexion Google / Facebook / Apple et sauvegarde en ligne — Zaki

Le joueur relie son compte à Google, Facebook, Apple ou un compte Zaki : ses skins, pièces, gemmes, niveau et réglages
sont sauvegardés en ligne (Firebase) et retrouvés sur un autre téléphone.
Sans connexion, le jeu marche comme avant (invité, sauvegarde sur le téléphone).

Le code est déjà dans le jeu (`game.js`, fenêtre « Sauvegarde ton compte », Réglages > Général > Sauvegarde).
Il reste à créer le projet Firebase et l'app Facebook, puis à remplir `firebase-config.js`.

## 1. Firebase (5 min)

1. Va sur https://console.firebase.google.com et crée un projet « Zaki » (Google Analytics : pas nécessaire).
2. **Authentication** > Commencer > onglet **Sign-in method** :
   - active **Google** (choisis ton e-mail d'assistance) ;
   - active **Facebook** (voir étape 2 pour l'ID et le secret de l'app Facebook) ;
   - active **Apple** (obligatoire pour l'App Store dès que Google est proposé — voir IOS.md).
3. **Authentication** > **Settings** > **Domaines autorisés** : ajoute `donchao30.github.io`.
4. **Firestore Database** > Créer une base (mode production, région `eur3` ou proche).
   Onglet **Règles**, colle ceci puis **Publier** :

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /joueurs/{uid} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
     }
   }
   ```

   Chaque joueur ne peut lire et écrire que sa propre sauvegarde.
5. **Paramètres du projet** (roue dentée) > **Tes applications** > icône **Web `</>`** > nom « Zaki web ».
   Firebase affiche un bloc `firebaseConfig`. Recopie `apiKey`, `authDomain`, `projectId` et `appId`
   dans `firebase-config.js`. Ces valeurs sont publiques par conception (ce ne sont pas des mots de passe).

## 2. Facebook (5 min)

1. Va sur https://developers.facebook.com > Mes apps > Créer une app > « Authentifier et demander des données avec Facebook Login ».
2. Dans l'app : **Paramètres** > **Général** : note l'**ID de l'app** et la **Clé secrète**.
   Colle-les dans Firebase (Authentication > Sign-in method > Facebook). La clé secrète ne va **jamais** dans le jeu.
3. Firebase affiche une **URI de redirection OAuth** (`https://…firebaseapp.com/__/auth/handler`).
   Colle-la dans Facebook : **Facebook Login** > **Paramètres** > « URI de redirection OAuth valides ».
4. Passe l'app Facebook en mode **En ligne** (Live) pour que tous les joueurs puissent se connecter.

## 3. Ce que fait le jeu

- Premier lancement (si Firebase est configuré) : fenêtre « Sauvegarde ton compte ». « Plus tard » = invité.
- La fenêtre est aussi dans **Réglages > Général > Sauvegarde**.
- +50 gemmes offertes une seule fois à la première connexion.
- Sauvegarde automatique quelques secondes après chaque changement, et quand le jeu passe en arrière-plan.
- Nouveau téléphone : si le téléphone est neuf, la partie en ligne est chargée directement ;
  s'il a déjà une partie, le joueur choisit laquelle garder.
- Données : un document `joueurs/{uid}` dans Firestore (`data` = les clés `zaki_*`, `t` = date).

## 4. Appli Android (APK)

Dans une WebView, Google **refuse** la fenêtre de connexion web (erreur « disallowed_useragent »).
L'APK doit donc faire la connexion Google en natif et donner le jeton au jeu. Le jeu est déjà prêt :
il appelle `AndroidAuth.signIn('google')` et attend `window.onZakiAuth(...)`.

### 4.1 Déclarer l'appli Android dans Firebase

1. Firebase > Paramètres du projet > Vos applications > **Ajouter une application** > **Android**.
2. Nom du package : `fr.zaki.jeu`.
3. **Empreinte SHA-1** de la clé qui signe l'APK
   (`keytool -list -v -keystore ta-cle.jks` ; si l'appli est sur Google Play : Play Console >
   Intégrité de l'appli > Signature d'application > SHA-1). Ajoute aussi la SHA-1 de la clé d'importation.
4. Enregistrer. `google-services.json` n'est pas nécessaire pour Google (Credential Manager) ni pour Apple (Custom Tabs). Ne l'ajoute que pour activer FCM (notifications d'appel).

### 4.2 Code à ajouter dans l'APK (Credential Manager)

Dépendances Gradle :

```gradle
implementation "androidx.credentials:credentials:1.3.0"
implementation "androidx.credentials:credentials-play-services-auth:1.3.0"
implementation "com.google.android.libraries.identity.googleid:googleid:1.1.1"
```

Dans `MainActivity` (après la création de la WebView `web`) :

```java
// ID client Web du projet Firebase zaki-14cfe (public, ce n'est pas un secret)
static final String WEB_CLIENT_ID = "465976346725-n1g4m10fnvl6kik5dacgfumt1f6db56q.apps.googleusercontent.com";

web.addJavascriptInterface(new Object() {
  @android.webkit.JavascriptInterface
  public void signIn(String provider) {
    runOnUiThread(() -> googleSignIn());
  }
}, "AndroidAuth");

void googleSignIn() {
  androidx.credentials.CredentialManager cm = androidx.credentials.CredentialManager.create(this);
  com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption opt =
      new com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption.Builder(WEB_CLIENT_ID).build();
  androidx.credentials.GetCredentialRequest req =
      new androidx.credentials.GetCredentialRequest.Builder().addCredentialOption(opt).build();
  cm.getCredentialAsync(this, req, null, getMainExecutor(),
    new androidx.credentials.CredentialManagerCallback<androidx.credentials.GetCredentialResponse,
        androidx.credentials.exceptions.GetCredentialException>() {
      public void onResult(androidx.credentials.GetCredentialResponse r) {
        com.google.android.libraries.identity.googleid.GoogleIdTokenCredential c =
            com.google.android.libraries.identity.googleid.GoogleIdTokenCredential.createFrom(r.getCredential().getData());
        String tok = org.json.JSONObject.quote(c.getIdToken());
        web.evaluateJavascript("window.onZakiAuth({provider:'google',idToken:" + tok + "})", null);
      }
      public void onError(androidx.credentials.exceptions.GetCredentialException e) {
        boolean cancelled = e instanceof androidx.credentials.exceptions.GetCredentialCancellationException;
        web.evaluateJavascript("window.onZakiAuthError({message:'" + (cancelled ? "annulé" : "erreur") + "'})", null);
      }
    });
}
```

Le jeu se connecte alors à Firebase avec ce jeton (`signInWithCredential`) : même compte que sur le site.

### 4.2b Apple sur Android

Apple n'a pas de SDK natif Android. Le SDK Firebase Auth Android consomme le jeton Apple : le renvoyer ensuite au jeu JS provoque `Duplicate credential received`.

L'APK ouvre donc Custom Tabs vers Apple avec un nonce généré par l'appli :
- Services ID `fr.zaki.jeu.signin`
- Return URL à ajouter : `https://donchao30.github.io/zaki/apple-callback.html`
- `response_type=code id_token`, `response_mode=fragment` (pas de scope, sinon Apple impose `form_post`)

La page `apple-callback.html` lit le fragment, l'efface de l'historique, puis propose le bouton **Revenir à Zaki**.
Le lien utilise `intent://apple-auth…#Intent;scheme=zaki;package=fr.zaki.jeu;…` pour ouvrir uniquement l'appli Zaki.
Le pont appelle `window.onZakiAuth({ provider: 'apple', idToken, nonce })`. Le jeu JS utilise le jeton **une seule fois**.

Les empreintes SHA-256 Firebase ne sont pas nécessaires pour ce flux Apple. `google-services.json` non plus.

### 4.3 Facebook (plus tard)

Même principe avec le SDK Facebook : `AndroidAuth.signIn('facebook')` → connexion native →
`window.onZakiAuth({ provider: 'facebook', accessToken: '…' })`.
Puis mettre `facebook: true` dans `firebase-config.js`.

Si `AndroidAuth` est absent (navigateur, PWA), le jeu utilise la fenêtre de connexion web de Firebase.

## 5. Appli iPhone

Dans la `WKWebView` iOS, le jeu appelle `IOSAuth.signIn('apple'|'google')` (pont injecté par l'appli).
Sign in with Apple est natif (`ASAuthorizationController`). Google utilise le SDK Google Sign-In, sans popup bloquée.
Détail, client OAuth iOS et secrets : voir **IOS.md**.

Le joueur peut supprimer son compte dans **Réglages > Général > Sauvegarde > Supprimer mon compte**
(document `joueurs/{uid}` puis compte Firebase Auth).

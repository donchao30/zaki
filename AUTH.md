# Connexion Google / Facebook et sauvegarde en ligne — Zaki

Le joueur relie son compte à Google ou Facebook : ses skins, pièces, gemmes, niveau et réglages
sont sauvegardés en ligne (Firebase) et retrouvés sur un autre téléphone.
Sans connexion, le jeu marche comme avant (invité, sauvegarde sur le téléphone).

Le code est déjà dans le jeu (`game.js`, fenêtre « Sauvegarde ton compte », Réglages > Général > Sauvegarde).
Il reste à créer le projet Firebase et l'app Facebook, puis à remplir `firebase-config.js`.

## 1. Firebase (5 min)

1. Va sur https://console.firebase.google.com et crée un projet « Zaki » (Google Analytics : pas nécessaire).
2. **Authentication** > Commencer > onglet **Sign-in method** :
   - active **Google** (choisis ton e-mail d'assistance) ;
   - active **Facebook** (voir étape 2 pour l'ID et le secret de l'app Facebook).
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

Dans une WebView, Google bloque la fenêtre de connexion web. L'APK doit donc fournir un pont natif,
comme pour les achats (`AndroidBilling`) :

- `AndroidAuth.signIn('google')` ou `AndroidAuth.signIn('facebook')` — lance la connexion native
  (Google Sign-In / Credential Manager, ou SDK Facebook).
- En cas de succès, l'APK appelle :

  ```js
  window.onZakiAuth({ provider: 'google', idToken: '…' })        // Google
  window.onZakiAuth({ provider: 'facebook', accessToken: '…' })  // Facebook
  ```

- En cas d'annulation ou d'erreur : `window.onZakiAuthError({ message: '…' })`.

Le jeu se connecte alors à Firebase avec ce jeton. Si `AndroidAuth` est absent (navigateur, PWA),
le jeu utilise la fenêtre de connexion web de Firebase.

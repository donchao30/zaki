# Zaki — Contrat Pont Natif Appels Vocaux & Haut-parleur

Ce document décrit le contrat exact entre le front-end web Zaki (`party.js`) et les coques natives **Android** (Play Store, `fr.zaki.jeu`) et **iOS** (App Store, `WKWebView`) pour :
1. La bascule **Haut-parleur / Écouteur** (`AudioManager` sur Android, `AVAudioSession` sur iOS).
2. Les **appels vocaux entrants façon WhatsApp**, y compris **écran verrouillé** ou **application fermée** (`FCM + ConnectionService` sur Android, `PushKit VoIP + CallKit` sur iOS).

---

## 1. Appels JS → Natif (commandes envoyées par Zaki)

### Android (`JavascriptInterface` exposé sur `window.ZakiNative`)
| Méthode | Paramètres | Rôle côté Android |
|---|---|---|
| `window.ZakiNative.setSpeakerphone(enabled)` | `enabled: boolean` | `AudioManager.setMode(MODE_IN_COMMUNICATION)` + `setSpeakerphoneOn(enabled)` (API 31+ : `setCommunicationDevice(TYPE_BUILTIN_SPEAKER / TYPE_BUILTIN_EARPIECE)`). |
| `window.ZakiNative.startOutgoingCall(jsonPayload)` | JSON `{ callId, targetId, roomCode, callerName, callerId }` | Optionnel : relaie l'appel au backend Firebase/FCM si le web n'a pas accès direct. |
| `window.ZakiNative.onCallAccepted(callId, roomCode)` | `string, string` | Stoppe la sonnerie native / marque l'appel `ConnectionService` comme actif. |
| `window.ZakiNative.onCallDeclined(callId)` | `string` | Stoppe la sonnerie native / termine l'appel `ConnectionService` (`DisconnectCause.REJECTED`). |

### iOS (`WKScriptMessageHandler` nommé `zakiNative`)
Zaki appelle `window.webkit.messageHandlers.zakiNative.postMessage(payload)` avec :
- `{ action: 'setSpeakerphone', enabled: boolean }` → `AVAudioSession.sharedInstance().setCategory(.playAndRecord, mode: .voiceChat, options: [.allowBluetooth])` puis `overrideOutputAudioPort(enabled ? .speaker : .none)`.
- `{ action: 'startOutgoingCall', callId, targetId, roomCode, callerName, callerId }` → optionnel, pour déclencher PushKit/VoIP côté serveur.
- `{ action: 'callAccepted', callId, roomCode }` → informe `CXProvider` / `CXCallController` que l'appel est décroché.
- `{ action: 'callDeclined', callId }` → termine la transaction `CXEndCallAction`.

---

## 2. Appels Natif → JS (`window.ZakiNativeCall`)

Zaki expose l'objet global `window.ZakiNativeCall` dès le chargement de `party.js` :

| Méthode | Signature | Comportement dans Zaki |
|---|---|---|
| `registerPushToken(platform, token)` | `('android' \| 'ios', string)` | Sauvegarde le jeton FCM (Android) ou PushKit VoIP (iOS) en local (`zaki_push_token_v1`) et dans Firestore (`pushTokens/<sha256(callId)>`) si Firebase est prêt. |
| `receiveIncomingCall(data)` | `{ callId, roomCode, callerName, callerSkin?, callerAvatar?, callerId?, autoAccept? }` | Affiche l'écran d'appel plein écran `#zakiCallOverlay` avec sonnerie Web Audio, ou décroche directement si `autoAccept: true` (cas où le joueur a déjà décroché depuis CallKit / ConnectionService sur écran verrouillé). |
| `acceptCall(roomCode, callerName, callId?)` | `(string, string, string?)` | Coupe la sonnerie, déverrouille l'audio, applique le mode Haut-parleur/Écouteur, rejoint la salle Party `roomCode` micro ouvert et ouvre le panneau Party. |
| `declineCall(callId)` | `(string)` | Coupe la sonnerie, ferme l'overlay et notifie l'appelant sur MQTT (`call_decline`). |
| `setSpeakerphoneState(enabled)` | `(boolean)` | Synchronise l'état visuel du bouton Haut-parleur / Écouteur quand la route audio change côté OS (ex. bouton CallKit ou casque Bluetooth). |
| `getPlayerCallId()` | `() => string` | Retourne l'identifiant d'appel stable du joueur (son Code Ami Zaki). |

---

## 3. Deep-link de réveil depuis l'écran verrouillé

Lorsque l'application est fermée et réveillée par une notification push (Android `FCM` + `ConnectionService` ou iOS `PushKit` + `CallKit`), la coque native ouvre la WebView sur :

```
https://donchao30.github.io/zaki/?incomingCall=<ROOM_CODE>&caller=<CALLER_NAME>&callId=<CALL_ID>&autoAccept=1
```

- Si `autoAccept=1` (le joueur a déjà décroché sur l'écran verrouillé natif), Zaki rejoint immédiatement la Party vocale sans afficher une seconde sonnerie.
- Si `autoAccept=0` ou absent, Zaki affiche l'écran d'appel entrant `#zakiCallOverlay`.
- Les paramètres sont aussitôt nettoyés de la barre d'adresse via `history.replaceState`.

---

## 4. Signalisation temps réel (app ouverte) & Push (écran verrouillé)

- **App ouverte :** canal MQTT personnel anonymisé par SHA-256 : `zakigame7/call/<sha256(FRIEND_ID)>`.
  - Messages JSON : `call_ring`, `call_cancel`, `call_accept`, `call_decline`.
- **Écran verrouillé / app fermée :**
  - Le jeton natif est enregistré via `window.ZakiNativeCall.registerPushToken('android' | 'ios', token)`.
  - Lors d'un appel sortant, Zaki écrit aussi un document `callSignals/<callId>` dans Firestore (si disponible) afin qu'une Cloud Function Firebase envoie :
    - **Android :** message **FCM haute priorité** (`priority: "high"`, data-only) qui réveille `FirebaseMessagingService` → affiche l'écran d'appel natif `ConnectionService` / notification plein écran (`USE_FULL_SCREEN_INTENT`).
    - **iOS :** push **PushKit VoIP** (`apns-push-type: voip`) → appelle immédiatement `CXProvider.reportNewIncomingCall(...)` (**CallKit**).

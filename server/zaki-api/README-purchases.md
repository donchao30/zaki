# Vérification serveur des achats Zaki (branche security/server-purchase-verification)

Rien ici n'est en production. Les routes répondent 503 tant que `ZAKI_IAP_ENABLED` n'est pas `1`.

## Routes
- `POST /api/purchase-verify` — `Authorization: Bearer <Firebase ID token>`
  - Android : `{ platform: "android", sku, purchaseToken, tzOffset }`
  - iOS : `{ platform: "ios", sku, signedTransaction (JWS StoreKit 2), transactionId, tzOffset }` (transactionId seul accepté pour l'ancien pont : relu chez Apple)
  - Réponse 200 : `{ ok, status: "credited"|"already", key, sku, gems, passWeek, wallet }`
  - 202 achat en attente, 400 preuve refusée, 401 jeton Firebase invalide, 409 achat déjà lié à un autre compte, 503 non configuré.
- `POST /api/wallet` — achats vérifiés du joueur connecté.

## Variables d'environnement (à ajouter sur Vercel, jamais dans le code)
- `ZAKI_IAP_ENABLED` : `1` pour activer.
- `ZAKI_FIREBASE_SA` : compte de service Firebase/Google Cloud du projet zaki-14cfe (JSON ou base64), droits Firestore. Écrit `achats_verifies` et `portefeuilles` hors règles.
- `ZAKI_PLAY_SA` : compte de service Google Play (JSON ou base64) autorisé dans Play Console avec « Afficher les données financières » / « Gérer les commandes et les abonnements ».
- `APPLE_IAP_KEY_ID`, `APPLE_IAP_PRIVATE_KEY`, `APPLE_IAP_ISSUER_ID` : clé App Store Server API (la clé App Store Connect 849VRGN5T9 a répondu « Invalid transaction id » et non 401, donc elle est acceptée).
- `ZAKI_IAP_ALLOW_SANDBOX` : `0` pour refuser les achats Sandbox Apple.

## Tests
`npm test`

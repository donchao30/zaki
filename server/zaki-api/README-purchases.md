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


## Remboursements (ajouté ensuite, toujours non activé en production)

- `POST /api/apple-notifications` — App Store Server Notifications V2. Vérifie la signature Apple (JWS + chaîne jusqu'à la racine Apple G3) et le bundle `fr.zaki.jeu`.
  - `REFUND` / `REVOKE` : retire les gemmes (ou la semaine du Passe) de `portefeuilles/{uid}`, marque l'achat remboursé et signale le compte (`refundFlag`, `refundCount`). Les gemmes payées cumulées ne descendent pas sous 0.
  - Si l'achat n'est pas encore crédité, une « pierre tombale » empêche un crédit ultérieur.
  - `REFUND_REVERSED` : rend ce qui avait été retiré.
  - Autres types (`TEST`, etc.) : réponse 200 sans changement. Signature invalide : 400. Vérification désactivée : 503 (Apple renverra la notification).
- `GET|POST /api/refunds-sync` — `Authorization: Bearer <CRON_SECRET>` (Vercel Cron l'envoie automatiquement si la variable `CRON_SECRET` existe).
  - Google : Voided Purchases API (30 derniers jours), retire chaque achat annulé connu du serveur. Idempotent.
  - Apple : relit chaque achat iOS connu (Get Transaction Info). `revocationDate` présent = remboursé ; absent alors que marqué remboursé = remboursement annulé.
- Le jeu (`purchase-verify.js`) lit `wallet.refunds` : il retire sur l'appareil les gemmes remises pour cet achat (jamais sous 0) ou le Passe Premium de la semaine concernée, une seule fois, et affiche « Remboursement : gemmes retirées ».

## Suppression de compte
- `POST /api/account-purchases-delete` — `Authorization: Bearer <Firebase ID token>`. Efface `portefeuilles/{uid}` et anonymise les lignes `achats_verifies` du joueur (`uid` = `deleted`, `orderId` retiré). La ligne reste pour qu'un même achat ne soit pas recrédité à un nouveau compte.
- Le jeu appelle cette route avant d'effacer la sauvegarde, seulement si `window.ZAKI_PURCHASE_VERIFY_URL` est défini. En cas d'échec, rien n'est supprimé.
- Vérification désactivée : la route répond 200 `skipped`, la suppression continue comme avant.

## Variables supplémentaires
- `CRON_SECRET` : secret (16 caractères minimum) exigé par `/api/refunds-sync`.

## À configurer par Ori avant activation (rien n'a été modifié)
- App Store Connect > Zaki > Informations générales > URL des notifications du serveur App Store : Production et Sandbox = `https://zaki-api-donchao30.vercel.app/api/apple-notifications`, version 2.
- Vercel > zaki-api > Cron : ajouter `/api/refunds-sync` (par exemple toutes les 6 heures) et définir `CRON_SECRET` en production. Les crons Vercel ne s'exécutent qu'en production.
- Variables de production : `ZAKI_FIREBASE_SA`, `ZAKI_PLAY_SA`, `APPLE_IAP_KEY_ID`, `APPLE_IAP_ISSUER_ID`, `APPLE_IAP_PRIVATE_KEY`, puis `ZAKI_IAP_ENABLED=1`. Aujourd'hui elles n'existent que sur Preview.

# Achats Zaki — Google Play Billing et Apple StoreKit

Les packs de gemmes et le Passe Premium sont des achats réels (euros), comme sur Stumble Guys.
Aucun achat fictif n’est crédité dans le navigateur. Sur iPhone, les achats passent uniquement par StoreKit (voir IOS.md).

## Pont JavaScript (déjà dans game.js)

L’APK Android doit exposer un pont sur `window.AndroidBilling` :

- `AndroidBilling.purchase(sku)` — lance l’achat Google Play pour le SKU donné (chaîne).
- Optionnel : `AndroidBilling.queryPurchases()` — rappel des achats non consommés au démarrage.

Quand un achat est validé (ou restauré), l’APK appelle :

```js
window.onZakiPurchase({ sku: 'gems_250', ok: true, purchaseToken: '...' })
```

En cas d’annulation ou d’erreur :

```js
window.onZakiPurchaseError({ sku: 'gems_250', message: '...' })
```

Le jeu crédite alors les gemmes ou active le Passe. Il n’y a aucune clé, aucun mot de passe et aucun secret dans le code du jeu.

Si `AndroidBilling` et `IOSBilling` sont absents (navigateur, appli pas encore branchée), le bouton d’achat ouvre une fenêtre claire. Sur iPhone / iPad le message indique l’appli iOS et l’App Store ; ailleurs, l’appli Android et Google Play. Aucun paiement web n’est proposé sur iOS. Rien n’est débité, rien n’est crédité.

Dans l’appli iPhone, `window.IOSBilling.purchase(sku)` lance StoreKit 2. Après crédit, le jeu appelle `IOSBilling.confirm` ; la transaction n’est terminée qu’à ce moment-là. Un bouton « Restaurer mes achats » récupère les transactions encore non terminées.

## IDs produits (Play Console, type « in-app »)

| ID produit (SKU) | Description              | Prix conseillé |
|------------------|--------------------------|----------------|
| `gems_250`       | 100 gemmes | 1,99 €         |
| `gems_800`       | 280 gemmes | 4,99 €         |
| `gems_1600`      | 480 gemmes | 7,99 €         |
| `gems_3500`      | 950 gemmes (Populaire) | 14,99 €        |
| `gems_7500`      | 2 000 gemmes | 29,99 €        |
| `gems_16000`     | 4 200 gemmes (Meilleure valeur) | 59,99 € |
| `pass_premium`   | Passe Premium (semaine)  | 4,99 €         |

Packs de gemmes : produits consommables (il faut les consommer après `onZakiPurchase` pour pouvoir les racheter).
`pass_premium` : produit consommable (valable pour la semaine en cours du Passe dans le jeu). Si tu préfères un abonnement, il faudra un autre ID et un cycle de renouvellement — ce n’est pas branché aujourd’hui.

## Côté APK (Android)

1. Ajouter la dépendance [Play Billing Library](https://developer.android.com/google/play/billing) (BillingClient 7+).
2. Dans le `WebView`, exposer le pont (`@JavascriptInterface`) nommé `AndroidBilling` avec `purchase(String sku)`.
3. Activer JavaScript et, au chargement de la page, éventuellement appeler `queryPurchases()` puis `onZakiPurchase` pour chaque achat déjà payé mais pas encore crédité.
4. Après un achat réussi d’un pack de gemmes, appeler `BillingClient.consumePurchase` une fois que `onZakiPurchase` a été envoyé.
5. Gérer `onPurchasesUpdated`, les achats en attente, et le code d’annulation utilisateur (pas d’erreur agressive : le jeu n’affiche rien de spécial si l’utilisateur ferme la fiche Play).
6. Aucune clé API Play ni fichier de compte de service dans le projet Web. Les identifiants restent dans la Play Console et, si besoin, dans le projet Android privé.

## Côté Play Console

1. Application signée, compte marchand actif, pays / devise euros.
2. Créer les 7 produits in-app ci-dessus, avec les mêmes ID, noms visibles « 250 gemmes », etc., et les prix indiqués.
3. Activer les produits (statut Actif) sur les pistes de test, puis en production.
4. Ajouter des comptes de testeurs de licence pour valider le flux sans vrai débit.
5. Remplir la fiche d’information sur les achats in-app si Google le demande.

## iPhone (App Store)

Les 7 mêmes identifiants produits doivent être créés dans App Store Connect (consommables). Voir **IOS.md** pour la compilation GitHub Actions, les secrets et TestFlight.

## Navigateur

Le bouton fonctionne, il ouvre seulement le message d’achat dans l’appli (Android ou iPhone selon l’appareil). Pas de paiement web.

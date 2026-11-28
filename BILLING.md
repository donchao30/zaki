# Achats Zaki — Google Play Billing

Les packs de gemmes et le Passe Premium sont des achats réels (euros), comme sur Stumble Guys.
Aucun achat fictif n’est crédité dans le navigateur ni sur iPhone.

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

Si `AndroidBilling` est absent (navigateur, iPhone, APK pas encore branché), le bouton d’achat ouvre une fenêtre claire : « Achat disponible dans l’appli Android ». Rien n’est débité, rien n’est crédité.

## IDs produits (Play Console, type « in-app »)

| ID produit (SKU) | Description              | Prix conseillé |
|------------------|--------------------------|----------------|
| `gems_250`       | 250 gemmes               | 1,99 €         |
| `gems_800`       | 800 gemmes               | 4,99 €         |
| `gems_1600`      | 1 600 gemmes             | 7,99 €         |
| `gems_3500`      | 3 500 gemmes (Populaire) | 14,99 €        |
| `gems_7500`      | 7 500 gemmes             | 29,99 €        |
| `gems_16000`     | 16 000 gemmes (Meilleure valeur) | 59,99 € |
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

## Hors Android

iPhone / navigateur : le bouton fonctionne, il ouvre seulement le message « Achat disponible dans l’appli Android ». Pas d’Apple IAP dans cette version.

# Zaki — 3 tours de roue bonus par jour grâce aux vidéos récompensées

Branche `feature/rewarded-ads-wheel`, basée sur `security/server-purchase-verification` (b6477cf).
**Rien n'est en ligne.** Les pubs natives sont désactivées par un interrupteur (`ADS_ENABLED = false` sur Android, `adsEnabled = false` sur iPhone). Seuls les identifiants de TEST officiels Google sont utilisés.

## Ce que voit le joueur
- Écran Roue, à gauche : bouton rose **« Regarder une vidéo pour un tour bonus (x/3) »**. x = vidéos déjà vues aujourd'hui.
- Une vidéo vue jusqu'au bout = **+1 tour bonus**. Les 2 tours gratuits quotidiens ne changent pas.
- TOURNER utilise d'abord les tours gratuits, puis les tours bonus. Le compteur indique « N tours bonus » quand il ne reste plus de tour gratuit.
- Après 3 vidéos : bouton grisé **« 3 tours bonus utilisés aujourd'hui (3/3) »**. Remise à zéro à minuit, heure du téléphone (même règle que les tours gratuits ; reculer la date ne redonne rien).
- Vidéo fermée avant la fin : « Vidéo non terminée, pas de tour bonus. »
- Aucune vidéo disponible : « Pas de vidéo disponible, réessaie plus tard. »
- Site web (sans pont natif) et anciennes versions des applis : bouton caché, roue inchangée.
- Démo locale seulement : `http://localhost:PORT/?adsdemo=1` affiche une fausse vidéo de 5 s marquée « PUBLICITÉ TEST (simulation) ». `&admode=none` simule l'absence de vidéo. Ce mode ne s'active que sur localhost.

## Pont natif (contrat)
- JS → natif : `show(id, placement, nonce)`. Android : `window.AndroidAds`. iPhone : `window.IOSAds.show` → message `iosAds`.
- Natif → JS : `window.ZakiAds._result(id, ok, reason)` avec reason = rewarded | dismissed | unavailable | error ; `window.ZakiAds._state()` quand l'état change.
- `ready()` = le pont existe et l'interrupteur est activé. Si aucune pub n'est chargée, le bouton reste visible et le message « Pas de vidéo disponible » s'affiche.
- Le nonce (32 caractères hexadécimaux) est transmis à AdMob comme `custom_data` pour la vérification serveur.

## Vérification serveur (SSV)
- `GET /api/ads-ssv` : rappel d'AdMob. Vérifie la signature ECDSA avec les clés publiques Google, contrôle le nonce, enregistre le nonce (Firestore `pubs_recompensees`, une fois).
- `GET /api/ads-ssv?claim=<nonce>` : le jeu vérifie que Google a confirmé ; une seule réclamation par nonce.
- Désactivé (503) tant que `ZAKI_ADS_SSV_ENABLED` n'est pas `1`. Nécessite `ZAKI_FIREBASE_SA`.
- Côté jeu, la vérification n'est appelée que si `window.ZakiAdsVerify.confirm(nonce)` existe (pas encore branché).
- Limite : la progression de la roue est stockée sur le téléphone. La SSV empêche de simuler une vidéo vue, mais un joueur qui modifie sa sauvegarde locale peut toujours s'ajouter des tours. Le plafond de 3 par jour est appliqué sur le téléphone.

## Âge / public
- Apple : 4+, pas dans la catégorie Enfants (`isOrEverWasMadeForKids = false`), « Publicité » = non dans la déclaration d'âge.
- Google Play : PEGI 3, « Interactivité des utilisateurs », pas de mention « Contient des annonces ». Le public cible déclaré dans Play Console n'est pas lisible par l'API utilisée.
- Notes de revue Apple : « grand public (tous publics, dès 4 ans) ».
- Réglages appliqués par prudence : contenu pub G, traitement « destiné aux enfants », sous l'âge du consentement, pas de demande ATT. À confirmer avec Ori.

## Avant activation
Voir le rapport : compte AdMob, app-ads.txt à la racine de donchao30.github.io, « Contient des annonces », Sécurité des données, confidentialité de l'app Apple, ATT, politique de confidentialité, message de consentement UMP, vrais identifiants à la place des identifiants de test, passage des interrupteurs à true.

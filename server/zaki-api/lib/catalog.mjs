// Catalogue serveur : seule source des quantités créditées (le client ne décide jamais du montant).
export const PRODUCTS = Object.freeze({
  gems_250: { gems: 100 },
  gems_800: { gems: 280 },
  gems_1600: { gems: 480 },
  gems_3500: { gems: 950 },
  gems_7500: { gems: 2000 },
  gems_16000: { gems: 4200 },
  pass_premium: { pass: true }
});

export const ANDROID_PACKAGE = "fr.zaki.jeu";
export const IOS_BUNDLE_ID = "fr.zaki.jeu";

// Même calcul que le jeu (game.js : dayNum / weekId), avec le décalage horaire du téléphone.
export function weekIdFor(nowMs, tzOffsetMin) {
  const off = Number.isFinite(tzOffsetMin) && Math.abs(tzOffsetMin) <= 14 * 60 ? tzOffsetMin : 0;
  const dayNum = Math.floor((nowMs - off * 60000) / 86400000);
  return Math.floor((dayNum + 3) / 7);
}

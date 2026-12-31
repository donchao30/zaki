package fr.zaki.jeu;

import android.app.Activity;
import android.util.Log;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import androidx.annotation.NonNull;

import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.RequestConfiguration;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;
import com.google.android.gms.ads.rewarded.ServerSideVerificationOptions;
import com.google.android.ump.ConsentInformation;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.UserMessagingPlatform;

import org.json.JSONObject;

/**
 * Pubs vidéo récompensées AdMob pour la Roue Zaki (branche feature/rewarded-ads-wheel).
 *
 * NON ACTIVÉ : {@link #ADS_ENABLED} vaut false. Tant qu'il vaut false, le pont répond ready() = false,
 * le bouton « Regarder une vidéo » reste caché et le SDK n'est pas initialisé.
 *
 * Sécurité enfants : Zaki est classé PEGI 3 / 4+ et présenté « dès 4 ans ». Tant que le public cible
 * n'est pas confirmé, les réglages les plus protecteurs sont appliqués :
 *  - contenu publicitaire limité à « G » (tout public) ;
 *  - tagForUnderAgeOfConsent = true (utilisateurs sous l'âge du consentement, EEE) ;
 *  - tagForChildDirectedTreatment = true (traitement « destiné aux enfants », donc pas de pub personnalisée).
 * À revoir avec Ori avant activation (voir ADS-REWARDED.md).
 *
 * Identifiants : uniquement les identifiants de TEST officiels Google. Les vrais identifiants AdMob
 * seront mis dans {@link #REWARDED_UNIT_ID} et dans AndroidManifest.xml (APPLICATION_ID) avant publication.
 */
public final class ZakiAdsBridge {
    private static final String TAG = "ZakiAds";

    /** Interrupteur principal. false = aucune pub, bouton caché. */
    static final boolean ADS_ENABLED = false;

    /** true = réglages « destiné aux enfants » (pas de personnalisation). */
    static final boolean CHILD_DIRECTED = true;

    /** Bloc vidéo récompensée de TEST Google (Android). */
    static final String REWARDED_UNIT_ID = "ca-app-pub-3940256099942544/5224354917";

    private final Activity activity;
    private final WebView web;
    private RewardedAd rewardedAd;
    private boolean loading = false;
    private boolean sdkReady = false;
    private boolean consentDone = false;
    private boolean showing = false;

    public ZakiAdsBridge(Activity activity, WebView web) {
        this.activity = activity;
        this.web = web;
    }

    /** À appeler depuis onCreate, après la création de la WebView. */
    public void start() {
        if (!ADS_ENABLED) return;
        ConsentRequestParameters params = new ConsentRequestParameters.Builder()
                .setTagForUnderAgeOfConsent(CHILD_DIRECTED)
                .build();
        ConsentInformation info = UserMessagingPlatform.getConsentInformation(activity);
        info.requestConsentInfoUpdate(activity, params, () ->
                UserMessagingPlatform.loadAndShowConsentFormIfRequired(activity, formError -> {
                    consentDone = true;
                    if (info.canRequestAds()) initSdk();
                }), requestError -> {
            consentDone = true;
            if (info.canRequestAds()) initSdk();
        });
    }

    private void initSdk() {
        if (sdkReady) return;
        RequestConfiguration.Builder cfg = new RequestConfiguration.Builder()
                .setMaxAdContentRating(RequestConfiguration.MAX_AD_CONTENT_RATING_G);
        if (CHILD_DIRECTED) {
            cfg.setTagForChildDirectedTreatment(RequestConfiguration.TAG_FOR_CHILD_DIRECTED_TREATMENT_TRUE)
               .setTagForUnderAgeOfConsent(RequestConfiguration.TAG_FOR_UNDER_AGE_OF_CONSENT_TRUE);
        }
        MobileAds.setRequestConfiguration(cfg.build());
        new Thread(() -> MobileAds.initialize(activity, status -> activity.runOnUiThread(() -> {
            sdkReady = true;
            loadAd();
        }))).start();
    }

    private void loadAd() {
        if (!sdkReady || loading || rewardedAd != null) return;
        loading = true;
        RewardedAd.load(activity, REWARDED_UNIT_ID, new AdRequest.Builder().build(), new RewardedAdLoadCallback() {
            @Override
            public void onAdLoaded(@NonNull RewardedAd ad) {
                loading = false;
                rewardedAd = ad;
                notifyState();
            }

            @Override
            public void onAdFailedToLoad(@NonNull LoadAdError error) {
                loading = false;
                rewardedAd = null;
                Log.w(TAG, "rewarded load failed: " + error.getMessage());
                notifyState();
            }
        });
    }

    private void notifyState() {
        js("window.ZakiAds && window.ZakiAds._state && window.ZakiAds._state()");
    }

    private void result(String id, boolean ok, String reason) {
        js("window.ZakiAds && window.ZakiAds._result(" + JSONObject.quote(id) + "," + ok + "," + JSONObject.quote(reason) + ")");
    }

    private void js(String code) {
        activity.runOnUiThread(() -> web.evaluateJavascript(code, null));
    }

    /** Pont JS : window.AndroidAds */
    public final class JsApi {
        /** Le pont existe : le bouton peut s'afficher (même si aucune pub n'est encore chargée). */
        @JavascriptInterface
        public boolean ready() {
            return ADS_ENABLED;
        }

        @JavascriptInterface
        public boolean loaded() {
            return rewardedAd != null;
        }

        @JavascriptInterface
        public void show(final String id, final String placement, final String nonce) {
            activity.runOnUiThread(() -> showAd(id == null ? "" : id, nonce == null ? "" : nonce));
        }
    }

    private void showAd(final String id, final String nonce) {
        if (!ADS_ENABLED || showing) { result(id, false, "unavailable"); return; }
        final RewardedAd ad = rewardedAd;
        if (ad == null) {
            if (consentDone && !sdkReady && UserMessagingPlatform.getConsentInformation(activity).canRequestAds()) initSdk();
            loadAd();
            result(id, false, "unavailable");
            return;
        }
        rewardedAd = null;
        showing = true;
        // Vérification côté serveur (SSV) : Google rappelle zaki-api avec ce nonce (custom_data).
        ad.setServerSideVerificationOptions(new ServerSideVerificationOptions.Builder()
                .setCustomData(nonce)
                .build());
        final boolean[] earned = { false };
        ad.setFullScreenContentCallback(new FullScreenContentCallback() {
            @Override
            public void onAdDismissedFullScreenContent() {
                showing = false;
                result(id, earned[0], earned[0] ? "rewarded" : "dismissed");
                loadAd();
            }

            @Override
            public void onAdFailedToShowFullScreenContent(@NonNull AdError adError) {
                showing = false;
                result(id, false, "error");
                loadAd();
            }
        });
        ad.show(activity, rewardItem -> earned[0] = true);
    }
}

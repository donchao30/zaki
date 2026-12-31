package fr.zaki.jeu;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import androidx.credentials.CredentialManager;
import androidx.credentials.CredentialManagerCallback;
import androidx.credentials.GetCredentialRequest;
import androidx.credentials.GetCredentialResponse;
import androidx.credentials.exceptions.GetCredentialCancellationException;
import androidx.credentials.exceptions.GetCredentialException;

import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.ConsumeParams;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.PurchasesUpdatedListener;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryPurchasesParams;
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption;
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential;

import org.json.JSONObject;

import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

/**
 * Zaki : le jeu (site GitHub Pages) dans une fenêtre plein écran, avec connexion Google,
 * micro WebRTC, Google Play Billing, routage audio Haut-parleur/Écouteur et pont d'appels natifs.
 */
public class MainActivity extends Activity implements PurchasesUpdatedListener, ZakiCallManager.JsEventListener {
    static final String TAG = "ZakiMain";
    static final String URL = "https://donchao30.github.io/zaki/";
    static final String HOST = "donchao30.github.io";
    // ID client Web du projet Firebase zaki-14cfe (public, ce n'est pas un secret)
    static final String WEB_CLIENT_ID = "465976346725-n1g4m10fnvl6kik5dacgfumt1f6db56q.apps.googleusercontent.com";
    static final int REQ_AUDIO_PERM = 1001;
    static final int REQ_NOTIF_PERM = 1002;
    boolean appleAuthInFlight = false;
    boolean appleCallbackReceived = false;
    String pendingAuthJs = null;

    WebView web;
    long backAt = 0;
    boolean pageLoaded = false;
    final Handler uiHandler = new Handler(Looper.getMainLooper());

    // Permission micro WebView (Party vocale)
    PermissionRequest pendingAudioRequest = null;

    // Google Play Billing
    BillingClient billingClient;
    boolean billingReady = false;
    String activePurchaseSku = null;
    final Set<String> handledTokens = Collections.synchronizedSet(new HashSet<>());

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
            setShowWhenLocked(true);
            setTurnScreenOn(true);
        }

        web = new WebView(this);
        setContentView(web);
        immersive();

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setUserAgentString(s.getUserAgentString() + " ZakiApp/2.2");
        web.setBackgroundColor(0xff2a1460);

        web.addJavascriptInterface(new AuthBridge(), "AndroidAuth");
        web.addJavascriptInterface(new BillingBridge(), "AndroidBilling");
        web.addJavascriptInterface(new NativeCallBridge(), "ZakiNative");
        // Pubs vidéo récompensées (Roue) : désactivées tant que ZakiAdsBridge.ADS_ENABLED vaut false.
        ZakiAdsBridge adsBridge = new ZakiAdsBridge(this, web);
        web.addJavascriptInterface(adsBridge.new JsApi(), "AndroidAds");
        adsBridge.start();

        ZakiCallManager.setJsEventListener(this);
        ZakiCallManager.ensureNotificationChannel(this);
        ZakiCallManager.registerPhoneAccount(this);
        ZakiCallManager.registerAudioRouteListener(this);
        ZakiCallManager.fetchFcmTokenIfConfigured(this);
        requestNotificationPermissionIfNeeded();

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                Uri origin = request.getOrigin();
                if (origin == null || !HOST.equals(origin.getHost()) || !"https".equals(origin.getScheme())) {
                    request.deny();
                    return;
                }
                boolean wantsAudio = false;
                for (String res : request.getResources()) {
                    if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(res)) {
                        wantsAudio = true;
                        break;
                    }
                }
                if (!wantsAudio) {
                    request.deny();
                    return;
                }
                runOnUiThread(() -> {
                    if (ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.RECORD_AUDIO)
                            == PackageManager.PERMISSION_GRANTED) {
                        request.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
                    } else {
                        if (pendingAudioRequest != null) {
                            try { pendingAudioRequest.deny(); } catch (Exception ignored) { }
                        }
                        pendingAudioRequest = request;
                        ActivityCompat.requestPermissions(
                                MainActivity.this,
                                new String[]{Manifest.permission.RECORD_AUDIO},
                                REQ_AUDIO_PERM
                        );
                    }
                });
            }
        });

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOST.equals(u.getHost()) || "file".equals(u.getScheme())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { }
                return true; // liens externes : navigateur du téléphone
            }
            @Override
            public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if (r.isForMainFrame()) v.loadUrl("file:///android_asset/offline.html");
            }
            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                if (url != null && url.startsWith("https://" + HOST + "/")) {
                    pageLoaded = true;
                    flushPendingAuthJs();
                    ensureBillingConnected(() -> queryPendingPurchases());
                    injectSavedPushTokenWithRetry();
                    syncSpeakerphoneToJs(ZakiCallManager.isSpeakerphoneOn(MainActivity.this));
                }
            }
        });

        initBilling();
        CallPayload incoming = CallPayload.fromIntent(getIntent());
        if (incoming != null && incoming.isValid()) {
            web.loadUrl(incoming.toDeepLinkUrl(URL));
        } else if (b != null) {
            web.restoreState(b);
            pendingAuthJs = b.getString("pendingAuthJs");
        } else {
            web.loadUrl(URL);
        }
        handleAppleCallback(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        CallPayload incoming = CallPayload.fromIntent(intent);
        if (incoming != null && incoming.isValid()) {
            deliverIncomingCallToWebView(incoming);
        }
        handleAppleCallback(intent);
    }

    void deliverIncomingCallToWebView(CallPayload payload) {
        if (payload == null || !payload.isValid()) return;
        if (pageLoaded && web != null) {
            js("window.ZakiNativeCall&&window.ZakiNativeCall.receiveIncomingCall(" + payload.toJsJson() + ")");
        } else if (web != null) {
            web.loadUrl(payload.toDeepLinkUrl(URL));
        }
    }

    void requestNotificationPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS)
                    != PackageManager.PERMISSION_GRANTED) {
                ActivityCompat.requestPermissions(
                        this,
                        new String[]{Manifest.permission.POST_NOTIFICATIONS},
                        REQ_NOTIF_PERM
                );
            }
        }
    }

    void injectSavedPushTokenWithRetry() {
        String token = ZakiCallManager.getSavedPushToken(this);
        if (token == null || token.isEmpty()) return;
        injectPushToken(token);
        // Ré-injection légère après chargement différé de party.js
        uiHandler.postDelayed(() -> injectPushToken(token), 1500);
    }

    void injectPushToken(String token) {
        if (token == null || token.isEmpty()) return;
        js("window.ZakiNativeCall&&window.ZakiNativeCall.registerPushToken('android'," + JSONObject.quote(token) + ")");
    }

    void syncSpeakerphoneToJs(boolean enabled) {
        js("window.ZakiNativeCall&&window.ZakiNativeCall.setSpeakerphoneState(" + enabled + ")");
    }

    @Override
    public void onSpeakerphoneChanged(boolean enabled) {
        syncSpeakerphoneToJs(enabled);
    }

    @Override
    public void onPushTokenUpdated(String token) {
        injectPushToken(token);
    }

    @Override
    public void onNativeCallDeclined(String callId) {
        js("window.ZakiNativeCall&&window.ZakiNativeCall.declineCall(" + JSONObject.quote(callId) + ")");
    }

    @Override
    public void onIncomingCallWhileActive(CallPayload payload) {
        deliverIncomingCallToWebView(payload);
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, @NonNull String[] permissions, @NonNull int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == REQ_AUDIO_PERM && pendingAudioRequest != null) {
            PermissionRequest req = pendingAudioRequest;
            pendingAudioRequest = null;
            if (grantResults.length > 0 && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
                req.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
            } else {
                req.deny();
            }
        }
    }

    void immersive() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) immersive(); }
    @Override protected void onSaveInstanceState(Bundle b) {
        super.onSaveInstanceState(b);
        web.saveState(b);
        if (pendingAuthJs != null) b.putString("pendingAuthJs", pendingAuthJs);
    }
    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() {
        super.onResume();
        web.onResume();
        if (billingReady) queryPendingPurchases();
        // Le joueur peut rester sur apple-callback.html (Chrome bloque parfois
        // la redirection automatique). On ne efface pas le nonce/state ici :
        // le bouton « Revenir à Zaki » doit encore pouvoir terminer la connexion.
        if (appleAuthInFlight && !appleCallbackReceived) appleAuthInFlight = false;
    }
    @Override protected void onDestroy() {
        uiHandler.removeCallbacksAndMessages(null);
        ZakiCallManager.unregisterAudioRouteListener(this);
        ZakiCallManager.setJsEventListener(null);
        if (pendingAudioRequest != null) {
            try { pendingAudioRequest.deny(); } catch (Exception ignored) { }
            pendingAudioRequest = null;
        }
        if (billingClient != null) {
            try { billingClient.endConnection(); } catch (Exception ignored) { }
        }
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) { web.goBack(); return; }
        long now = System.currentTimeMillis();
        if (now - backAt < 2000) { super.onBackPressed(); return; }
        backAt = now;
        Toast.makeText(this, "Appuie encore pour quitter Zaki", Toast.LENGTH_SHORT).show();
    }

    /** Pont natif appels vocaux & haut-parleur exposé sur window.ZakiNative. */
    class NativeCallBridge {
        @JavascriptInterface
        public void setSpeakerphone(boolean enabled) {
            runOnUiThread(() -> ZakiCallManager.setSpeakerphone(MainActivity.this, enabled));
        }

        @JavascriptInterface
        public void startOutgoingCall(String jsonPayload) {
            Log.d(TAG, "startOutgoingCall: " + (jsonPayload != null ? jsonPayload : "{}"));
            // La signalisation temps réel MQTT et l'écriture Firestore callSignals/<callId>
            // sont effectuées directement par party.js ; on passe simplement l'audio en mode voix.
            runOnUiThread(() -> ZakiCallManager.setSpeakerphone(
                    MainActivity.this,
                    ZakiCallManager.isSpeakerphoneOn(MainActivity.this)
            ));
        }

        @JavascriptInterface
        public void onCallAccepted(String callId, String roomCode) {
            runOnUiThread(() -> ZakiCallManager.onJsCallAccepted(MainActivity.this, callId, roomCode));
        }

        @JavascriptInterface
        public void onCallDeclined(String callId) {
            runOnUiThread(() -> ZakiCallManager.onJsCallDeclined(MainActivity.this, callId));
        }
    }

    /** Pont appelé par le jeu : AndroidAuth.signIn('google'|'apple'). Réponse : window.onZakiAuth / onZakiAuthError. */
    class AuthBridge {
        @JavascriptInterface
        public void signIn(String provider) {
            runOnUiThread(() -> {
                if ("google".equals(provider)) googleSignIn();
                else if ("apple".equals(provider)) appleSignIn();
                else js("window.onZakiAuthError({message:'indisponible'})");
            });
        }
    }

    /** Pont Google Play Billing : AndroidBilling.purchase(sku) / AndroidBilling.queryPurchases(). */
    class BillingBridge {
        @JavascriptInterface
        public void purchase(String sku) {
            if (sku == null || sku.isEmpty()) {
                notifyPurchaseError("", "Produit invalide");
                return;
            }
            runOnUiThread(() -> startPurchase(sku));
        }

        @JavascriptInterface
        public void queryPurchases() {
            runOnUiThread(() -> ensureBillingConnected(() -> queryPendingPurchases()));
        }

        /** Appelé par le jeu une fois l'achat vérifié et crédité par le serveur : consomme l'achat. */
        @JavascriptInterface
        public void confirm(String purchaseToken) {
            if (purchaseToken == null || purchaseToken.isEmpty()) return;
            runOnUiThread(() -> ensureBillingConnected(() -> consumeToken(purchaseToken)));
        }
    }

    void initBilling() {
        billingClient = BillingClient.newBuilder(this)
                .setListener(this)
                .enablePendingPurchases(
                        PendingPurchasesParams.newBuilder().enableOneTimeProducts().build()
                )
                .enableAutoServiceReconnection()
                .build();
        ensureBillingConnected(null);
    }

    void ensureBillingConnected(final Runnable onReady) {
        if (billingClient == null) return;
        if (billingClient.isReady()) {
            billingReady = true;
            if (onReady != null) onReady.run();
            return;
        }
        billingClient.startConnection(new BillingClientStateListener() {
            @Override
            public void onBillingSetupFinished(@NonNull BillingResult billingResult) {
                if (billingResult.getResponseCode() == BillingClient.BillingResponseCode.OK) {
                    billingReady = true;
                    if (onReady != null) runOnUiThread(onReady);
                } else {
                    billingReady = false;
                }
            }
            @Override
            public void onBillingServiceDisconnected() {
                billingReady = false;
            }
        });
    }

    void startPurchase(final String sku) {
        activePurchaseSku = sku;
        ensureBillingConnected(() -> {
            QueryProductDetailsParams.Product product = QueryProductDetailsParams.Product.newBuilder()
                    .setProductId(sku)
                    .setProductType(BillingClient.ProductType.INAPP)
                    .build();
            QueryProductDetailsParams params = QueryProductDetailsParams.newBuilder()
                    .setProductList(Collections.singletonList(product))
                    .build();
            billingClient.queryProductDetailsAsync(params, (billingResult, detailsResult) -> {
                List<ProductDetails> productDetailsList = detailsResult != null ? detailsResult.getProductDetailsList() : null;
                if (billingResult.getResponseCode() != BillingClient.BillingResponseCode.OK
                        || productDetailsList == null || productDetailsList.isEmpty()) {
                    notifyPurchaseError(sku, "Produit indisponible sur Google Play");
                    return;
                }
                ProductDetails pd = productDetailsList.get(0);
                BillingFlowParams.ProductDetailsParams pdParams = BillingFlowParams.ProductDetailsParams.newBuilder()
                        .setProductDetails(pd)
                        .build();
                BillingFlowParams flowParams = BillingFlowParams.newBuilder()
                        .setProductDetailsParamsList(Collections.singletonList(pdParams))
                        .build();
                runOnUiThread(() -> {
                    BillingResult launchRes = billingClient.launchBillingFlow(MainActivity.this, flowParams);
                    if (launchRes.getResponseCode() != BillingClient.BillingResponseCode.OK) {
                        notifyPurchaseError(sku, launchRes.getDebugMessage());
                    }
                });
            });
        });
    }

    void queryPendingPurchases() {
        if (billingClient == null || !billingClient.isReady()) return;
        QueryPurchasesParams params = QueryPurchasesParams.newBuilder()
                .setProductType(BillingClient.ProductType.INAPP)
                .build();
        billingClient.queryPurchasesAsync(params, (billingResult, purchases) -> {
            if (billingResult.getResponseCode() == BillingClient.BillingResponseCode.OK && purchases != null) {
                for (Purchase p : purchases) {
                    handlePurchase(p);
                }
            }
        });
    }

    @Override
    public void onPurchasesUpdated(@NonNull BillingResult billingResult, List<Purchase> purchases) {
        int code = billingResult.getResponseCode();
        if (code == BillingClient.BillingResponseCode.OK && purchases != null) {
            for (Purchase p : purchases) {
                handlePurchase(p);
            }
        } else if (code == BillingClient.BillingResponseCode.USER_CANCELED) {
            notifyPurchaseError(activePurchaseSku != null ? activePurchaseSku : "", "annulé");
        } else if (code == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) {
            queryPendingPurchases();
        } else {
            notifyPurchaseError(activePurchaseSku != null ? activePurchaseSku : "", billingResult.getDebugMessage());
        }
    }

    void handlePurchase(Purchase purchase) {
        if (purchase.getPurchaseState() != Purchase.PurchaseState.PURCHASED) return;
        String token = purchase.getPurchaseToken();
        if (token == null || !handledTokens.add(token)) return;

        List<String> products = purchase.getProducts();
        String sku = (products != null && !products.isEmpty()) ? products.get(0) : "";

        // Notifier le jeu. L'achat n'est consommé qu'après vérification serveur (AndroidBilling.confirm).
        // S'il ne l'est jamais, Google Play le rembourse automatiquement au bout de 3 jours.
        runOnUiThread(() -> js("window.onZakiPurchase&&window.onZakiPurchase({sku:"
                + JSONObject.quote(sku)
                + ",ok:true,purchaseToken:"
                + JSONObject.quote(token)
                + "})"));

    }

    void consumeToken(String token) {
        if (billingClient == null || !billingClient.isReady()) return;
        ConsumeParams consumeParams = ConsumeParams.newBuilder()
                .setPurchaseToken(token)
                .build();
        billingClient.consumeAsync(consumeParams, (billingResult, outToken) -> { });
    }

    void notifyPurchaseError(String sku, String message) {
        runOnUiThread(() -> js("window.onZakiPurchaseError&&window.onZakiPurchaseError({sku:"
                + JSONObject.quote(sku != null ? sku : "")
                + ",message:"
                + JSONObject.quote(message != null ? message : "erreur")
                + "})"));
    }

    ZakiAppleAuth.Callback appleAuthCallback() {
        return new ZakiAppleAuth.Callback() {
            @Override
            public void onSuccess(String idToken, String rawNonce) {
                appleAuthInFlight = false;
                appleCallbackReceived = true;
                String payload = "{provider:'apple',idToken:" + JSONObject.quote(idToken);
                if (rawNonce != null && !rawNonce.isEmpty()) {
                    payload += ",nonce:" + JSONObject.quote(rawNonce);
                }
                payload += "}";
                deliverAuthJs("window.onZakiAuth(" + payload + ")");
            }

            @Override
            public void onError(String message) {
                appleAuthInFlight = false;
                appleCallbackReceived = true;
                deliverAuthJs("window.onZakiAuthError({message:" + JSONObject.quote(message != null ? message : "erreur") + "})");
            }
        };
    }

    void deliverAuthJs(String code) {
        pendingAuthJs = code;
        flushPendingAuthJs();
    }

    void flushPendingAuthJs() {
        if (pendingAuthJs == null || web == null) return;
        final String code = pendingAuthJs;
        // game.js peut arriver après onPageFinished si le script est lent ou rechargé.
        String wrapped = "(function(){if(typeof window.onZakiAuth!=='function'||typeof window.onZakiAuthError!=='function')return false;"
                + code + ";return true;})()";
        web.evaluateJavascript(wrapped, value -> {
            if ("true".equals(value)) {
                if (code.equals(pendingAuthJs)) pendingAuthJs = null;
            } else {
                uiHandler.postDelayed(this::flushPendingAuthJs, 200);
            }
        });
    }

    void clearAppleCallbackIntent(Intent intent) {
        if (intent != null) {
            intent.setData(null);
            if (Intent.ACTION_VIEW.equals(intent.getAction())) intent.setAction(Intent.ACTION_MAIN);
        }
        Intent current = getIntent();
        if (current != null && current != intent && ZakiAppleAuth.isCallback(current)) {
            current.setData(null);
            if (Intent.ACTION_VIEW.equals(current.getAction())) current.setAction(Intent.ACTION_MAIN);
            setIntent(current);
        } else if (intent != null) {
            setIntent(intent);
        }
    }

    void handleAppleCallback(Intent intent) {
        if (!ZakiAppleAuth.isCallback(intent)) return;
        boolean handled = false;
        if (ZakiAppleAuth.isPending(this)) {
            handled = ZakiAppleAuth.handleCallback(this, intent, appleAuthCallback());
        }
        // Toujours effacer l'URI : sinon onCreate la rejoue après recreation.
        clearAppleCallbackIntent(intent);
        if (handled) {
            appleCallbackReceived = true;
            appleAuthInFlight = false;
        }
    }

    void appleSignIn() {
        if (appleAuthInFlight) return;
        appleAuthInFlight = true;
        appleCallbackReceived = false;
        try {
            ZakiAppleAuth.start(this, appleAuthCallback());
        } catch (Exception e) {
            appleAuthInFlight = false;
            Log.w(TAG, "appleSignIn", e);
            js("window.onZakiAuthError({message:'erreur'})");
        }
    }

    void googleSignIn() {
        CredentialManager cm = CredentialManager.create(this);
        GetSignInWithGoogleOption opt = new GetSignInWithGoogleOption.Builder(WEB_CLIENT_ID).build();
        GetCredentialRequest req = new GetCredentialRequest.Builder().addCredentialOption(opt).build();
        cm.getCredentialAsync(this, req, null, getMainExecutor(),
            new CredentialManagerCallback<GetCredentialResponse, GetCredentialException>() {
                @Override
                public void onResult(GetCredentialResponse r) {
                    try {
                        GoogleIdTokenCredential c = GoogleIdTokenCredential.createFrom(r.getCredential().getData());
                        js("window.onZakiAuth({provider:'google',idToken:" + JSONObject.quote(c.getIdToken()) + "})");
                    } catch (Exception e) {
                        Log.w(TAG, "googleSignIn parse", e);
                        js("window.onZakiAuthError({message:'erreur'})");
                    }
                }
                @Override
                public void onError(GetCredentialException e) {
                    Log.w(TAG, "googleSignIn " + e.getType() + " " + e.getMessage());
                    js("window.onZakiAuthError({message:" + JSONObject.quote(googleErrorMessage(e)) + "})");
                }
            });
    }

    static String googleErrorMessage(GetCredentialException e) {
        if (e instanceof GetCredentialCancellationException) return "annulé";
        String type = e.getType() != null ? e.getType() : "";
        String msg = e.getMessage() != null ? e.getMessage() : "";
        String blob = (type + " " + msg).toLowerCase();
        if (blob.contains("user_canceled") || blob.contains("user_cancelled")
                || blob.contains("cancellation") || blob.contains("canceled") || blob.contains("cancelled")) {
            return "annulé";
        }
        return "erreur";
    }

    void js(String code) {
        runOnUiThread(() -> {
            if (web != null) web.evaluateJavascript(code, null);
        });
    }
}

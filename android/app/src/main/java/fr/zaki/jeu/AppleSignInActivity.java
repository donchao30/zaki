package fr.zaki.jeu;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.graphics.Bitmap;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONObject;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;

/**
 * Connexion Apple sur Android : OAuth web (Services ID) dans une WebView.
 * Apple renvoie id_token + code en form_post vers le handler Firebase.
 * On lit le formulaire avant que la page Firebase ne le consomme, puis on
 * renvoie idToken + nonce brut au jeu (window.onZakiAuth).
 *
 * google-services.json n'est pas requis : Firebase Auth est fait côté jeu.
 */
public class AppleSignInActivity extends Activity {
    static final String TAG = "ZakiApple";
    static final String EXTRA_ID_TOKEN = "idToken";
    static final String EXTRA_NONCE = "nonce";
    static final String EXTRA_ERROR = "error";

    static final String CLIENT_ID = "fr.zaki.jeu.signin";
    static final String REDIRECT_URI = "https://zaki-14cfe.firebaseapp.com/__/auth/handler";
    static final String AUTH_URL = "https://appleid.apple.com/auth/authorize";

    static final String JS_COLLECT_FORM =
            "(function(){var out={};try{for(var i=0;i<document.forms.length;i++){var f=document.forms[i];"
                    + "for(var j=0;j<f.elements.length;j++){var el=f.elements[j];if(el&&el.name)out[el.name]=el.value||'';}}"
                    + "}catch(e){}return out;})()";

    static final String JS_HOOK_SUBMIT =
            "(function(){if(window.__zakiAppleHook)return;window.__zakiAppleHook=true;"
                    + "document.addEventListener('submit',function(ev){try{var f=ev.target,out={};"
                    + "for(var j=0;j<f.elements.length;j++){var el=f.elements[j];if(el&&el.name)out[el.name]=el.value||'';}"
                    + "ZakiAppleForm.onForm(JSON.stringify(out));}catch(e){}},true);})()";

    final Handler ui = new Handler(Looper.getMainLooper());
    WebView web;
    String rawNonce;
    String hashedNonce;
    String state;
    boolean finished = false;
    int collectAttempts = 0;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        rawNonce = randomNonce(32);
        hashedNonce = sha256(rawNonce);
        state = randomNonce(24);

        web = new WebView(this);
        setContentView(web);
        immersive();
        configureWebView(web);
        web.loadUrl(buildAuthUrl());
    }

    String buildAuthUrl() {
        return Uri.parse(AUTH_URL).buildUpon()
                .appendQueryParameter("client_id", CLIENT_ID)
                .appendQueryParameter("redirect_uri", REDIRECT_URI)
                .appendQueryParameter("response_type", "code id_token")
                .appendQueryParameter("response_mode", "form_post")
                .appendQueryParameter("scope", "name email")
                .appendQueryParameter("state", state)
                .appendQueryParameter("nonce", hashedNonce)
                .toString();
    }

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    void configureWebView(WebView wv) {
        WebSettings s = wv.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        // Google / Apple refusent souvent le UA WebView ("; wv)"). On garde un UA Chrome mobile.
        String ua = s.getUserAgentString();
        if (ua != null) {
            ua = ua.replace("; wv", "").replace(" Version/4.0", "");
            s.setUserAgentString(ua);
        }
        wv.setBackgroundColor(0xff2a1460);
        wv.addJavascriptInterface(new FormBridge(), "ZakiAppleForm");
        wv.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                return handlePossibleRedirect(v, r);
            }

            @Override
            public void onPageStarted(WebView v, String url, Bitmap favicon) {
                if (isRedirect(url)) {
                    v.stopLoading();
                    collectForm(v);
                }
            }

            @Override
            public void onPageFinished(WebView v, String url) {
                if (finished) return;
                if (isRedirect(url)) {
                    collectForm(v);
                    return;
                }
                v.evaluateJavascript(JS_HOOK_SUBMIT, null);
            }

            @Override
            public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if (r != null && r.isForMainFrame() && !isRedirect(String.valueOf(r.getUrl()))) {
                    fail("erreur");
                }
            }
        });
    }

    boolean handlePossibleRedirect(WebView v, WebResourceRequest r) {
        if (r == null || r.getUrl() == null) return false;
        if (!isRedirect(r.getUrl().toString())) return false;
        // form_post : le corps n'est pas dans l'URL. On reste sur la page Apple et on lit le formulaire.
        v.stopLoading();
        collectForm(v);
        return true;
    }

    boolean isRedirect(String url) {
        if (url == null) return false;
        Uri u = Uri.parse(url);
        Uri expected = Uri.parse(REDIRECT_URI);
        String path = u.getPath() == null ? "" : u.getPath();
        String expPath = expected.getPath() == null ? "" : expected.getPath();
        if (path.endsWith("/")) path = path.substring(0, path.length() - 1);
        if (expPath.endsWith("/")) expPath = expPath.substring(0, expPath.length() - 1);
        return expected.getScheme().equalsIgnoreCase(u.getScheme())
                && expected.getHost() != null && expected.getHost().equalsIgnoreCase(u.getHost())
                && expPath.equals(path);
    }

    void collectForm(WebView v) {
        if (finished || v == null) return;
        collectAttempts++;
        v.evaluateJavascript(JS_COLLECT_FORM, value -> ui.post(() -> onFormJson(unwrapJs(value))));
        if (collectAttempts < 4) {
            ui.postDelayed(() -> collectForm(web), 250);
        } else {
            ui.postDelayed(() -> {
                if (!finished) fail("erreur");
            }, 400);
        }
    }

    void onFormJson(String json) {
        if (finished || json == null || json.isEmpty() || "null".equals(json) || "{}".equals(json)) return;
        try {
            JSONObject o = new JSONObject(json);
            String err = o.optString("error", "");
            if (!err.isEmpty()) {
                if ("user_cancelled_authorize".equals(err) || "user_cancelled".equals(err)) fail("annulé");
                else fail("erreur");
                return;
            }
            String idToken = o.optString("id_token", "");
            String gotState = o.optString("state", "");
            if (idToken.isEmpty()) return; // formulaire pas encore prêt
            if (!state.equals(gotState)) {
                fail("erreur");
                return;
            }
            succeed(idToken);
        } catch (Exception e) {
            Log.w(TAG, "form parse", e);
        }
    }

    void succeed(String idToken) {
        if (finished) return;
        finished = true;
        Intent data = new Intent();
        data.putExtra(EXTRA_ID_TOKEN, idToken);
        data.putExtra(EXTRA_NONCE, rawNonce);
        setResult(RESULT_OK, data);
        finish();
    }

    void fail(String message) {
        if (finished) return;
        finished = true;
        Intent data = new Intent();
        data.putExtra(EXTRA_ERROR, message);
        setResult(RESULT_CANCELED, data);
        finish();
    }

    class FormBridge {
        @JavascriptInterface
        public void onForm(String json) {
            ui.post(() -> onFormJson(json));
        }
    }

    static String unwrapJs(String value) {
        if (value == null || "null".equals(value)) return null;
        try {
            // evaluateJavascript renvoie une chaîne JSON (objet déjà sérialisé, ou "null").
            if (value.length() >= 2 && value.charAt(0) == '"') {
                return new JSONObject("{\"v\":" + value + "}").getString("v");
            }
            return value;
        } catch (Exception e) {
            return value;
        }
    }

    static String randomNonce(int length) {
        final String chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvwxyz-._";
        SecureRandom rnd = new SecureRandom();
        StringBuilder sb = new StringBuilder(length);
        while (sb.length() < length) {
            int idx = rnd.nextInt(chars.length());
            sb.append(chars.charAt(idx));
        }
        return sb.toString();
    }

    static String sha256(String input) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] hash = md.digest(input.getBytes(StandardCharsets.UTF_8));
            StringBuilder sb = new StringBuilder(hash.length * 2);
            for (byte b : hash) sb.append(String.format("%02x", b));
            return sb.toString();
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    void immersive() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) immersive(); }

    @Override
    public void onBackPressed() {
        fail("annulé");
    }

    @Override
    protected void onDestroy() {
        ui.removeCallbacksAndMessages(null);
        if (web != null) {
            web.stopLoading();
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }
}

package fr.zaki.jeu;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import androidx.credentials.CredentialManager;
import androidx.credentials.CredentialManagerCallback;
import androidx.credentials.GetCredentialRequest;
import androidx.credentials.GetCredentialResponse;
import androidx.credentials.exceptions.GetCredentialException;

import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption;
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential;

import org.json.JSONObject;

/** Zaki : le jeu (site GitHub Pages) dans une fenêtre plein écran, avec la connexion Google native. */
public class MainActivity extends Activity {
    static final String URL = "https://donchao30.github.io/zaki/";
    static final String HOST = "donchao30.github.io";
    // ID client Web du projet Firebase zaki-14cfe (public, ce n'est pas un secret)
    static final String WEB_CLIENT_ID = "465976346725-n1g4m10fnvl6kik5dacgfumt1f6db56q.apps.googleusercontent.com";

    WebView web;
    long backAt = 0;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        setContentView(web);
        immersive();

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setUserAgentString(s.getUserAgentString() + " ZakiApp/2.0");
        web.setBackgroundColor(0xff2a1460);

        web.addJavascriptInterface(new AuthBridge(), "AndroidAuth");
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
        });
        if (b != null) web.restoreState(b); else web.loadUrl(URL);
    }

    void immersive() {
        getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }

    @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) immersive(); }
    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) { web.goBack(); return; }
        long now = System.currentTimeMillis();
        if (now - backAt < 2000) { super.onBackPressed(); return; }
        backAt = now;
        Toast.makeText(this, "Appuie encore pour quitter Zaki", Toast.LENGTH_SHORT).show();
    }

    /** Pont appelé par le jeu : AndroidAuth.signIn('google'). Réponse : window.onZakiAuth / onZakiAuthError. */
    class AuthBridge {
        @JavascriptInterface
        public void signIn(String provider) {
            runOnUiThread(() -> {
                if ("google".equals(provider)) googleSignIn();
                else js("window.onZakiAuthError({message:'indisponible'})");
            });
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
                        js("window.onZakiAuthError({message:'erreur'})");
                    }
                }
                @Override
                public void onError(GetCredentialException e) {
                    js("window.onZakiAuthError({message:'annulé'})");
                }
            });
    }

    void js(String code) { web.evaluateJavascript(code, null); }
}

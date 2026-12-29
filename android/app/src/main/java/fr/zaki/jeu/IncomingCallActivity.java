package fr.zaki.jeu;

import android.app.Activity;
import android.app.KeyguardManager;
import android.content.Context;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Build;
import android.os.Bundle;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;

/** Écran d'appel entrant plein écran façon WhatsApp, affiché même sur écran verrouillé. */
public class IncomingCallActivity extends Activity {
    private CallPayload payload;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        enableLockScreenDisplay();
        ZakiCallManager.setIncomingActivity(this);

        payload = CallPayload.fromIntent(getIntent());
        if (payload == null) {
            payload = ZakiCallManager.getActivePayload();
        }
        if (payload == null || !payload.isValid()) {
            finish();
            return;
        }

        buildUi();
    }

    @SuppressWarnings("deprecation")
    private void enableLockScreenDisplay() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
            setShowWhenLocked(true);
            setTurnScreenOn(true);
        } else {
            getWindow().addFlags(
                    WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED
                            | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON
            );
        }
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    }

    private void buildUi() {
        int dp = (int) TypedValue.applyDimension(
                TypedValue.COMPLEX_UNIT_DIP, 1, getResources().getDisplayMetrics()
        );

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setGravity(Gravity.CENTER);
        root.setBackgroundColor(0xFF2A1460);
        root.setPadding(24 * dp, 36 * dp, 24 * dp, 36 * dp);

        TextView badge = new TextView(this);
        badge.setText("ZAKI PARTY");
        badge.setTextColor(0xFFFFD54F);
        badge.setTextSize(TypedValue.COMPLEX_UNIT_SP, 15);
        badge.setTypeface(Typeface.DEFAULT_BOLD);
        badge.setGravity(Gravity.CENTER);
        root.addView(badge);

        TextView caller = new TextView(this);
        caller.setText(payload.callerName);
        caller.setTextColor(Color.WHITE);
        caller.setTextSize(TypedValue.COMPLEX_UNIT_SP, 30);
        caller.setTypeface(Typeface.DEFAULT_BOLD);
        caller.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams callerLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.WRAP_CONTENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
        );
        callerLp.topMargin = 14 * dp;
        root.addView(caller, callerLp);

        TextView sub = new TextView(this);
        sub.setText("Appel vocal entrant…");
        sub.setTextColor(0xFFD1C4E9);
        sub.setTextSize(TypedValue.COMPLEX_UNIT_SP, 16);
        sub.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams subLp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.WRAP_CONTENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
        );
        subLp.topMargin = 8 * dp;
        subLp.bottomMargin = 36 * dp;
        root.addView(sub, subLp);

        LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL);
        row.setGravity(Gravity.CENTER);

        Button declineBtn = makeRoundButton("Refuser", 0xFFE53935, dp);
        declineBtn.setOnClickListener(v -> {
            ZakiCallManager.declineCall(this, payload.callId);
            finish();
        });

        Button acceptBtn = makeRoundButton("Décrocher", 0xFF2E7D32, dp);
        acceptBtn.setOnClickListener(v -> {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                KeyguardManager km = (KeyguardManager) getSystemService(Context.KEYGUARD_SERVICE);
                if (km != null && km.isKeyguardLocked()) {
                    try { km.requestDismissKeyguard(this, null); } catch (Exception ignored) { }
                }
            }
            ZakiCallManager.acceptCall(this, payload);
            finish();
        });

        LinearLayout.LayoutParams btnLp1 = new LinearLayout.LayoutParams(145 * dp, 56 * dp);
        btnLp1.rightMargin = 20 * dp;
        LinearLayout.LayoutParams btnLp2 = new LinearLayout.LayoutParams(145 * dp, 56 * dp);
        row.addView(declineBtn, btnLp1);
        row.addView(acceptBtn, btnLp2);
        root.addView(row);

        setContentView(root);
    }

    private Button makeRoundButton(String text, int bgColor, int dp) {
        Button b = new Button(this);
        b.setText(text);
        b.setTextColor(Color.WHITE);
        b.setAllCaps(false);
        b.setTextSize(TypedValue.COMPLEX_UNIT_SP, 17);
        b.setTypeface(Typeface.DEFAULT_BOLD);
        GradientDrawable bg = new GradientDrawable();
        bg.setColor(bgColor);
        bg.setCornerRadius(28 * dp);
        b.setBackground(bg);
        return b;
    }

    @Override
    protected void onDestroy() {
        ZakiCallManager.setIncomingActivity(null);
        super.onDestroy();
    }
}

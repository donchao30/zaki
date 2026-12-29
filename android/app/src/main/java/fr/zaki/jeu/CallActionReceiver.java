package fr.zaki.jeu;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Reçoit les actions Décrocher / Refuser de la notification d'appel entrant. */
public class CallActionReceiver extends BroadcastReceiver {
    public static final String ACTION_ACCEPT_CALL = "fr.zaki.jeu.ACTION_ACCEPT_CALL";
    public static final String ACTION_DECLINE_CALL = "fr.zaki.jeu.ACTION_DECLINE_CALL";

    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null || intent.getAction() == null) return;
        CallPayload payload = CallPayload.fromIntent(intent);
        String action = intent.getAction();
        if (ACTION_ACCEPT_CALL.equals(action)) {
            ZakiCallManager.acceptCall(context, payload);
        } else if (ACTION_DECLINE_CALL.equals(action)) {
            String cid = payload != null ? payload.callId : intent.getStringExtra(CallPayload.EXTRA_CALL_ID);
            ZakiCallManager.declineCall(context, cid);
        }
    }
}

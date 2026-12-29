package fr.zaki.jeu;

import android.util.Log;

import androidx.annotation.NonNull;

import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;

import java.util.Map;

/**
 * Reçoit les messages FCM haute priorité (data-only) pour réveiller l'appareil
 * sur un appel vocal Zaki Party même application fermée ou écran verrouillé.
 */
public class ZakiFirebaseMessagingService extends FirebaseMessagingService {
    private static final String TAG = "ZakiFCM";

    @Override
    public void onNewToken(@NonNull String token) {
        super.onNewToken(token);
        Log.d(TAG, "Nouveau jeton FCM reçu");
        ZakiCallManager.savePushToken(getApplicationContext(), token);
    }

    @Override
    public void onMessageReceived(@NonNull RemoteMessage remoteMessage) {
        super.onMessageReceived(remoteMessage);
        Map<String, String> data = remoteMessage.getData();
        if (data == null || data.isEmpty()) return;

        String type = data.get("type");
        String callId = data.get("callId");
        String roomCode = data.get("roomCode");
        String callerName = data.get("callerName");
        String callerSkin = data.get("callerSkin");

        if ("call_cancel".equals(type) || "call_decline".equals(type)) {
            ZakiCallManager.cancelIncomingCall(getApplicationContext(), callId);
            return;
        }

        if (roomCode != null && !roomCode.trim().isEmpty()) {
            CallPayload payload = new CallPayload(callId, roomCode, callerName, callerSkin, false);
            ZakiCallManager.handleIncomingCallPush(getApplicationContext(), payload);
        }
    }
}

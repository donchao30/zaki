package fr.zaki.jeu;

import android.os.Build;
import android.os.Bundle;
import android.telecom.CallAudioState;
import android.telecom.Connection;
import android.telecom.ConnectionRequest;
import android.telecom.ConnectionService;
import android.telecom.DisconnectCause;
import android.telecom.PhoneAccountHandle;
import android.telecom.TelecomManager;

/** Service Telecom self-managed pour les appels vocaux entrants Zaki Party. */
public class ZakiConnectionService extends ConnectionService {

    @Override
    public Connection onCreateIncomingConnection(
            PhoneAccountHandle connectionManagerPhoneAccount,
            ConnectionRequest request
    ) {
        Bundle extras = request != null ? request.getExtras() : null;
        Bundle callExtras = extras != null ? extras.getBundle(TelecomManager.EXTRA_INCOMING_CALL_EXTRAS) : null;
        CallPayload payload = CallPayload.fromBundle(callExtras);
        if (payload == null) {
            payload = ZakiCallManager.getActivePayload();
        }
        ZakiConnection conn = new ZakiConnection(this, payload);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            conn.setConnectionProperties(Connection.PROPERTY_SELF_MANAGED);
        }
        conn.setAudioModeIsVoip(true);
        conn.setConnectionCapabilities(Connection.CAPABILITY_MUTE | Connection.CAPABILITY_HOLD);
        if (payload != null) {
            conn.setCallerDisplayName(payload.callerName, TelecomManager.PRESENTATION_ALLOWED);
        }
        conn.setRinging();
        ZakiCallManager.setActiveConnection(conn);
        return conn;
    }

    @Override
    public void onCreateIncomingConnectionFailed(
            PhoneAccountHandle connectionManagerPhoneAccount,
            ConnectionRequest request
    ) {
        super.onCreateIncomingConnectionFailed(connectionManagerPhoneAccount, request);
        // La notification plein écran reste active en secours.
    }

    public static final class ZakiConnection extends Connection {
        private final ZakiConnectionService service;
        private final CallPayload payload;

        ZakiConnection(ZakiConnectionService service, CallPayload payload) {
            this.service = service;
            this.payload = payload;
        }

        @Override
        public void onShowIncomingCallUi() {
            if (payload != null) {
                ZakiCallManager.showIncomingCallNotification(service, payload);
            }
        }

        @Override
        public void onAnswer() {
            ZakiCallManager.acceptCall(service, payload);
        }

        @Override
        public void onReject() {
            ZakiCallManager.declineCall(service, payload != null ? payload.callId : "");
        }

        @Override
        public void onDisconnect() {
            ZakiCallManager.stopRingtone();
            ZakiCallManager.dismissIncomingCallNotification(service);
            setDisconnected(new DisconnectCause(DisconnectCause.LOCAL));
            destroy();
            ZakiCallManager.setActiveConnection(null);
            ZakiCallManager.resetAudioMode(service);
        }

        @Override
        public void onAbort() {
            ZakiCallManager.stopRingtone();
            ZakiCallManager.dismissIncomingCallNotification(service);
            setDisconnected(new DisconnectCause(DisconnectCause.CANCELED));
            destroy();
            ZakiCallManager.setActiveConnection(null);
        }

        @Override
        public void onCallAudioStateChanged(CallAudioState state) {
            if (state != null) {
                boolean isSpeaker = (state.getRoute() == CallAudioState.ROUTE_SPEAKER);
                ZakiCallManager.notifySpeakerphoneState(isSpeaker);
            }
        }
    }
}

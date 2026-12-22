# Axypay GoPay Connector (Android)

This is a small Android Notification Listener app for a dedicated phone. It does **not** log in to GoPay, scrape sessions, or collect GoPay PINs/OTPs/passwords.

## Build

1. Open the `android/` directory in Android Studio (JDK 17, Android SDK 35).
2. Allow Gradle sync, then build and install the app on the dedicated Android phone.
3. Sign in to GoPay Merchant only in the official GoPay app and enable its payment notifications.
4. In Axypay Connector, enter:
   - API endpoint: `https://axypayid.vercel.app/api/connectors/gopay/notifications`
   - The same secret configured as `GOPAY_CONNECTOR_TOKEN` in Vercel.
   - The exact package ID of the GoPay Merchant app installed on this phone.
5. Save the settings, then tap **Aktifkan akses notifikasi** and enable Axypay Connector in Android Notification Access.
6. Keep the phone online and exempt the connector from battery optimization if the phone manufacturer restricts background services.

## Server configuration

Set these variables in Vercel:

- `GOPAY_CONNECTOR_TOKEN`: long random secret shared only with the dedicated phone.
- `GOPAY_ANDROID_PACKAGE_IDS`: exact allowed package ID (or comma-separated IDs).
- `DATABASE_URL`: PostgreSQL connection for notification persistence.
- `AXYPAY_WHATSAPP_WEBHOOK_URL`: optional HTTPS endpoint for your WhatsApp bot bridge.
- `AXYPAY_WHATSAPP_WEBHOOK_SECRET`: optional HMAC-SHA256 signing secret.

Run `npm run db:generate` and `npm run db:push` after setting up PostgreSQL, then redeploy Vercel.

## Event contract

The Android app sends only:

```json
{
  "eventId": "sha256-hex-digest",
  "amount": 50000,
  "currency": "IDR",
  "sourcePackage": "exact.android.package",
  "detectedAt": "2026-12-22T10:00:00.000Z"
}
```

Raw notification text is not sent or stored. The server deduplicates by `eventId`. If WhatsApp is configured, Axypay POSTs a `gopay.payment_notification` event to the configured HTTPS bridge. When a webhook secret exists, verify `x-axypay-signature` as HMAC-SHA256 over the exact raw request body.

## Important limitations

- Find the exact GoPay Merchant package ID from the installed app; do not guess it.
- Notification matching is best-effort and may need tuning against the real notification wording.
- Android delivery depends on the phone, app notification settings, network and battery policy.
- A notification is not authoritative proof of settlement. It is marked `NOT_VERIFIED_BY_PROVIDER`; do not credit balances or release goods based only on it.
- This starter has no APK binary committed. Build the APK from Android Studio after configuring the server.

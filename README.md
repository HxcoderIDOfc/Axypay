# AxyPay

**AxyPay** is an API-first payment platform starter by **Axynera**.

> Status: early development. Payment-provider integrations are not active until official merchant credentials and provider documentation are configured.

## Stack

- Next.js App Router + TypeScript
- Vercel deployment target
- Prisma + PostgreSQL (database connection configured through `DATABASE_URL`)
- Route handlers for API endpoints

## Quick start

Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env
npm run db:generate
npm run db:push
npm run dev
```

Open http://localhost:3000.

## API

- `GET /api/health` — basic service health check.
- `POST /api/connectors/gopay/notifications` — accepts notifications from the dedicated Android connector. Requires `Authorization: Bearer <GOPAY_CONNECTOR_TOKEN>`.

## GoPay Android notification connector

The connector is an Android Notification Listener, not a GoPay login integration. Sign in to GoPay Merchant only in the official GoPay app and grant notification access to the Axypay connector yourself. Axypay does not request or store GoPay passwords, PINs, or OTPs.

1. Configure `GOPAY_CONNECTOR_TOKEN` with a long random secret in Vercel.
2. Configure `GOPAY_ANDROID_PACKAGE_IDS` with the exact package ID of the GoPay Merchant app installed on your dedicated phone. Do not guess this value; inspect the installed app on that phone.
3. Optionally configure `AXYPAY_WHATSAPP_WEBHOOK_URL` with your own HTTPS WhatsApp bot bridge and `AXYPAY_WHATSAPP_WEBHOOK_SECRET`.
4. Open the `android/` folder in Android Studio, build and install the app, save the endpoint/token/package ID, then enable Notification Access.
5. Test with a low-value payment and confirm the event reaches the Axypay database.

The WhatsApp bridge receives JSON event `gopay.payment_notification`; if a secret is configured, the request includes `x-axypay-signature: sha256=<hex HMAC-SHA256>`. The payload explicitly labels the event `NOT_VERIFIED_BY_PROVIDER`.

**Important:** Android notifications are best-effort signals, not authoritative payment settlement. Do not credit customer balances or release goods based only on a notification. The dedicated phone must be online, GoPay notifications enabled, and Android background restrictions configured appropriately. The connector stores amount, timestamp, package ID and a deduplication ID; it does not store raw notification text.

## Environment variables

See [`.env.example`](.env.example). Never commit real API keys, database passwords, connector tokens, or provider secrets.

## Deploy to Vercel

1. Import this public repository into Vercel.
2. Set the required environment variables in Project Settings.
3. Deploy.

The current starter is serverless-friendly. Long-running workers, persistent sockets, and 24/7 background processes should run on a separate worker host rather than a Vercel Function.

## Payment integrations

Provider adapters will be added only against official documentation. Do not use this starter to collect or store card data. Keep provider secrets server-side and verify webhook signatures before trusting payment events.

## License

Licensed under **GNU AGPL-3.0-only**. See [LICENSE](LICENSE).

## Maintainer

Axynera — Axypay project.

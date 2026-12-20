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
npm run dev
```

Open http://localhost:3000.

## API

- `GET /api/health` — basic service health check.

## Environment variables

See [`.env.example`](.env.example). Never commit real API keys, database passwords, or provider secrets.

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

Axynera — AxyPay project.

# Vercel Deployment Guide (Monorepo)

Use separate Vercel projects for each app.

## Projects

1. `clickprocessing-web` -> root directory `apps/web`
2. `clickprocessing-checkout` -> root directory `apps/checkout`
3. optional `clickprocessing-admin` -> root directory `apps/admin`

## Shared Project Settings

- Framework preset: Next.js
- Install command:

```bash
corepack pnpm install --frozen-lockfile
```

- Build command:

For web:

```bash
corepack pnpm --filter @apps/web build
```

For checkout:

```bash
corepack pnpm --filter @apps/checkout build
```

For admin:

```bash
corepack pnpm --filter @apps/admin build
```

## Environment Variables

For `clickprocessing-web`:

- `NODE_ENV=production`
- `DATABASE_URL` (Neon/Supabase/Postgres provider)
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_CONNECT_CLIENT_ID`
- `JWT_SECRET`
- `WEB_APP_URL`
- `CHECKOUT_APP_URL`
- optional `WEBHOOK_ALERT_WEBHOOK_URL`

For `clickprocessing-checkout`:

- `NODE_ENV=production`
- `CHECKOUT_APP_URL`

## Database Migration

After provisioning DB, run migrations with production `DATABASE_URL`:

```bash
corepack pnpm db:migrate
```

## Stripe Webhook Setup

Create webhook endpoint:

`https://<web-vercel-domain>/api/webhooks/stripe`

Use the generated signing secret as `STRIPE_WEBHOOK_SECRET`.

## Post-Deploy Validation

```bash
WEB_BASE_URL=https://<web-vercel-domain> \
CHECKOUT_BASE_URL=https://<checkout-vercel-domain> \
corepack pnpm smoke:deploy
```

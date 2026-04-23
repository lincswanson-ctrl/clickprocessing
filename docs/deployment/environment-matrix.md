# Environment Matrix

Use this as the source of truth for environment variables.

## `apps/web` required

- `NODE_ENV`
- `DATABASE_URL`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `STRIPE_CONNECT_CLIENT_ID`
- `JWT_SECRET`
- `WEB_APP_URL`
- `CHECKOUT_APP_URL`

## `apps/web` optional but recommended

- `WEBHOOK_ALERT_WEBHOOK_URL` (Slack/Discord/incident webhook target)

## `apps/checkout` required

- `NODE_ENV`
- `CHECKOUT_APP_URL` (used for absolute URL references when needed)

## Local development

`apps/web/.env.local` should include at least:

```
DATABASE_URL=postgresql://...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_CONNECT_CLIENT_ID=ca_...
JWT_SECRET=replace_me
WEB_APP_URL=http://localhost:3000
CHECKOUT_APP_URL=http://localhost:3001
```

## Production

Minimum production env for `apps/web`:

```
NODE_ENV=production
DATABASE_URL=postgresql://...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_CONNECT_CLIENT_ID=ca_...
JWT_SECRET=<long-random-secret>
WEB_APP_URL=https://<your-web-domain>
CHECKOUT_APP_URL=https://<your-checkout-domain>
```

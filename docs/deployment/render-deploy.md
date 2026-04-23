# Render Deployment Guide

This repo includes a Render Blueprint at [render.yaml](../../render.yaml).

## What It Deploys

- `clickprocessing-web` (merchant dashboard + API routes)
- `clickprocessing-checkout` (hosted checkout app)
- `clickprocessing-db` (Postgres)

## Deploy Steps

1. In Render, choose **New +** -> **Blueprint**.
2. Point to this GitHub repo.
3. Render reads `render.yaml` and proposes services.
4. Fill secret environment values:
   - `STRIPE_SECRET_KEY`
   - `STRIPE_WEBHOOK_SECRET`
   - `STRIPE_CONNECT_CLIENT_ID`
   - optional `WEBHOOK_ALERT_WEBHOOK_URL`
5. Deploy.

## After First Deploy

1. Run migrations against the Render database:

```bash
corepack pnpm db:migrate
```

2. Update `WEB_APP_URL` and `CHECKOUT_APP_URL` env vars to actual deployed domains if they differ.

3. Configure Stripe webhook endpoint to:

`https://<web-domain>/api/webhooks/stripe`

4. Re-check health:

`https://<web-domain>/api/health`

## Smoke Test The Deployment

Set env vars and run:

```bash
WEB_BASE_URL=https://<web-domain> \
CHECKOUT_BASE_URL=https://<checkout-domain> \
corepack pnpm smoke:deploy
```

Windows PowerShell:

```powershell
$env:WEB_BASE_URL = "https://<web-domain>"
$env:CHECKOUT_BASE_URL = "https://<checkout-domain>"
corepack pnpm smoke:deploy
```

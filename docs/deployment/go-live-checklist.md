# Go-Live Checklist

Use this before onboarding real production merchants.

## Infrastructure

- [ ] Public HTTPS URL for `apps/web`
- [ ] Public HTTPS URL for `apps/checkout`
- [ ] Production Postgres provisioned
- [ ] `DATABASE_URL` configured for `apps/web`
- [ ] DB migrations applied successfully

## Stripe

- [ ] Live Stripe secret key configured
- [ ] Live Stripe webhook secret configured
- [ ] Stripe webhook endpoint points to `/api/webhooks/stripe`
- [ ] Test and live key separation verified

## Reliability

- [ ] `/api/health` returns `ok: true` in production
- [ ] Alert webhook configured (`WEBHOOK_ALERT_WEBHOOK_URL`)
- [ ] Failed webhook alerts received in destination channel
- [ ] Logs show request IDs for webhook/connect routes

## Legal and Trust

- [ ] Privacy policy draft replaced with finalized policy
- [ ] Terms draft replaced with finalized terms
- [ ] Support and legal contact emails finalized

## Verification

- [ ] `corepack pnpm smoke:deploy` passes on production URLs
- [ ] Manual payment-connect flow tested
- [ ] Manual webhook replay tested
- [ ] First pilot merchant onboarding runbook complete

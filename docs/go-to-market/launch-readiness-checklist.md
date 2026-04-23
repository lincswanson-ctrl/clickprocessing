# Launch Readiness Checklist

This is the practical "am I actually ready to sell this?" checklist.

## A. Ready To Prospect (Yes/No)

- [ ] Local demo runs reliably (`corepack pnpm smoke:local`)
- [ ] Demo script prepared (10-minute walk-through)
- [ ] Pilot offer and pricing are fixed
- [ ] Outreach messaging and follow-up templates are ready
- [ ] Support email and response SLA are defined

If all checked, you are ready to start outreach and run beta pilots.

## B. Required Before Taking Real Production Payments

- [ ] Public deployment with HTTPS (not localhost)
- [ ] Real Stripe keys configured by environment
- [ ] Secure auth and account isolation enabled
- [ ] Webhook idempotency persistence in database
- [ ] Event + transaction persistence enabled (not demo-only)
- [ ] Basic alerting and logs for webhook failures
- [ ] Privacy policy and terms published
- [ ] Clear data retention/deletion process documented

## C. Strongly Recommended Before Scaling Past Early Pilots

- [ ] Role-based access controls
- [ ] Audit trail for sensitive actions
- [ ] On-call incident response process
- [ ] Daily backup and restore test
- [ ] Contract template for pilots
- [ ] Case study template with ROI proof

## D. Current Repo Status (Today)

Working now:

- local web/checkout/admin apps
- dashboard analytics and recommendation scaffolding
- Stripe webhook signature guard and normalization logic
- webhook/connect persistence wiring to database (when `DATABASE_URL` is configured)
- health endpoint (`/api/health`) with database check
- draft privacy and terms pages
- processor abstraction package structure

Still needed for production pilot hardening:

- database persistence for merchant connect + webhook flow
- job queue for retries/recovery automation
- public hosted environment for customer access
- legal/compliance pages for customer trust

## E. Red Lines (Do Not Skip)

- do not ingest raw PAN/CVV into your app services
- do not promise production SLA while still in local/demo mode
- do not run pilots without written scope and success metrics

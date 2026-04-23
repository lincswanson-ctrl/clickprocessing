# Runbook: Webhook Ingestion

## Scope

Handle failures or anomalies in processor webhook ingestion, verification, and normalization.

## Primary Endpoint

- `POST /api/webhooks/stripe` in `apps/web`

## Checks

1. Confirm `STRIPE_WEBHOOK_SECRET` is present in environment.
2. Verify the `stripe-signature` header arrives from Stripe.
3. Validate that webhook payload is passed as raw text prior to signature check.
4. Confirm normalized events produce expected lifecycle type.
5. Check for duplicate event processing (idempotency key/event_id guard).

## Known Failure Modes

- Signature mismatch due to wrong secret or payload mutation
- Missing merchant reference in metadata
- Unknown failure code that bypasses retry categorization
- Event replay without idempotency protection

## Immediate Mitigations

- Pause failing campaign automations that depend on webhook state.
- Fallback to dashboard warning state for merchants.
- Replay dead-lettered events after fix.

## Follow-Up

- Add regression tests for the failing event type.
- Update decline code mapping and event taxonomy if needed.
- Record incident in ops changelog with root cause and prevention actions.

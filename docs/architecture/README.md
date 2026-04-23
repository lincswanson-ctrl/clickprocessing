# Architecture Overview (Stage 0)

This repository is intentionally structured to support the sequence:

1. Tool on top of existing processors (Stripe first)
2. Payment operations platform
3. Processor abstraction + routing
4. Higher-trust mid-market platform

## Current Service Boundaries

- `apps/web`: merchant dashboard + onboarding + webhook ingestion routes
- `apps/checkout`: hosted checkout experience (no raw PAN handling)
- `apps/admin`: internal operations console
- `packages/processor-stripe`: processor adapter implementation
- `packages/processor-shared`: adapter contracts for future processors
- `packages/payments-core`: payment lifecycle state machine + decline taxonomy
- `packages/recommendations`: merchant recommendation logic
- `packages/analytics`: approval/failure/recovery metrics
- `packages/db`: Prisma schema and DB client

## Event-Driven Contracts (MVP)

- `merchant_connected`
- `payment_created`
- `payment_succeeded`
- `payment_failed`
- `payment_retried`
- `payment_recovered`
- `payout_posted`
- `customer_updated_payment_method`
- `recommendation_generated`

These events are the core seam for later workflow automation and analytics.

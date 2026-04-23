# Data Model And Event Timeline

## Data Model Principles

- financial actions must be reproducible from immutable records
- business workflows should react to events, not direct table coupling
- sensitive payment data stays outside most services (token references only)

## Core Entities

- `Merchant`: legal and operating profile
- `MerchantAccount`: processing, pricing, reserves, payout preferences
- `Customer`: merchant-local profile + optional network identity token link
- `PaymentMethodToken`: vaulted payment method reference
- `CheckoutSession`: pre-payment UX and configuration context
- `PaymentIntent`: canonical payment lifecycle object
- `Authorization`: issuer decision result and metadata
- `Capture`: captured funds record
- `Refund`: refund record and reason
- `Dispute`: dispute lifecycle and evidence bundle
- `RoutingDecision`: route chosen, alternatives, rationale
- `FraudDecision`: score, rule hits, action recommendation
- `RetryAttempt`: retry reason, timing, route, and outcome
- `SettlementBatch`: network/acquirer settlement grouping
- `Payout`: merchant disbursement instruction
- `LedgerEntry`: immutable debit/credit posting

## Payment State Model

Suggested states for `PaymentIntent`:

- `requires_payment_method`
- `requires_confirmation`
- `processing`
- `requires_action` (for 3DS or additional auth)
- `requires_review`
- `authorized`
- `captured`
- `partially_refunded`
- `refunded`
- `failed`
- `canceled`

## Event Timeline (Canonical)

- `payment_created`
- `risk_evaluated`
- `route_selected`
- `auth_requested`
- `auth_approved`
- `auth_declined`
- `capture_completed`
- `refund_completed`
- `settlement_posted`
- `payout_scheduled`
- `payout_sent`
- `dispute_opened`
- `dispute_updated`
- `retry_scheduled`
- `retry_attempted`
- `retry_succeeded`

## Event Envelope Standard

Required fields:

- `event_id` (globally unique)
- `event_type`
- `occurred_at` (UTC)
- `producer_service`
- `merchant_id`
- `resource_type`
- `resource_id`
- `schema_version`
- `payload`

## Idempotency Strategy

- all write APIs accept `Idempotency-Key` header
- key scope = `merchant_id + endpoint + key`
- store request hash and terminal response
- replay identical responses for duplicates
- reject mismatched payload with same key

## Ledger Posting Pattern

Each financial operation writes balanced entries.

Examples:

- capture:
  - debit `processor_clearing_receivable`
  - credit `merchant_payable_gross`
- fee assessment:
  - debit `merchant_payable_gross`
  - credit `platform_fee_revenue`
- payout:
  - debit `merchant_payable_net`
  - credit `cash_disbursed`

## Decline Taxonomy For Recovery

Normalize external processor responses into:

- hard decline (do not retry)
- soft decline (retry candidate)
- authentication required
- issuer unavailable / timeout
- velocity or risk block
- invalid account details

This normalized taxonomy powers retry policy and merchant analytics.

# System Architecture

## Layered Architecture

### Layer 1: Merchant Experience

- hosted checkout and payment links
- embeddable web components
- merchant dashboard
- invoice and recurring billing workflows

### Layer 2: Payment Intelligence

- fraud scoring service (rules + model score + merchant overrides)
- routing service (approval/cost/latency optimization)
- retry/recovery service (decline categorization + timing policies)
- policy engine (merchant risk posture and automation)

### Layer 3: Processing Core

- payment orchestration service
- authorization and capture services
- refund/void service
- tokenization reference service
- immutable ledger service
- settlement and payout services

### Layer 4: Security And Compliance

- vault/tokenization isolation domain
- KYC/KYB and sanctions screening
- RBAC, audit logging, and secrets management
- dispute and compliance evidence trails

## High-Level Request Flow

1. Merchant creates checkout session or payment intent.
2. Risk pre-check assigns friction strategy (no step-up, 3DS, manual review).
3. Routing service selects processor path based on policy and real-time signals.
4. Authorization result returns with normalized decline reason taxonomy.
5. Capture posts ledger entries and emits settlement events.
6. Settlement and payout services calculate net funds and schedule disbursement.
7. Dashboard analytics pipeline materializes decision-oriented insights.

## Core Services

- `api-gateway`: authN/authZ, idempotency, rate limits, request validation
- `merchant-service`: merchant profiles, configs, payout preferences
- `customer-service`: customer identities and network token references
- `checkout-service`: checkout sessions, UX configuration, wallet ordering
- `payments-orchestrator`: payment state machine and service coordination
- `fraud-service`: scoring, rule evaluation, reason codes, explainability
- `routing-service`: route selection, failover, retry path decisions
- `ledger-service`: immutable double-entry ledger
- `settlement-service`: clearing reconciliation and payable calculations
- `payout-service`: payout scheduling and status tracking
- `recovery-service`: smart retries and customer reactivation workflows
- `reporting-pipeline`: event ingestion to analytics warehouse

## Storage And Data Plan

- OLTP database for merchants, intents, transactions, configurations
- append-only ledger store for financial truth
- event stream for workflow and analytics (`payment_*`, `payout_*`, `risk_*`)
- cache for hot reads (merchant config, route profiles, risk thresholds)
- warehouse for decision dashboards and cohort analytics

## Reliability Model

Targets:

- API availability: 99.95%
- auth routing decision p95 latency: under 250 ms internal overhead
- payout schedule jobs success rate: above 99.9%

Patterns:

- idempotent write APIs
- outbox/event relay for reliable event publishing
- circuit breakers around external processor connectors
- active-active stateless services by region
- region failover runbooks for degraded mode

## Deployment Topology

- Kubernetes-based microservices
- managed relational database with HA and PITR
- Kafka-compatible event bus
- object storage for evidence artifacts and exports
- centralized logs/metrics/traces with SLO alerting

## Architecture Decision Notes

- Start processor-agnostic with adapter interface but launch with one/acquirer partner.
- Keep vault domain segmented early to reduce PCI scope.
- Build event schema governance from day one to avoid analytics drift.

# MVP Roadmap And Backlog

## Roadmap Summary

## Phase 0: Foundation (Weeks 0-4)

Goals:

- establish secure platform foundation
- launch merchant onboarding alpha
- stand up payment intent core and hosted checkout

Deliverables:

- merchant auth + API key management
- merchant onboarding (basic KYC/KYB integration)
- checkout session + hosted pay page v1
- payment intent + auth/capture/refund lifecycle
- idempotency and webhook delivery v1
- ledger posting for capture/refund/fees

## Phase 1: MVP Launch (Weeks 5-10)

Goals:

- launch to first design partners
- provide clear operational visibility
- keep PCI scope controlled

Deliverables:

- merchant dashboard: overview, payments, payouts
- invoice links + saved payment methods
- basic fraud rules and allow/block lists
- daily payout scheduling + same-day option (eligible accounts)
- decline reason normalization and reporting
- support and incident runbooks

## Phase 2: Differentiation Layer (Weeks 11-18)

Goals:

- deliver measurable conversion and approval improvement

Deliverables:

- smart checkout autofill and dynamic field suppression
- retry/recovery engine for soft declines and recurring payments
- merchant-specific risk tuning profiles
- payout forecast timeline
- first routing policy mode (balanced)

## Phase 3: Mid-Market Expansion (Weeks 19-30)

Goals:

- support higher-volume merchants and stronger controls

Deliverables:

- multi-processor adapters and failover
- routing analytics by BIN/issuer segments
- advanced fraud policy builder
- chargeback workflow and evidence tooling
- team roles/permissions and approvals

## Prioritized Backlog (Top Items)

### P0: Must Ship For MVP

- payment API with idempotent writes
- hosted checkout with wallet support
- tokenized payment methods
- merchant onboarding + KYC/KYB
- ledger and settlement posting
- payout scheduling and payout status visibility
- baseline fraud rules + manual review queue
- webhook framework and retry delivery
- dashboard core metrics (volume, approval, declines, payouts)

### P1: Launch Differentiators

- smart retry engine (issuer-aware timing)
- decline recovery workflows (customer prompts when required)
- checkout autofill for recognized returning users
- payout forecasting and anomaly alerts
- merchant-specific fraud profiles and explainability

### P2: Growth And Enterprise Readiness

- multi-processor orchestration
- policy simulation mode before routing activation
- regional payment method expansion
- marketplace split settlements
- enterprise audit and BI export tooling

## Build-Versus-Partner Decisions

Build now:

- checkout UX and merchant dashboard
- payment orchestration and lifecycle
- risk/routing policy abstraction
- ledger, payout UX, and analytics insights

Partner initially:

- acquiring/processor backend
- KYC/KYB provider
- sanctions screening provider
- card updater services

## Exit Criteria By Phase

Phase 1 exit:

- at least 10 active merchants
- payment success path stable under production load
- payout failures under 0.5%
- dashboard data freshness under 15 minutes

Phase 2 exit:

- measurable approval lift against phase 1 baseline
- measurable recovered revenue from retry engine
- reduced checkout abandonment for returning users

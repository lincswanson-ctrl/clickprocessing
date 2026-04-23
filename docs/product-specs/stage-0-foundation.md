# Stage 0 Product Spec

## Goal

Ship a serious foundation where a merchant can:

1. sign up
2. connect processor account
3. send hosted payment links
4. see normalized payment events and recovery insights

## In Scope

- monorepo with modular packages
- merchant dashboard shell
- hosted checkout shell
- admin/ops shell
- Stripe webhook verification + normalization
- event-driven payment lifecycle contracts
- baseline recommendation engine

## Out Of Scope

- raw PAN handling
- custom vault
- direct card network connectivity
- multi-processor routing in production flows

## Acceptance Criteria

- event model includes all core payment and recovery events
- onboarding endpoint can create processor connection record payload
- webhook endpoint returns normalized event and decline category
- dashboard displays approval/failure/recovery and recommendation cards
- baseline tests pass for lifecycle and recommendations logic

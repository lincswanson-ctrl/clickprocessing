# Codex Sprint Brief Template

Use this template for each sprint task.

## Context

You are the lead engineer for a payment operations SaaS.

Product:

A platform for merchants that improves payment conversion, recovers failed payments, and provides cash-flow visibility on top of existing payment processors.

Current architecture:

- Next.js app router frontend
- TypeScript backend/services
- PostgreSQL + Prisma
- Redis job queue
- Stripe as initial processor
- event-driven payment lifecycle
- hosted checkout + merchant dashboard

Engineering rules:

- Do not handle raw card data directly.
- Keep PCI scope minimal.
- Prefer small, modular services and packages.
- Write tests for business-critical logic.
- Add observability hooks for new flows.
- Preserve idempotency for webhook/event handling.
- Do not introduce breaking schema changes without migration notes.
- Return assumptions clearly.

## Task

[INSERT FEATURE SPEC]

## Deliverables

1. implementation
2. DB changes
3. tests
4. environment variable updates
5. docs for setup and usage
6. follow-up issues or technical debt found

# ClickProcessing

Payment Recovery + Checkout Intelligence for small and mid-size merchants.

## Company Path

Build sequence:

1. Tool on top of existing processors (Stripe first)
2. Payment operations platform
3. Processor orchestration/routing layer
4. Higher-trust mid-market infrastructure platform

This repository currently implements **Stage 0 foundation** for that path.

## Core Product Promise

- increase successful payments
- recover failed revenue
- improve merchant cash-flow visibility
- reduce operator overhead

## Architecture Principles

- no raw card data handling in platform app services
- event-driven payment lifecycle
- processor adapter abstraction from day one
- idempotent webhook handling
- modular package boundaries for parallel feature delivery

## Repo Structure

```
/apps
  /web
  /checkout
  /admin
/packages
  /ui
  /db
  /auth
  /payments-core
  /processor-stripe
  /processor-shared
  /analytics
  /notifications
  /recommendations
  /types
/docs
  /architecture
  /runbooks
  /product-specs
/scripts
  /seed
  /migrations
  /dev-tools
```

## Quick Start

1. Install deps: `corepack pnpm install`
2. Copy env: `cp .env.example .env` (Windows PowerShell: `Copy-Item .env.example .env`)
   - For Next.js API routes in `apps/web`, also copy required values into `apps/web/.env.local`
3. Generate Prisma client: `corepack pnpm db:generate`
4. Run apps: `corepack pnpm dev`
5. Run local smoke checks: `corepack pnpm smoke:local`
6. Run deploy smoke checks (after deployment):
   - set `WEB_BASE_URL` (required)
   - set `CHECKOUT_BASE_URL`/`ADMIN_BASE_URL` (optional)
   - run `corepack pnpm smoke:deploy`

Ports:

- web: `http://localhost:3000`
- checkout: `http://localhost:3001`
- admin: `http://localhost:3002`
- web health: `http://localhost:3000/api/health`
- legal drafts: `http://localhost:3000/privacy`, `http://localhost:3000/terms`

## Documentation

- [Stage 0 Product Spec](./docs/product-specs/stage-0-foundation.md)
- [Codex Sprint Brief Template](./docs/product-specs/codex-sprint-brief-template.md)
- [Architecture Overview](./docs/architecture/README.md)
- [Webhook Runbook](./docs/runbooks/webhook-ingestion.md)
- [System Architecture (long form)](./docs/02-system-architecture.md)
- [Data Model and Events](./docs/03-data-model-and-events.md)
- [Santa Barbara Outreach Kit](./docs/go-to-market/santa-barbara-outreach-kit.md)
- [Pilot One-Pager Template](./docs/go-to-market/pilot-one-pager-template.md)
- [Launch Readiness Checklist](./docs/go-to-market/launch-readiness-checklist.md)
- [Deployment Env Matrix](./docs/deployment/environment-matrix.md)
- [Render Deploy Guide](./docs/deployment/render-deploy.md)
- [Vercel Deploy Guide](./docs/deployment/vercel-deploy.md)
- [Go-Live Checklist](./docs/deployment/go-live-checklist.md)

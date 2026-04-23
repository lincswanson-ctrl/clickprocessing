# Security, Compliance, And Operations

## PCI Scope Reduction Strategy

- use hosted secure card collection by default
- keep PAN/CVV handling inside isolated vault domain only
- store token references in core services, never raw card data
- segment cardholder data environment (CDE) from dashboard/analytics systems

## Security Control Baseline

- TLS 1.2+ for all external and internal traffic
- encryption at rest for databases, queues, and object storage
- HSM-backed key management and periodic key rotation
- service-to-service authentication (mTLS or signed workload identity)
- least-privilege IAM and role-based access controls
- immutable audit logging for sensitive operations
- anomaly detection for admin and payout actions

## Compliance Workstreams

- PCI DSS readiness plan with formal control mapping
- SOC 2 Type I then Type II timeline
- KYC/KYB onboarding controls
- AML and sanctions screening where required by product jurisdiction
- retention and deletion controls by region and regulation

## Fraud And Financial Risk Controls

- default risk posture profiles by merchant type
- reserve policies and rolling reserves for high-risk cohorts
- payout throttles tied to risk spikes
- dispute monitoring and early warning signals
- manual review operations playbook with SLA

## Access And Environment Model

- separate environments: dev, staging, production
- break-glass access with time-bound approvals
- privileged access review cadence and forced MFA
- production data access gated and audited

## Incident Response

Severity classes:

- Sev-1: payment acceptance outage or payout disruption
- Sev-2: partial degradation or delayed processing
- Sev-3: non-critical defect with workaround

Minimum response expectations:

- on-call rotations for platform and payments operations
- incident commander assignment within 10 minutes for Sev-1
- status updates every 30 minutes during active incidents
- post-incident review with actions tracked to completion

## Reliability And Ops KPIs

- auth success SLO
- checkout API p95 latency
- payout completion rate and delay distribution
- webhook delivery success and retry depth
- fraud model drift and false-decline trends

## Dispute Evidence Trail Requirements

- preserve transaction and decision events immutably
- store fraud/routing rationale references for explainability
- maintain evidence artifact lifecycle and access logs
- template dispute response packets for merchant operations

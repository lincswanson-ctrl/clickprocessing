# KPI Framework

## North-Star Outcome

Maximize **net approved revenue** while preserving acceptable fraud and chargeback risk.

Definition:

`net_approved_revenue = approved_gross_volume - fraud_losses - chargeback_losses - processing_costs`

## Merchant Metrics

- merchant activation rate (signup to first successful payment)
- merchant retention (logo and volume retention)
- payout satisfaction score
- support ticket rate per 1,000 transactions

## Payment Performance Metrics

- authorization approval rate (overall and segmented by BIN/device/channel)
- checkout conversion rate and time-to-complete
- decline recovery rate (soft declines recovered)
- auth latency (p50/p95/p99)

## Risk Metrics

- fraud loss percentage of processed volume
- false decline rate
- manual review rate and review-to-decision time
- chargeback rate and win rate

## Cash Flow Metrics

- average payout speed (capture to funds available)
- payout failure rate
- reserve hold ratio and release aging
- payout forecast accuracy

## Revenue Metrics

- net revenue per merchant
- premium feature attach rate
- recovered revenue share
- gross margin after network/processor cost

## Suggested MVP Targets (Initial)

- approval rate: > 90% blended for target cohort
- checkout completion improvement: +10% vs merchant baseline
- payout timing: 80% of eligible payouts same day
- fraud loss: <= 0.30% of GPV for target segment
- chargeback rate: <= network threshold with safety margin
- support volume: < 6 tickets per 1,000 transactions

## Operating Cadence

- daily: payment health and incident dashboard
- weekly: risk and routing performance review
- biweekly: product experimentation review (checkout and retries)
- monthly: merchant cohort retention and margin review

## Decision Rules

- no routing policy promotion without A/B lift and risk guardrail pass
- no fraud rule tightening without false-decline impact estimate
- no payout speed changes without liquidity/risk simulation

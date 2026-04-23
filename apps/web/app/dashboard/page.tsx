import { computePaymentMetrics, toMerchantMetricsSnapshot } from "@platform/analytics";
import { generateRecommendations } from "@platform/recommendations";
import { AppShell, Card } from "@platform/ui";

import { MetricsGrid } from "../../components/metrics-grid";
import { demoPayments } from "../../lib/demo-data";

export default function DashboardPage() {
  const metrics = computePaymentMetrics(demoPayments);
  const snapshot = toMerchantMetricsSnapshot({
    merchantId: "merchant_demo",
    periodStart: "2026-04-01T00:00:00.000Z",
    periodEnd: "2026-04-30T23:59:59.999Z",
    metrics,
  });

  const recommendations = generateRecommendations({
    snapshot,
    failureBreakdown: {
      expired_card: demoPayments.filter((p) => p.failureCode === "expired_card").length,
    },
    averageOrderValueUsd: 115,
  });

  const recoveredRevenueUsd = demoPayments
    .filter((p) => p.status === "recovered")
    .reduce((sum, payment) => sum + payment.amount / 100, 0);

  return (
    <AppShell title="Merchant Dashboard">
      <MetricsGrid
        approvalRate={metrics.approvalRate}
        failedCount={metrics.failed}
        recoveredRevenueUsd={recoveredRevenueUsd}
        projectedPayoutUsd={8124.22}
      />

      <div style={{ marginTop: 16, display: "grid", gap: 12 }}>
        <Card title="Recommended Actions">
          {recommendations.length === 0 ? (
            <p>No urgent recommendations right now.</p>
          ) : (
            <ul>
              {recommendations.map((item) => (
                <li key={item.id} style={{ marginBottom: 8 }}>
                  <strong>{item.title}</strong>: {item.summary} (est. impact $
                  {item.impactEstimateUsd.toFixed(0)})
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card title="Roadmap Focus">
          <ul>
            <li>Connect processor accounts (Stripe first).</li>
            <li>Ingest payment webhooks with idempotency.</li>
            <li>Normalize failed payments and trigger recovery workflows.</li>
            <li>Show recoverable revenue opportunities on this dashboard.</li>
          </ul>
        </Card>
      </div>
    </AppShell>
  );
}

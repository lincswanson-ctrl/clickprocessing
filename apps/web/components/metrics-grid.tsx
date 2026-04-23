import { Card, Metric } from "@platform/ui";

export function MetricsGrid(props: {
  approvalRate: number;
  failedCount: number;
  recoveredRevenueUsd: number;
  projectedPayoutUsd: number;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 12,
      }}
    >
      <Card title="Approval Rate">
        <Metric label="Current" value={`${(props.approvalRate * 100).toFixed(1)}%`} />
      </Card>
      <Card title="Failed Payments">
        <Metric label="Current period" value={String(props.failedCount)} />
      </Card>
      <Card title="Recovered Revenue">
        <Metric label="MTD" value={`$${props.recoveredRevenueUsd.toFixed(2)}`} />
      </Card>
      <Card title="Projected Payout">
        <Metric label="Next payout window" value={`$${props.projectedPayoutUsd.toFixed(2)}`} />
      </Card>
    </div>
  );
}

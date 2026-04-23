import { AppShell, Card } from "@platform/ui";

const runbooks = [
  "Stripe webhook signature mismatch",
  "Payment failure spike triage",
  "Payout delay escalation",
  "Merchant connection re-auth flow",
];

export default function AdminHomePage() {
  return (
    <AppShell title="Admin / Ops Console">
      <div style={{ display: "grid", gap: 12 }}>
        <Card title="System focus">
          <ul>
            <li>Monitor webhook ingestion health.</li>
            <li>Verify event normalization and idempotency safety.</li>
            <li>Run merchant support workflows and incident responses.</li>
          </ul>
        </Card>

        <Card title="Runbooks">
          <ul>
            {runbooks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
      </div>
    </AppShell>
  );
}

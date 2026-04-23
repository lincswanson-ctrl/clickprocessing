import { AppShell, Card } from "@platform/ui";

export default function PrivacyPage() {
  return (
    <AppShell title="Privacy Policy (Draft)">
      <Card title="Overview">
        <p>
          This draft explains how ClickProcessing handles merchant and payment
          operations data. This is a template for review and legal approval
          before production launch.
        </p>
      </Card>

      <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
        <Card title="Data We Process">
          <ul>
            <li>Merchant account details and contact information.</li>
            <li>Payment event metadata and transaction status data.</li>
            <li>Operational logs used for reliability and support.</li>
          </ul>
        </Card>

        <Card title="What We Do Not Store In App Services">
          <ul>
            <li>Raw PAN or CVV card details.</li>
            <li>Unnecessary sensitive payment credentials.</li>
          </ul>
        </Card>

        <Card title="Use Of Data">
          <ul>
            <li>Operate payment recovery and analytics workflows.</li>
            <li>Generate dashboards, reports, and recommendations.</li>
            <li>Detect failures, fraud signals, and service issues.</li>
          </ul>
        </Card>

        <Card title="Retention And Deletion (Draft)">
          <p>
            Data retention windows and deletion workflows will be finalized by
            legal/compliance before production use.
          </p>
        </Card>

        <Card title="Contact">
          <p>
            For privacy requests, use:{" "}
            <a href="mailto:privacy@clickprocessing.example">
              privacy@clickprocessing.example
            </a>
          </p>
        </Card>
      </div>
    </AppShell>
  );
}

import { AppShell, Card } from "@platform/ui";

export default function TermsPage() {
  return (
    <AppShell title="Terms of Service (Draft)">
      <Card title="Important">
        <p>
          This is a draft terms template for pilot discussions and must be
          reviewed by legal counsel before production launch.
        </p>
      </Card>

      <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
        <Card title="Service Scope">
          <ul>
            <li>
              ClickProcessing provides payment recovery and analytics tooling.
            </li>
            <li>
              Merchant remains responsible for underlying processor account
              terms and compliance obligations.
            </li>
          </ul>
        </Card>

        <Card title="Pilot Commitments">
          <ul>
            <li>30-day pilot scope and success metrics are defined in writing.</li>
            <li>No guarantee of specific recovered revenue outcomes.</li>
            <li>
              Availability targets and support windows are defined per pilot
              agreement.
            </li>
          </ul>
        </Card>

        <Card title="Fees And Billing (Draft)">
          <ul>
            <li>Setup fees, monthly fees, and optional performance fees.</li>
            <li>Invoices due per signed order form terms.</li>
            <li>Late payment and cancellation terms defined in contract.</li>
          </ul>
        </Card>

        <Card title="Liability And Disputes (Draft)">
          <p>
            Liability caps, disclaimers, and dispute resolution terms are
            finalized in the commercial agreement with each merchant.
          </p>
        </Card>

        <Card title="Contact">
          <p>
            Questions about terms:{" "}
            <a href="mailto:legal@clickprocessing.example">
              legal@clickprocessing.example
            </a>
          </p>
        </Card>
      </div>
    </AppShell>
  );
}

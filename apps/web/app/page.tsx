import Link from "next/link";

import { AppShell, Button, Card } from "@platform/ui";

export default function HomePage() {
  return (
    <AppShell title="ClickProcessing">
      <Card title="Payment Recovery + Checkout Intelligence">
        <p>
          Build on top of existing processors first. Improve conversion, recover
          failed payments, and give merchants clearer cash-flow visibility.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link href="/dashboard">
            <Button>Open Merchant Dashboard</Button>
          </Link>
          <a href="http://localhost:3001/c/demo-merchant">
            <Button>Open Hosted Checkout</Button>
          </a>
        </div>
      </Card>

      <div style={{ marginTop: 12 }}>
        <Card title="Trust And Operations">
          <ul>
            <li>
              <Link href="/privacy">Privacy Policy (Draft)</Link>
            </li>
            <li>
              <Link href="/terms">Terms of Service (Draft)</Link>
            </li>
            <li>
              <a href="/api/health">Health Endpoint</a>
            </li>
          </ul>
        </Card>
      </div>
    </AppShell>
  );
}

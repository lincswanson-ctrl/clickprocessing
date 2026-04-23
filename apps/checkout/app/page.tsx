import Link from "next/link";

import { AppShell, Card } from "@platform/ui";

export default function CheckoutHomePage() {
  return (
    <AppShell title="Hosted Checkout">
      <Card title="Checkout routes">
        <p>Use a merchant-specific route to render branded checkout.</p>
        <ul>
          <li>
            <Link href="/c/demo-merchant">/c/demo-merchant</Link>
          </li>
        </ul>
      </Card>
    </AppShell>
  );
}

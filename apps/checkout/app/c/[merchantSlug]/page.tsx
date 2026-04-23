import { AppShell } from "@platform/ui";

import { HostedCheckout } from "../../../components/hosted-checkout";

export default async function MerchantCheckoutPage(props: {
  params: Promise<{ merchantSlug: string }>;
  searchParams: Promise<{ amount?: string; currency?: string }>;
}) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const amountCents = Number(searchParams.amount ?? 4900);
  const currency = searchParams.currency ?? "usd";

  return (
    <AppShell title="Merchant Checkout">
      <HostedCheckout
        merchantSlug={params.merchantSlug}
        amountCents={Number.isFinite(amountCents) ? amountCents : 4900}
        currency={currency}
      />
    </AppShell>
  );
}

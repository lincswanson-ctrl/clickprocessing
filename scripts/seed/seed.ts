import { db } from "@platform/db/index";

async function main() {
  const merchant = await db.merchant.upsert({
    where: { slug: "demo-merchant" },
    update: {
      legalName: "Demo Merchant LLC",
      email: "owner@demo-merchant.example",
      isActive: true,
    },
    create: {
      slug: "demo-merchant",
      legalName: "Demo Merchant LLC",
      email: "owner@demo-merchant.example",
      isActive: true,
      processor: "stripe",
      processorAccountId: "acct_demo",
    },
  });

  await db.paymentTransaction.createMany({
    data: [
      {
        merchantId: merchant.id,
        externalPaymentId: "pi_seed_01",
        amount: 7500,
        currency: "usd",
        status: "succeeded",
        failureCode: null,
        failureReason: null,
        customerEmail: "buyer-seed-1@example.com",
        metadata: {},
      },
      {
        merchantId: merchant.id,
        externalPaymentId: "pi_seed_02",
        amount: 4900,
        currency: "usd",
        status: "failed",
        failureCode: "expired_card",
        failureReason: "Card expired",
        customerEmail: "buyer-seed-2@example.com",
        metadata: {},
      },
    ],
    skipDuplicates: true,
  });

  console.log(`Seeded merchant ${merchant.slug}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.$disconnect();
  });

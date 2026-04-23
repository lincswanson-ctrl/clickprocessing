import { db } from "@platform/db/index";

function slugify(value: string): string {
  const normalized = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return normalized.length > 0 ? normalized : "merchant";
}

export async function resolveOrCreateMerchantByExternalRef(
  externalRef: string | null | undefined,
) {
  if (externalRef) {
    const byId = await db.merchant.findUnique({
      where: { id: externalRef },
    });
    if (byId) {
      return byId;
    }
  }

  const slugBase = slugify(externalRef ?? "merchant-unknown");
  const slug = slugBase.slice(0, 60);
  const email = `${slug}@placeholder.local`;
  const legalName = externalRef
    ? `Merchant ${externalRef}`
    : "Unknown Merchant";

  return db.merchant.upsert({
    where: { slug },
    update: {},
    create: {
      slug,
      legalName,
      email,
      isActive: true,
      processor: "stripe",
      processorAccountId: null,
    },
  });
}

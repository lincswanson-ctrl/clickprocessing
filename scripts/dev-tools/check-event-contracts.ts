import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const requiredEvents = [
  "merchant_connected",
  "payment_created",
  "payment_succeeded",
  "payment_failed",
  "payment_retried",
  "payment_recovered",
  "payout_posted",
  "customer_updated_payment_method",
  "recommendation_generated",
] as const;

function main() {
  const typesPath = resolve(process.cwd(), "packages/types/src/index.ts");
  const source = readFileSync(typesPath, "utf-8");

  const missing = requiredEvents.filter((eventName) => !source.includes(`"${eventName}"`));

  if (missing.length > 0) {
    console.error("Missing required payment lifecycle events:", missing.join(", "));
    process.exitCode = 1;
    return;
  }

  console.log("Event contract check passed.");
}

main();

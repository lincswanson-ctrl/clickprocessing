import { describe, expect, it } from "vitest";

import {
  categorizeDecline,
  defaultRetryDelayMinutes,
  nextPaymentStatus,
} from "../src/index";

describe("nextPaymentStatus", () => {
  it("moves created payment to failed on payment_failed event", () => {
    const status = nextPaymentStatus("created", "payment_failed");
    expect(status).toBe("failed");
  });

  it("does not regress succeeded payment to failed", () => {
    const status = nextPaymentStatus("succeeded", "payment_failed");
    expect(status).toBe("succeeded");
  });
});

describe("categorizeDecline", () => {
  it("maps insufficient funds to soft decline", () => {
    expect(categorizeDecline("insufficient_funds")).toBe("soft_decline");
    expect(defaultRetryDelayMinutes("soft_decline")).toBe(60);
  });

  it("maps expired card to invalid details", () => {
    expect(categorizeDecline("expired_card")).toBe("invalid_payment_details");
  });
});

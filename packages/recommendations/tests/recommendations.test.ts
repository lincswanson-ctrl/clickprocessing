import { describe, expect, it } from "vitest";

import { generateRecommendations } from "../src/index";

describe("generateRecommendations", () => {
  it("creates recovery recommendation when failure rate is high", () => {
    const recs = generateRecommendations({
      snapshot: {
        merchantId: "m_123",
        periodStart: "2026-01-01T00:00:00.000Z",
        periodEnd: "2026-01-31T23:59:59.999Z",
        attempts: 100,
        succeeded: 80,
        failed: 20,
        recovered: 2,
        pending: 0,
      },
      failureBreakdown: {
        expired_card: 8,
      },
      averageOrderValueUsd: 50,
    });

    expect(recs.length).toBeGreaterThan(0);
    expect(recs.map((r) => r.title)).toContain(
      "Launch failed-payment recovery campaign",
    );
  });
});

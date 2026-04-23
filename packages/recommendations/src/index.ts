import type { MerchantMetricsSnapshot, Recommendation } from "@platform/types";
import { randomUUID } from "node:crypto";

export interface RecommendationInput {
  snapshot: MerchantMetricsSnapshot;
  failureBreakdown: Record<string, number>;
  averageOrderValueUsd: number;
}

function recommendation(
  merchantId: string,
  title: string,
  summary: string,
  impactEstimateUsd: number,
): Recommendation {
  return {
    id: randomUUID(),
    merchantId,
    title,
    summary,
    impactEstimateUsd,
    createdAt: new Date().toISOString(),
  };
}

export function generateRecommendations(
  input: RecommendationInput,
): Recommendation[] {
  const output: Recommendation[] = [];
  const { snapshot, failureBreakdown, averageOrderValueUsd } = input;

  const failureRate =
    snapshot.attempts > 0 ? snapshot.failed / snapshot.attempts : 0;
  const recoveryRate =
    snapshot.failed > 0 ? snapshot.recovered / snapshot.failed : 0;

  if (failureRate >= 0.08) {
    const recoverable = Math.round(snapshot.failed * 0.15);
    output.push(
      recommendation(
        snapshot.merchantId,
        "Launch failed-payment recovery campaign",
        "Your failure rate is elevated. Enabling retry links and reminders should recover a portion of failed attempts.",
        recoverable * averageOrderValueUsd,
      ),
    );
  }

  const expiredCardCount = failureBreakdown.expired_card ?? 0;
  if (expiredCardCount > 0) {
    output.push(
      recommendation(
        snapshot.merchantId,
        "Prompt customers to update expired cards",
        `Detected ${expiredCardCount} payments failing due to expired cards. Trigger an update-payment-method flow.`,
        Math.round(expiredCardCount * averageOrderValueUsd * 0.6),
      ),
    );
  }

  if (recoveryRate < 0.25 && snapshot.failed > 0) {
    output.push(
      recommendation(
        snapshot.merchantId,
        "Adjust retry timing",
        "Your current recovery rate is low. Test issuer-aware retry timing windows before writing customers off.",
        Math.round(snapshot.failed * averageOrderValueUsd * 0.1),
      ),
    );
  }

  return output;
}

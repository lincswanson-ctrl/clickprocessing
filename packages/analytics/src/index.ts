import type { MerchantMetricsSnapshot, PaymentRecord } from "@platform/types";

export interface PaymentMetrics {
  attempts: number;
  succeeded: number;
  failed: number;
  recovered: number;
  approvalRate: number;
  recoveryRate: number;
}

export function computePaymentMetrics(payments: PaymentRecord[]): PaymentMetrics {
  const attempts = payments.length;
  const succeeded = payments.filter((p) => p.status === "succeeded").length;
  const failed = payments.filter((p) => p.status === "failed").length;
  const recovered = payments.filter((p) => p.status === "recovered").length;

  return {
    attempts,
    succeeded,
    failed,
    recovered,
    approvalRate: attempts > 0 ? succeeded / attempts : 0,
    recoveryRate: failed > 0 ? recovered / failed : 0,
  };
}

export function toMerchantMetricsSnapshot(input: {
  merchantId: string;
  periodStart: string;
  periodEnd: string;
  metrics: PaymentMetrics;
}): MerchantMetricsSnapshot {
  return {
    merchantId: input.merchantId,
    periodStart: input.periodStart,
    periodEnd: input.periodEnd,
    attempts: input.metrics.attempts,
    succeeded: input.metrics.succeeded,
    failed: input.metrics.failed,
    recovered: input.metrics.recovered,
    pending: 0,
  };
}

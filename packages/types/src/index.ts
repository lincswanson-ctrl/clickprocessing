export type ProcessorName = "stripe" | "adyen" | "braintree" | "custom";

export type PaymentLifecycleEventType =
  | "merchant_connected"
  | "payment_created"
  | "payment_succeeded"
  | "payment_failed"
  | "payment_retried"
  | "payment_recovered"
  | "payout_posted"
  | "customer_updated_payment_method"
  | "recommendation_generated";

export type PaymentStatus =
  | "created"
  | "pending"
  | "succeeded"
  | "failed"
  | "retried"
  | "recovered"
  | "canceled";

export interface Merchant {
  id: string;
  slug: string;
  legalName: string;
  email: string;
  processor: ProcessorName;
  processorAccountId: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface MerchantConnection {
  merchantId: string;
  processor: ProcessorName;
  accountId: string;
  connectedAt: string;
}

export interface PaymentRecord {
  id: string;
  merchantId: string;
  externalPaymentId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  failureCode: string | null;
  failureReason: string | null;
  customerEmail: string | null;
  metadata: Record<string, string>;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentLifecycleEvent {
  eventId: string;
  merchantId: string;
  type: PaymentLifecycleEventType;
  occurredAt: string;
  source: ProcessorName | "platform";
  paymentId?: string;
  data: Record<string, unknown>;
}

export interface RecoveryCandidate {
  paymentId: string;
  merchantId: string;
  reason: string;
  retryAfterMinutes: number;
}

export interface MerchantMetricsSnapshot {
  merchantId: string;
  periodStart: string;
  periodEnd: string;
  attempts: number;
  succeeded: number;
  failed: number;
  recovered: number;
  pending: number;
}

export interface Recommendation {
  id: string;
  merchantId: string;
  title: string;
  summary: string;
  impactEstimateUsd: number;
  createdAt: string;
}

import type {
  MerchantConnection,
  PaymentLifecycleEvent,
  PaymentRecord,
  ProcessorName,
} from "@platform/types";

export interface ProcessorConnectionPayload {
  merchantId: string;
  authCode: string;
  redirectUri: string;
}

export interface NormalizedProcessorEvent {
  paymentExternalId: string;
  merchantExternalId: string | null;
  type: PaymentLifecycleEvent["type"];
  amount: number | null;
  currency: string | null;
  failureCode: string | null;
  failureReason: string | null;
  rawEventId: string;
  occurredAt: string;
}

export interface ProcessorAdapter {
  readonly processor: ProcessorName;
  connectMerchant(
    payload: ProcessorConnectionPayload,
  ): Promise<MerchantConnection>;
  verifyWebhook(payload: string, signature: string): Promise<void>;
  normalizeWebhookEvent(payload: string): Promise<NormalizedProcessorEvent>;
  buildHostedPaymentLink(input: {
    merchantId: string;
    amount: number;
    currency: string;
    description?: string;
  }): Promise<{ url: string; externalId: string }>;
}

export interface PaymentRepository {
  upsertByExternalId(input: {
    merchantId: string;
    externalPaymentId: string;
    status: PaymentRecord["status"];
    amount: number;
    currency: string;
    failureCode: string | null;
    failureReason: string | null;
  }): Promise<PaymentRecord>;
}

export interface EventSink {
  publish(event: PaymentLifecycleEvent): Promise<void>;
}

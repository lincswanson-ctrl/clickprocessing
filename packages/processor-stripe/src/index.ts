import Stripe from "stripe";

import type {
  NormalizedProcessorEvent,
  ProcessorAdapter,
  ProcessorConnectionPayload,
} from "@platform/processor-shared";
import type { MerchantConnection } from "@platform/types";

function toLifecycleEventType(
  stripeEventType: string,
  paymentStatus: string | undefined,
): NormalizedProcessorEvent["type"] {
  if (stripeEventType === "payment_intent.payment_failed") {
    return "payment_failed";
  }
  if (
    stripeEventType === "payment_intent.succeeded" ||
    stripeEventType === "charge.succeeded"
  ) {
    return "payment_succeeded";
  }
  if (paymentStatus === "succeeded") {
    return "payment_succeeded";
  }
  if (paymentStatus === "requires_payment_method") {
    return "payment_failed";
  }
  return "payment_created";
}

export class StripeProcessorAdapter implements ProcessorAdapter {
  readonly processor = "stripe" as const;
  private readonly stripe: Stripe;
  private readonly webhookSecret: string;

  constructor(input: { secretKey: string; webhookSecret: string }) {
    this.stripe = new Stripe(input.secretKey);
    this.webhookSecret = input.webhookSecret;
  }

  async connectMerchant(
    payload: ProcessorConnectionPayload,
  ): Promise<MerchantConnection> {
    return {
      merchantId: payload.merchantId,
      processor: "stripe",
      accountId: `stripe_${payload.authCode}`,
      connectedAt: new Date().toISOString(),
    };
  }

  async verifyWebhook(payload: string, signature: string): Promise<void> {
    this.stripe.webhooks.constructEvent(payload, signature, this.webhookSecret);
  }

  async normalizeWebhookEvent(payload: string): Promise<NormalizedProcessorEvent> {
    const event = JSON.parse(payload) as Stripe.Event;
    const obj = event.data?.object as Stripe.PaymentIntent | Stripe.Charge | undefined;
    const objAny = obj as Record<string, unknown> | undefined;
    const paymentExternalId = obj?.id ?? "unknown_payment";
    const amount =
      "amount" in (obj ?? {}) && typeof obj?.amount === "number"
        ? obj.amount
        : null;
    const currency =
      "currency" in (obj ?? {}) && typeof obj?.currency === "string"
        ? obj.currency
        : null;

    const paymentStatus =
      "status" in (obj ?? {}) && typeof obj?.status === "string" ? obj.status : undefined;
    const failureCode =
      typeof objAny?.last_payment_error === "object" &&
      typeof (objAny.last_payment_error as { code?: unknown }).code === "string"
        ? ((objAny.last_payment_error as { code: string }).code ?? null)
        : null;
    const failureReason =
      typeof objAny?.last_payment_error === "object" &&
      typeof (objAny.last_payment_error as { message?: unknown }).message === "string"
        ? ((objAny.last_payment_error as { message: string }).message ?? null)
        : null;

    return {
      paymentExternalId,
      merchantExternalId:
        typeof obj?.metadata?.merchant_external_id === "string"
          ? obj.metadata.merchant_external_id
          : null,
      type: toLifecycleEventType(event.type, paymentStatus),
      amount,
      currency,
      failureCode,
      failureReason,
      rawEventId: event.id,
      occurredAt: new Date((event.created ?? Date.now() / 1000) * 1000).toISOString(),
    };
  }

  async buildHostedPaymentLink(input: {
    merchantId: string;
    amount: number;
    currency: string;
    description?: string;
  }): Promise<{ url: string; externalId: string }> {
    const externalId = `plink_${Date.now()}`;
    const params = new URLSearchParams({
      merchant: input.merchantId,
      amount: String(input.amount),
      currency: input.currency,
      description: input.description ?? "",
    });
    return {
      externalId,
      url: `https://checkout.stripe.com/pay/${externalId}?${params.toString()}`,
    };
  }
}

export function createStripeAdapterFromEnv(): StripeProcessorAdapter {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secretKey || !webhookSecret) {
    throw new Error(
      "Missing STRIPE_SECRET_KEY or STRIPE_WEBHOOK_SECRET in environment.",
    );
  }
  return new StripeProcessorAdapter({ secretKey, webhookSecret });
}

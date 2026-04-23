import {
  categorizeDecline,
  createLifecycleEvent,
  defaultRetryDelayMinutes,
  statusFromNewEvent,
} from "@platform/payments-core";
import { createStripeAdapterFromEnv } from "@platform/processor-stripe";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature header." }, { status: 400 });
  }

  const rawBody = await request.text();
  const adapter = createStripeAdapterFromEnv();

  try {
    await adapter.verifyWebhook(rawBody, signature);
  } catch {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 400 });
  }

  const normalized = await adapter.normalizeWebhookEvent(rawBody);
  const declineCategory = categorizeDecline(normalized.failureCode);
  const retryAfterMinutes = defaultRetryDelayMinutes(declineCategory);
  const paymentStatus = statusFromNewEvent(normalized.type);

  const lifecycleEvent = createLifecycleEvent({
    merchantId: normalized.merchantExternalId ?? "merchant_unknown",
    paymentId: normalized.paymentExternalId,
    type: normalized.type,
    source: "stripe",
    data: {
      amount: normalized.amount,
      currency: normalized.currency,
      failureCode: normalized.failureCode,
      failureReason: normalized.failureReason,
      declineCategory,
      retryAfterMinutes,
      status: paymentStatus,
      rawEventId: normalized.rawEventId,
    },
  });

  return NextResponse.json({
    ok: true,
    normalized,
    computed: {
      paymentStatus,
      declineCategory,
      retryAfterMinutes,
    },
    lifecycleEvent,
    note: "Persist event + payment state transition to DB in worker flow.",
  });
}

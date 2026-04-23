import { db } from "@platform/db/index";
import {
  categorizeDecline,
  createLifecycleEvent,
  defaultRetryDelayMinutes,
  statusFromNewEvent,
} from "@platform/payments-core";
import { createStripeAdapterFromEnv } from "@platform/processor-stripe";
import { NextResponse } from "next/server";

import { sendWebhookFailureAlert } from "../../../../lib/alerts";
import { resolveOrCreateMerchantByExternalRef } from "../../../../lib/merchant-persistence";
import { getRequestId, logEvent } from "../../../../lib/observability";

function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: string }).code === "P2002"
  );
}

export async function POST(request: Request) {
  const requestId = getRequestId(request.headers);
  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    logEvent("warn", "stripe_webhook.missing_signature", { requestId });
    return NextResponse.json({ error: "Missing stripe-signature header." }, { status: 400 });
  }

  if (!process.env.DATABASE_URL) {
    logEvent("error", "stripe_webhook.database_not_configured", {
      requestId,
    });
    return NextResponse.json(
      {
        error:
          "Database is not configured. Set DATABASE_URL in the web app environment.",
        requestId,
      },
      { status: 503 },
    );
  }

  const rawBody = await request.text();
  const adapter = createStripeAdapterFromEnv();

  try {
    await adapter.verifyWebhook(rawBody, signature);
  } catch {
    logEvent("warn", "stripe_webhook.invalid_signature", { requestId });
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 400 });
  }

  try {
    const normalized = await adapter.normalizeWebhookEvent(rawBody);
    const declineCategory = categorizeDecline(normalized.failureCode);
    const retryAfterMinutes = defaultRetryDelayMinutes(declineCategory);
    const paymentStatus = statusFromNewEvent(normalized.type);

    const merchant = await resolveOrCreateMerchantByExternalRef(
      normalized.merchantExternalId,
    );

    const existingEvent = await db.paymentEvent.findUnique({
      where: { eventId: normalized.rawEventId },
    });
    if (existingEvent) {
      logEvent("info", "stripe_webhook.idempotent_replay", {
        requestId,
        rawEventId: normalized.rawEventId,
      });
      return NextResponse.json({
        ok: true,
        idempotentReplay: true,
        eventId: normalized.rawEventId,
      });
    }

    const paymentUpdateData: {
      status: typeof paymentStatus;
      failureCode: string | null;
      failureReason: string | null;
      amount?: number;
      currency?: string;
    } = {
      status: paymentStatus,
      failureCode: normalized.failureCode,
      failureReason: normalized.failureReason,
    };
    if (normalized.amount !== null) {
      paymentUpdateData.amount = normalized.amount;
    }
    if (normalized.currency !== null) {
      paymentUpdateData.currency = normalized.currency;
    }

    const lifecycleEvent = {
      ...createLifecycleEvent({
        merchantId: merchant.id,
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
          requestId,
        },
      }),
      eventId: normalized.rawEventId,
    };

    const transaction = await db.$transaction(async (tx) => {
      const persistedPayment = await tx.paymentTransaction.upsert({
        where: {
          merchantId_externalPaymentId: {
            merchantId: merchant.id,
            externalPaymentId: normalized.paymentExternalId,
          },
        },
        update: paymentUpdateData,
        create: {
          merchantId: merchant.id,
          externalPaymentId: normalized.paymentExternalId,
          amount: normalized.amount ?? 0,
          currency: normalized.currency ?? "usd",
          status: paymentStatus,
          failureCode: normalized.failureCode,
          failureReason: normalized.failureReason,
          customerEmail: null,
          metadata: {},
        },
      });

      const persistedEvent = await tx.paymentEvent.create({
        data: {
          eventId: lifecycleEvent.eventId,
          merchantId: merchant.id,
          paymentId: persistedPayment.id,
          type: lifecycleEvent.type,
          source: lifecycleEvent.source,
          occurredAt: new Date(lifecycleEvent.occurredAt),
          payload: JSON.parse(JSON.stringify(lifecycleEvent.data)),
        },
      });

      return {
        persistedPayment,
        persistedEvent,
      };
    });

    logEvent("info", "stripe_webhook.persisted", {
      requestId,
      rawEventId: normalized.rawEventId,
      merchantId: merchant.id,
      paymentStatus,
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
      persistence: {
        paymentId: transaction.persistedPayment.id,
        eventId: transaction.persistedEvent.eventId,
      },
    });
  } catch (error) {
    if (isUniqueViolation(error)) {
      logEvent("info", "stripe_webhook.idempotent_race", { requestId });
      return NextResponse.json({
        ok: true,
        idempotentReplay: true,
      });
    }

    logEvent("error", "stripe_webhook.failed", {
      requestId,
      error: String(error),
    });
    await sendWebhookFailureAlert({
      requestId,
      reason: "Webhook processing failure",
      details: {
        error: String(error),
      },
    });
    return NextResponse.json(
      { error: "Webhook processing failed.", requestId },
      { status: 500 },
    );
  }
}

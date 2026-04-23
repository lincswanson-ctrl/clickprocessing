import { db } from "@platform/db/index";
import { createLifecycleEvent } from "@platform/payments-core";
import { createStripeAdapterFromEnv } from "@platform/processor-stripe";
import { NextResponse } from "next/server";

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
  const body = (await request.json()) as {
    merchantId?: string;
    authCode?: string;
    redirectUri?: string;
  };

  if (!body.merchantId || !body.authCode || !body.redirectUri) {
    logEvent("warn", "merchant_connect.invalid_payload", {
      requestId,
    });
    return NextResponse.json(
      { error: "merchantId, authCode, and redirectUri are required." },
      { status: 400 },
    );
  }

  if (!process.env.DATABASE_URL) {
    logEvent("error", "merchant_connect.database_not_configured", {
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

  try {
    const adapter = createStripeAdapterFromEnv();
    const connection = await adapter.connectMerchant({
      merchantId: body.merchantId,
      authCode: body.authCode,
      redirectUri: body.redirectUri,
    });

    const merchant = await resolveOrCreateMerchantByExternalRef(body.merchantId);
    await db.merchant.update({
      where: { id: merchant.id },
      data: {
        processor: "stripe",
        processorAccountId: connection.accountId,
      },
    });

    const persistedConnection = await db.merchantConnection.upsert({
      where: {
        merchantId_processor_accountId: {
          merchantId: merchant.id,
          processor: "stripe",
          accountId: connection.accountId,
        },
      },
      update: {
        connectedAt: new Date(connection.connectedAt),
      },
      create: {
        merchantId: merchant.id,
        processor: "stripe",
        accountId: connection.accountId,
        connectedAt: new Date(connection.connectedAt),
      },
    });

    const idempotencyKey =
      request.headers.get("idempotency-key")?.trim() ||
      `${body.merchantId}:${body.authCode}`;
    const eventId = `merchant_connected:${idempotencyKey}`;
    const event = {
      ...createLifecycleEvent({
        merchantId: merchant.id,
        type: "merchant_connected",
        source: "platform",
        data: {
          processor: connection.processor,
          accountId: connection.accountId,
          requestId,
        },
      }),
      eventId,
    };

    try {
      await db.paymentEvent.create({
        data: {
          eventId: event.eventId,
          merchantId: merchant.id,
          paymentId: null,
          type: event.type,
          source: event.source,
          occurredAt: new Date(event.occurredAt),
          payload: JSON.parse(JSON.stringify(event.data)),
        },
      });
    } catch (error) {
      if (!isUniqueViolation(error)) {
        throw error;
      }

      const existing = await db.paymentEvent.findUnique({
        where: { eventId },
      });
      logEvent("info", "merchant_connect.idempotent_replay", {
        requestId,
        eventId,
      });
      return NextResponse.json(
        {
          ok: true,
          idempotentReplay: true,
          connection,
          persistedConnection,
          lifecycleEvent: existing,
        },
        { status: 200 },
      );
    }

    logEvent("info", "merchant_connect.persisted", {
      requestId,
      merchantId: merchant.id,
      accountId: connection.accountId,
    });
    return NextResponse.json(
      {
        ok: true,
        connection,
        persistedConnection,
        lifecycleEvent: event,
      },
      { status: 201 },
    );
  } catch (error) {
    logEvent("error", "merchant_connect.failed", {
      requestId,
      error: String(error),
      merchantRef: body.merchantId,
    });
    return NextResponse.json(
      { error: "Failed to connect merchant account.", requestId },
      { status: 500 },
    );
  }
}

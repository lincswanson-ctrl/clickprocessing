import { createLifecycleEvent } from "@platform/payments-core";
import { createStripeAdapterFromEnv } from "@platform/processor-stripe";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    merchantId?: string;
    authCode?: string;
    redirectUri?: string;
  };

  if (!body.merchantId || !body.authCode || !body.redirectUri) {
    return NextResponse.json(
      { error: "merchantId, authCode, and redirectUri are required." },
      { status: 400 },
    );
  }

  const adapter = createStripeAdapterFromEnv();
  const connection = await adapter.connectMerchant({
    merchantId: body.merchantId,
    authCode: body.authCode,
    redirectUri: body.redirectUri,
  });

  const event = createLifecycleEvent({
    merchantId: connection.merchantId,
    type: "merchant_connected",
    source: "platform",
    data: {
      processor: connection.processor,
      accountId: connection.accountId,
    },
  });

  return NextResponse.json(
    {
      ok: true,
      connection,
      lifecycleEvent: event,
      note: "Persist connection and event in DB in the next sprint task.",
    },
    { status: 201 },
  );
}

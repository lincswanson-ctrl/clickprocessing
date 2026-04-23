import { logEvent } from "./observability";

export async function sendWebhookFailureAlert(input: {
  requestId: string;
  reason: string;
  details: Record<string, unknown>;
}): Promise<void> {
  const alertUrl = process.env.WEBHOOK_ALERT_WEBHOOK_URL;
  if (!alertUrl) {
    return;
  }

  try {
    const response = await fetch(alertUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        source: "clickprocessing-webhook",
        requestId: input.requestId,
        reason: input.reason,
        details: input.details,
        createdAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      logEvent("warn", "alert.delivery_failed", {
        requestId: input.requestId,
        status: response.status,
      });
    }
  } catch (error) {
    logEvent("warn", "alert.delivery_exception", {
      requestId: input.requestId,
      error: String(error),
    });
  }
}

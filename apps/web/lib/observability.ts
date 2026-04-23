import { randomUUID } from "node:crypto";

type LogLevel = "info" | "warn" | "error";

export function getRequestId(headers: Headers): string {
  const existing = headers.get("x-request-id");
  if (existing && existing.trim().length > 0) {
    return existing.trim();
  }
  return randomUUID();
}

export function logEvent(
  level: LogLevel,
  event: string,
  context: Record<string, unknown>,
): void {
  const payload = {
    timestamp: new Date().toISOString(),
    level,
    event,
    ...context,
  };

  const serialized = JSON.stringify(payload);
  if (level === "error") {
    console.error(serialized);
    return;
  }
  if (level === "warn") {
    console.warn(serialized);
    return;
  }
  console.log(serialized);
}

import { db } from "@platform/db/index";
import { NextResponse } from "next/server";

import { getRequestId, logEvent } from "../../../lib/observability";

export async function GET(request: Request) {
  const requestId = getRequestId(request.headers);
  const startedAt = Date.now();

  try {
    await db.$queryRaw`SELECT 1`;
    return NextResponse.json({
      ok: true,
      service: "web",
      requestId,
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.round(process.uptime()),
      checks: {
        database: "up",
      },
      latencyMs: Date.now() - startedAt,
    });
  } catch (error) {
    logEvent("error", "health.database_down", {
      requestId,
      error: String(error),
    });
    return NextResponse.json(
      {
        ok: false,
        service: "web",
        requestId,
        timestamp: new Date().toISOString(),
        checks: {
          database: "down",
        },
      },
      { status: 503 },
    );
  }
}

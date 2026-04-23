/* eslint-disable no-console */

async function httpCheck(name, input) {
  const method = input.method ?? "GET";
  const headers = input.headers ?? {};
  const body = input.body ? JSON.stringify(input.body) : undefined;

  const started = Date.now();
  let response;
  let text = "";
  try {
    response = await fetch(input.url, { method, headers, body });
    text = await response.text();
  } catch (error) {
    return {
      name,
      ok: false,
      status: "NETWORK_ERROR",
      ms: Date.now() - started,
      details: String(error),
      body: "",
    };
  }

  const ms = Date.now() - started;
  const ok = input.assert(response.status, text);
  return {
    name,
    ok,
    status: response.status,
    ms,
    details: ok ? "ok" : `Unexpected response body: ${text.slice(0, 300)}`,
    body: text,
  };
}

function printResults(results) {
  console.log("Local smoke test results:");
  for (const result of results) {
    const flag = result.ok ? "PASS" : "FAIL";
    console.log(
      `- ${flag} ${result.name} status=${result.status} time=${result.ms}ms ${result.details}`,
    );
  }
}

async function main() {
  const checks = [];

  checks.push(
    httpCheck("web_home", {
      url: "http://localhost:3000",
      assert: (status) => status === 200,
    }),
  );
  checks.push(
    httpCheck("web_dashboard", {
      url: "http://localhost:3000/dashboard",
      assert: (status, text) =>
        status === 200 &&
        text.includes("Merchant Dashboard") &&
        text.includes("Recommended Actions"),
    }),
  );
  checks.push(
    httpCheck("web_privacy_page", {
      url: "http://localhost:3000/privacy",
      assert: (status, text) =>
        status === 200 && text.includes("Privacy Policy (Draft)"),
    }),
  );
  checks.push(
    httpCheck("web_terms_page", {
      url: "http://localhost:3000/terms",
      assert: (status, text) =>
        status === 200 && text.includes("Terms of Service (Draft)"),
    }),
  );
  checks.push(
    httpCheck("checkout_merchant_page", {
      url: "http://localhost:3001/c/demo-merchant?amount=4900&currency=usd",
      assert: (status, text) =>
        status === 200 &&
        text.includes("Merchant Checkout") &&
        text.includes("Secure hosted checkout"),
    }),
  );
  checks.push(
    httpCheck("admin_home", {
      url: "http://localhost:3002",
      assert: (status, text) =>
        status === 200 &&
        text.includes("Admin / Ops Console") &&
        text.includes("Runbooks"),
    }),
  );
  checks.push(
    httpCheck("api_health", {
      url: "http://localhost:3000/api/health",
      assert: (status, text) => {
        if (status !== 200 && status !== 503) return false;
        try {
          const parsed = JSON.parse(text);
          return typeof parsed?.ok === "boolean";
        } catch {
          return false;
        }
      },
    }),
  );
  checks.push(
    httpCheck("api_webhook_signature_guard", {
      url: "http://localhost:3000/api/webhooks/stripe",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: { id: "evt_smoke" },
      assert: (status, text) => {
        if (status !== 400) return false;
        try {
          const parsed = JSON.parse(text);
          return parsed?.error === "Missing stripe-signature header.";
        } catch {
          return false;
        }
      },
    }),
  );

  const health = await httpCheck("api_health_probe_for_db", {
    url: "http://localhost:3000/api/health",
    assert: (status) => status === 200 || status === 503,
  });

  if (health.ok && health.status === 200) {
    checks.push(
      httpCheck("api_merchants_connect", {
        url: "http://localhost:3000/api/merchants/connect",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: {
          merchantId: "merchant_demo",
          authCode: "code_smoke",
          redirectUri: "http://localhost:3000/callback",
        },
        assert: (status, text) => {
          if (status !== 201) return false;
          try {
            const parsed = JSON.parse(text);
            return (
              parsed?.ok === true &&
              parsed?.connection?.processor === "stripe" &&
              parsed?.lifecycleEvent?.type === "merchant_connected"
            );
          } catch {
            return false;
          }
        },
      }),
    );
  } else {
    checks.push(
      httpCheck("api_merchants_connect_db_not_ready", {
        url: "http://localhost:3000/api/merchants/connect",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: {
          merchantId: "merchant_demo",
          authCode: "code_smoke",
          redirectUri: "http://localhost:3000/callback",
        },
        assert: (status, text) => {
          if (status !== 503) return false;
          return text.includes("Database is not configured") || text.includes("requestId");
        },
      }),
    );
  }

  const results = await Promise.all(checks);
  printResults(results);

  const failed = results.filter((r) => !r.ok);
  if (failed.length > 0) {
    console.error(
      `\n${failed.length} check(s) failed. Ensure local servers are running and env vars are set.`,
    );
    process.exitCode = 1;
    return;
  }

  if (health.status === 503) {
    console.log(
      "\nSmoke checks passed in demo mode. Configure DATABASE_URL + running Postgres for full persistence checks.",
    );
    return;
  }

  console.log("\nAll smoke checks passed. Demo is ready.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

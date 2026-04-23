/* eslint-disable no-console */

function requiredEnv(name) {
  const value = process.env[name];
  if (!value || value.trim().length === 0) {
    throw new Error(`Missing required env var ${name}`);
  }
  return value.trim().replace(/\/+$/, "");
}

async function check(name, url, assert) {
  const started = Date.now();
  let response;
  let text = "";

  try {
    response = await fetch(url);
    text = await response.text();
  } catch (error) {
    return {
      name,
      ok: false,
      status: "NETWORK_ERROR",
      ms: Date.now() - started,
      details: String(error),
    };
  }

  const ok = assert(response.status, text);
  return {
    name,
    ok,
    status: response.status,
    ms: Date.now() - started,
    details: ok ? "ok" : text.slice(0, 280),
  };
}

async function run() {
  const webUrl = requiredEnv("WEB_BASE_URL");
  const checkoutUrl = process.env.CHECKOUT_BASE_URL?.trim().replace(/\/+$/, "");
  const adminUrl = process.env.ADMIN_BASE_URL?.trim().replace(/\/+$/, "");

  const checks = [
    check("web_home", `${webUrl}/`, (status, text) => {
      return status === 200 && text.includes("ClickProcessing");
    }),
    check("web_dashboard", `${webUrl}/dashboard`, (status, text) => {
      return (
        status === 200 &&
        text.includes("Merchant Dashboard") &&
        text.includes("Recommended Actions")
      );
    }),
    check("web_privacy", `${webUrl}/privacy`, (status, text) => {
      return status === 200 && text.includes("Privacy Policy (Draft)");
    }),
    check("web_terms", `${webUrl}/terms`, (status, text) => {
      return status === 200 && text.includes("Terms of Service (Draft)");
    }),
    check("web_health", `${webUrl}/api/health`, (status, text) => {
      if (status !== 200) return false;
      try {
        const parsed = JSON.parse(text);
        return parsed.ok === true;
      } catch {
        return false;
      }
    }),
  ];

  if (checkoutUrl) {
    checks.push(
      check(
        "checkout_demo",
        `${checkoutUrl}/c/demo-merchant?amount=4900&currency=usd`,
        (status, text) =>
          status === 200 &&
          text.includes("Merchant Checkout") &&
          text.includes("Secure hosted checkout"),
      ),
    );
  }

  if (adminUrl) {
    checks.push(
      check("admin_home", `${adminUrl}/`, (status, text) => {
        return (
          status === 200 &&
          text.includes("Admin / Ops Console") &&
          text.includes("Runbooks")
        );
      }),
    );
  }

  const results = await Promise.all(checks);
  console.log("Deployment smoke test results:");
  for (const result of results) {
    console.log(
      `- ${result.ok ? "PASS" : "FAIL"} ${result.name} status=${result.status} time=${result.ms}ms ${result.details}`,
    );
  }

  const failed = results.filter((result) => !result.ok);
  if (failed.length > 0) {
    console.error(`\n${failed.length} deploy check(s) failed.`);
    process.exitCode = 1;
    return;
  }

  console.log("\nAll deployment checks passed.");
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

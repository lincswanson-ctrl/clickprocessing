export type DeclineCategory =
  | "hard_decline"
  | "soft_decline"
  | "authentication_required"
  | "issuer_unavailable"
  | "risk_block"
  | "invalid_payment_details"
  | "unknown";

const hardCodes = new Set([
  "lost_card",
  "stolen_card",
  "pickup_card",
  "do_not_honor_hard",
  "invalid_account",
]);

const softCodes = new Set([
  "insufficient_funds",
  "issuer_timeout",
  "temporary_hold",
  "processing_error",
]);

const authCodes = new Set(["authentication_required", "3ds_required"]);
const unavailableCodes = new Set(["issuer_unavailable", "network_error"]);
const riskCodes = new Set(["fraudulent", "risk_blocked", "blocked_by_rule"]);
const invalidCodes = new Set(["incorrect_cvc", "expired_card", "invalid_number"]);

export function categorizeDecline(code: string | null | undefined): DeclineCategory {
  if (!code) {
    return "unknown";
  }

  const normalized = code.trim().toLowerCase();
  if (hardCodes.has(normalized)) return "hard_decline";
  if (softCodes.has(normalized)) return "soft_decline";
  if (authCodes.has(normalized)) return "authentication_required";
  if (unavailableCodes.has(normalized)) return "issuer_unavailable";
  if (riskCodes.has(normalized)) return "risk_block";
  if (invalidCodes.has(normalized)) return "invalid_payment_details";
  return "unknown";
}

export function defaultRetryDelayMinutes(category: DeclineCategory): number | null {
  switch (category) {
    case "soft_decline":
      return 60;
    case "issuer_unavailable":
      return 15;
    case "authentication_required":
      return 5;
    case "hard_decline":
    case "risk_block":
    case "invalid_payment_details":
    case "unknown":
      return null;
  }
}

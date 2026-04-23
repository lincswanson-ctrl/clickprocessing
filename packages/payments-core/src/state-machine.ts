import type { PaymentLifecycleEventType, PaymentStatus } from "@platform/types";

const eventToStatus: Record<PaymentLifecycleEventType, PaymentStatus | null> = {
  merchant_connected: null,
  payment_created: "created",
  payment_succeeded: "succeeded",
  payment_failed: "failed",
  payment_retried: "retried",
  payment_recovered: "recovered",
  payout_posted: null,
  customer_updated_payment_method: null,
  recommendation_generated: null,
};

const allowedTransitions: Record<PaymentStatus, PaymentStatus[]> = {
  created: ["pending", "failed", "succeeded", "canceled", "retried"],
  pending: ["succeeded", "failed", "retried", "canceled"],
  failed: ["retried", "recovered", "canceled"],
  retried: ["succeeded", "failed", "recovered", "canceled", "pending"],
  recovered: ["succeeded", "canceled"],
  succeeded: ["canceled"],
  canceled: [],
};

export function nextPaymentStatus(
  current: PaymentStatus,
  eventType: PaymentLifecycleEventType,
): PaymentStatus {
  const candidate = eventToStatus[eventType];
  if (!candidate) {
    return current;
  }

  if (candidate === current) {
    return current;
  }

  if (allowedTransitions[current].includes(candidate)) {
    return candidate;
  }

  // Keep existing status when the incoming event would violate state order.
  return current;
}

export function statusFromNewEvent(
  eventType: PaymentLifecycleEventType,
): PaymentStatus {
  const status = eventToStatus[eventType];
  return status ?? "created";
}

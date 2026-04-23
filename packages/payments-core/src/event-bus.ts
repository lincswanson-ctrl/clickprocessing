import type { PaymentLifecycleEvent } from "@platform/types";
import { randomUUID } from "node:crypto";

export interface EventBus {
  publish(event: PaymentLifecycleEvent): Promise<void>;
  publishMany(events: PaymentLifecycleEvent[]): Promise<void>;
}

export class InMemoryEventBus implements EventBus {
  private readonly events: PaymentLifecycleEvent[] = [];

  async publish(event: PaymentLifecycleEvent): Promise<void> {
    this.events.push(event);
  }

  async publishMany(events: PaymentLifecycleEvent[]): Promise<void> {
    this.events.push(...events);
  }

  getPublishedEvents(): PaymentLifecycleEvent[] {
    return [...this.events];
  }
}

export function createLifecycleEvent(input: {
  merchantId: string;
  type: PaymentLifecycleEvent["type"];
  source: PaymentLifecycleEvent["source"];
  paymentId?: string;
  data?: Record<string, unknown>;
}): PaymentLifecycleEvent {
  return {
    eventId: randomUUID(),
    merchantId: input.merchantId,
    type: input.type,
    source: input.source,
    paymentId: input.paymentId,
    occurredAt: new Date().toISOString(),
    data: input.data ?? {},
  };
}

export type NotificationChannel = "email" | "sms" | "in_app";

export interface NotificationMessage {
  to: string;
  channel: NotificationChannel;
  subject: string;
  body: string;
}

export interface NotificationClient {
  send(message: NotificationMessage): Promise<void>;
}

export class ConsoleNotificationClient implements NotificationClient {
  async send(message: NotificationMessage): Promise<void> {
    console.log(
      `[notification:${message.channel}] to=${message.to} subject=${message.subject} body=${message.body}`,
    );
  }
}

export function buildPaymentFailureAlert(input: {
  merchantName: string;
  failedCount: number;
  recoverableEstimateUsd: number;
}): NotificationMessage {
  return {
    to: "merchant-owner@example.com",
    channel: "email",
    subject: `[${input.merchantName}] Failed payment spike detected`,
    body: `Detected ${input.failedCount} failed payments. Estimated recoverable revenue is $${input.recoverableEstimateUsd.toFixed(
      2,
    )}.`,
  };
}

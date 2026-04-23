"use client";

import { useMemo, useState } from "react";

import { Button, Card } from "@platform/ui";

export function HostedCheckout(props: {
  merchantSlug: string;
  amountCents: number;
  currency: string;
}) {
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  const amountLabel = useMemo(
    () => `${(props.amountCents / 100).toFixed(2)} ${props.currency.toUpperCase()}`,
    [props.amountCents, props.currency],
  );

  return (
    <Card title="Secure hosted checkout">
      <p style={{ marginTop: 0 }}>
        Merchant: <strong>{props.merchantSlug}</strong>
      </p>
      <p>
        Amount due: <strong>{amountLabel}</strong>
      </p>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          window.alert(
            "This skeleton routes to processor-hosted collection in the next task. No raw card data is collected here.",
          );
        }}
        style={{ display: "grid", gap: 10 }}
      >
        <label style={{ display: "grid", gap: 4 }}>
          <span>Email</span>
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            style={{
              padding: "10px 12px",
              borderRadius: 8,
              border: "1px solid #cbd5e1",
            }}
          />
        </label>
        <label style={{ display: "grid", gap: 4 }}>
          <span>Order Notes (optional)</span>
          <input
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            style={{
              padding: "10px 12px",
              borderRadius: 8,
              border: "1px solid #cbd5e1",
            }}
          />
        </label>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Button type="submit">Continue To Secure Payment</Button>
          <span style={{ color: "#475569", fontSize: 13 }}>
            Wallet + card methods are configured in processor-hosted flow.
          </span>
        </div>
      </form>
    </Card>
  );
}

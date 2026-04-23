import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "ClickProcessing Checkout",
  description: "Hosted checkout for merchants on existing processors.",
};

export default function RootLayout(props: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background:
            "radial-gradient(circle at 20% 10%, #fef3c7 0%, #f8fafc 35%, #e2e8f0 100%)",
          color: "#0f172a",
          fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
        }}
      >
        {props.children}
      </body>
    </html>
  );
}

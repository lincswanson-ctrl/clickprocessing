import type { PropsWithChildren } from "react";

export function AppShell(props: PropsWithChildren<{ title: string }>) {
  return (
    <main style={{ fontFamily: "ui-sans-serif, system-ui", padding: 24 }}>
      <h1 style={{ marginBottom: 16 }}>{props.title}</h1>
      {props.children}
    </main>
  );
}

export function Card(props: PropsWithChildren<{ title: string }>) {
  return (
    <section
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 12,
        padding: 16,
        background: "#fff",
      }}
    >
      <h2 style={{ fontSize: 16, marginTop: 0 }}>{props.title}</h2>
      {props.children}
    </section>
  );
}

export function Metric(props: { label: string; value: string }) {
  return (
    <div>
      <div style={{ color: "#4b5563", fontSize: 12 }}>{props.label}</div>
      <div style={{ fontSize: 22, fontWeight: 600 }}>{props.value}</div>
    </div>
  );
}

export function Button(
  props: PropsWithChildren<{ onClick?: () => void; type?: "button" | "submit" }>,
) {
  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      style={{
        border: "none",
        borderRadius: 10,
        padding: "10px 16px",
        background: "#0f172a",
        color: "white",
        cursor: "pointer",
      }}
    >
      {props.children}
    </button>
  );
}

export type Row = Record<string, any>;
let csrf = "";
export function setToken(token: string) {
  csrf = token;
}
export async function api<T = any>(
  path: string,
  method = "GET",
  body?: unknown,
): Promise<T> {
  const form = body instanceof FormData;
  const headers: Record<string, string> = {};
  if (method !== "GET") {
    headers["X-CSRF-Token"] = csrf;
    if (!form) headers["Content-Type"] = "application/json";
  }
  const r = await fetch("/api/v1" + path, {
    method,
    headers,
    credentials: "same-origin",
    body: body === undefined ? undefined : form ? body : JSON.stringify(body),
  });
  const data = await r.json().catch(() => ({ detail: "Unexpected response" }));
  if (!r.ok)
    throw Error(
      typeof data.detail === "string"
        ? data.detail
        : JSON.stringify(data.detail),
    );
  return data;
}
export function download(name: string, value: unknown) {
  const u = URL.createObjectURL(
    new Blob([JSON.stringify(value, null, 2)], { type: "application/json" }),
  );
  const a = document.createElement("a");
  a.href = u;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 500);
}
export const fmt = (n: any) =>
  typeof n === "number"
    ? n.toLocaleString("en-GB", { maximumFractionDigits: 2 })
    : "—";

export async function queued(
  kind: "optimization" | "workflow",
  parameters: Row,
  workflow?: string,
): Promise<Row> {
  const token = globalThis.crypto.randomUUID();
  const job = await api("/jobs", "POST", {
    kind,
    parameters,
    workflow,
    idempotency_key: token,
  });
  for (let i = 0; i < 400; i++) {
    const state = await api("/jobs/" + job.id);
    if (state.state === "completed") return state.result;
    if (state.state === "failed")
      throw Error(state.result?.reason || "Job failed");
    await new Promise((r) => setTimeout(r, 250));
  }
  throw Error(
    "Job " + job.id + " is still pending. Check your execution history.",
  );
}

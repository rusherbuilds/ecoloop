import React, { useState } from "react";
import { Row, fmt } from "./api";
const marks: Record<string, string> = {
  home: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  network: "M5 16l7-10 7 10H5z M3 15h4v4H3z M10 3h4v4h-4z M17 15h4v4h-4z",
  factory: "M3 20V10l6 4V8l6 4V4h4l2 16z M7 17h1m3 0h1m3 0h1",
  file: "M6 3h9l4 4v14H6z M14 3v5h5 M9 12h7m-7 4h5",
  flow: "M3 6h5v5H3z M16 14h5v5h-5z M8 8h5v8h3",
  workflow: "M4 4h6v6H4z M14 14h6v6h-6z M10 7h4m-2-2 2 2-2 2 M7 10v7h7",
  layers: "M3 8l9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5",
  chart: "M3 3v18h18 M6 16l4-5 4 2 6-8",
  check: "M3 12l5 5L21 5",
  shield: "M12 2l8 4v5c0 5-5 9-8 11-3-2-8-6-8-11V6z",
  model: "M4 6h16v12H4z M8 2v4m8-4v4M8 18v4m8-4v4 M8 10h8v4H8z",
  search: "M14 14l7 7 M16 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0",
  log: "M4 5h16M4 12h16M4 19h11",
  arrow: "M5 12h13m-5-5 5 5-5 5",
  cube: "M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5m-9 5v10",
  play: "M6 3l14 9-14 9z",
  close: "M5 5l14 14M19 5L5 19",
  leaf: "M20 4C8 3 2 8 5 15c3 6 14 5 15-11z M5 20l10-11",
  truck: "M2 7h12v10H2z M14 11h4l4 4v2h-8z M5 19h2m9 0h2",
  crosshair: "M12 2v5m0 10v5M2 12h5m10 0h5 M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8z",
};
export function Icon({ name, size = 17 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden
    >
      <path d={marks[name] || marks.layers} />
    </svg>
  );
}
export function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 36 36" aria-hidden>
        <path
          d="M18 2 32 10v10l-6-3V13l-8-5-8 5v9l8 5 5-3v-6l6 4v6l-11 6L4 26V10z"
          fill="currentColor"
        />
      </svg>
      <span>
        ECOLOOP <b>NEXUS</b>
      </span>
    </span>
  );
}
export function Pill({ v }: { v: string }) {
  let good = [
    "pass",
    "passed",
    "optimal",
    "feasible",
    "handler",
    "solver",
    "active",
    "completed",
    "approved",
    "checked",
    "input",
    "published",
    "proposed",
  ];
  let bad = ["fail", "infeasible", "blocked", "declined", "no_plan"];
  return (
    <span
      className={
        "pill " +
        (good.includes(v) ? "good" : bad.includes(v) ? "bad" : "neutral")
      }
    >
      {v.replaceAll("_", " ")}
    </span>
  );
}
export function Panel({
  title,
  tools,
  children,
  small = false,
}: {
  title: string;
  tools?: React.ReactNode;
  children: React.ReactNode;
  small?: boolean;
}) {
  return (
    <section className={"panel" + (small ? " compact" : "")}>
      <div className="panel-head">
        <h2>{title}</h2>
        {tools}
      </div>
      {children}
    </section>
  );
}
function cellText(v: React.ReactNode): string {
  if (v === null || v === undefined || typeof v === "boolean") return "";
  if (typeof v === "string" || typeof v === "number") return String(v);
  if (Array.isArray(v)) return v.map(cellText).join(" ");
  if (React.isValidElement(v)) {
    const p = v.props as { v?: string; children?: React.ReactNode };
    return p.v ?? cellText(p.children);
  }
  return "";
}
export function Table({
  heads,
  rows,
  empty = "No records in this scope.",
}: {
  heads: string[];
  rows: React.ReactNode[][];
  empty?: string;
}) {
  const [q, Q] = useState(""),
    [page, P] = useState(0),
    [sort, S] = useState({ col: -1, dir: 1 });
  const large = rows.length > 12,
    key = large ? q.trim().toLowerCase() : "";
  let data = key
    ? rows.filter((r) => r.some((v) => cellText(v).toLowerCase().includes(key)))
    : rows;
  if (sort.col >= 0)
    data = [...data].sort(
      (a, b) =>
        cellText(a[sort.col]).localeCompare(cellText(b[sort.col]), "en", {
          numeric: true,
        }) * sort.dir,
    );
  const pages = Math.max(1, Math.ceil(data.length / 15)),
    at = Math.min(page, pages - 1),
    visible = large ? data.slice(at * 15, (at + 1) * 15) : data;
  return (
    <>
      {large && (
        <div className="tabletools">
          <input
            aria-label="Filter table rows"
            placeholder="Filter rows…"
            value={q}
            onChange={(e) => {
              Q(e.target.value);
              P(0);
            }}
          />
          <span>{data.length} records</span>
        </div>
      )}
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              {heads.map((h, i) => (
                <th
                  key={h}
                  aria-sort={
                    sort.col === i
                      ? sort.dir === 1
                        ? "ascending"
                        : "descending"
                      : "none"
                  }
                >
                  <button
                    className="sort"
                    onClick={() =>
                      S({ col: i, dir: sort.col === i ? -sort.dir : 1 })
                    }
                  >
                    {h}
                    {sort.col === i ? (sort.dir === 1 ? " ↑" : " ↓") : ""}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((r, i) => (
              <tr key={i}>
                {r.map((cell, j) => (
                  <td key={j}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {!visible.length && (
          <p className="empty">{q ? "No matching records." : empty}</p>
        )}
      </div>
      {large && pages > 1 && (
        <div className="cardfoot">
          <button onClick={() => P(at - 1)} disabled={at === 0}>
            Previous
          </button>
          <span>
            Page {at + 1} of {pages}
          </span>
          <button onClick={() => P(at + 1)} disabled={at === pages - 1}>
            Next
          </button>
        </div>
      )}
    </>
  );
}
export function Stats({
  items,
}: {
  items: { label: string; value: string; note: string; icon: string }[];
}) {
  return (
    <section className="stats">
      {items.map((x) => (
        <div className="stat" key={x.label}>
          <div>
            <span>{x.label}</span>
            <Icon name={x.icon} />
          </div>
          <strong>{x.value}</strong>
          <small>{x.note}</small>
        </div>
      ))}
    </section>
  );
}
export function Code({ v }: { v: unknown }) {
  return <pre className="code">{JSON.stringify(v, null, 2)}</pre>;
}
export function MetricBars({ p, b, d }: { p: Row; b: Row; d: number }) {
  return (
    <div className="bars">
      {[
        ["External cost", "EGP", p.cost_EGP, b.virgin_cost_per_t * d],
        ["Footprint", "kg CO₂e", p.kgCO2e, b.virgin_kgco2e_per_t * d],
      ].map(([label, unit, a, base]) => (
        <div key={String(label)}>
          <div>
            <b>{label}</b>
            <span>
              {fmt(a)} / {fmt(base)} {unit}
            </span>
          </div>
          <div className="track">
            <i
              style={{
                width:
                  Math.max(
                    1,
                    Math.min(
                      100,
                      (Number(a) / Math.max(1, Number(base))) * 100,
                    ),
                  ) + "%",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

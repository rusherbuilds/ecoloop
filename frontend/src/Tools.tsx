import React, { useEffect, useState, useRef } from "react";
import { api, Row, download, fmt, queued } from "./api";
import { Panel, Pill, Table, Code, Icon } from "./ui";
export function useLoad<T = any>(
  path: string,
  rev = 0,
): [T | undefined, string] {
  const [data, set] = useState<T>();
  const [error, err] = useState("");
  const previous = useRef("");
  useEffect(() => {
    let active = true;
    if (previous.current !== path) {
      set(undefined);
      previous.current = path;
    }
    err("");
    if (path)
      api<T>(path)
        .then((x) => {
          if (active) set(x);
        })
        .catch((e) => {
          if (active) err(String(e.message));
        });
    return () => {
      active = false;
    };
  }, [path, rev]);
  return [data, error];
}
type Action = (
  operation: () => Promise<unknown>,
  success: string,
) => Promise<void>;
export function Architecture({ arch }: { arch: Row }) {
  const [key, set] = useState("X1"),
    [picked, pick] = useState("H02"),
    [zoom, Z] = useState(1),
    [search, Q] = useState(""),
    [pan, P] = useState([0, 0]);
  const drag = useRef<number[] | null>(null);
  const [w, err] = useLoad("/workflows/" + key);
  const graph = w?.workflow,
    nodes: Row[] = graph ? Object.values(graph.nodes) : [],
    edges = graph?.edges || [];
  const detail = nodes.find((n) => n.id === picked) || nodes[0];
  const cols = 4,
    ww = 780,
    hh = Math.max(245, Math.ceil(nodes.length / cols) * 83 + 55);
  function xy(i: number) {
    return [92 + (i % cols) * 192, 43 + Math.floor(i / cols) * 84];
  }
  function selectMap(k: string) {
    set(k);
    Q("");
    pick("");
    Z(1);
    P([0, 0]);
  }
  return (
    <>
      <div className="toolbar">
        <label>
          Architecture map{" "}
          <select value={key} onChange={(e) => selectMap(e.target.value)}>
            {arch.maps.map((m: Row) => (
              <option key={m.workflow_id} value={m.workflow_id}>
                {m.workflow_id} · {m.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          Find component{" "}
          <input
            value={search}
            onChange={(e) => Q(e.target.value)}
            placeholder="ID or component name"
          />
        </label>
      </div>
      {err && <p>{err}</p>}
      <div className="two">
        <Panel
          title={graph?.title || "Loading map"}
          tools={
            <div className="seg">
              <button onClick={() => Z(Math.max(0.65, zoom - 0.15))}>−</button>
              <button
                onClick={() => {
                  Z(1);
                  P([0, 0]);
                }}
              >
                Fit
              </button>
              <button onClick={() => Z(Math.min(2.3, zoom + 0.15))}>+</button>
            </div>
          }
        >
          <svg
            className="archgraph"
            viewBox={`0 0 ${ww} ${hh}`}
            onPointerDown={(e) => {
              if ((e.target as Element).tagName === "svg") {
                drag.current = [e.clientX, e.clientY, ...pan];
                e.currentTarget.setPointerCapture(e.pointerId);
              }
            }}
            onPointerMove={(e) => {
              if (drag.current) {
                let s = ww / e.currentTarget.clientWidth;
                P([
                  drag.current[2] + (e.clientX - drag.current[0]) * s,
                  drag.current[3] + (e.clientY - drag.current[1]) * s,
                ]);
              }
            }}
            onPointerUp={() => (drag.current = null)}
          >
            <defs>
              <marker
                id="ar"
                markerWidth="6"
                markerHeight="6"
                refX="5"
                refY="3"
                orient="auto"
              >
                <path d="M0 0 L6 3 L0 6" fill="none" stroke="#789d8c" />
              </marker>
            </defs>
            <g transform={`translate(${pan[0]} ${pan[1]}) scale(${zoom})`}>
              {edges.map((e: Row, i: number) => {
                const ai = nodes.findIndex((n) => n.id === e.from),
                  bi = nodes.findIndex((n) => n.id === e.to);
                if (ai < 0 || bi < 0) return null;
                let [a, b] = xy(ai),
                  [c, d] = xy(bi);
                const down = b !== d;
                let x = a + (down ? 0 : c > a ? 67 : -67),
                  y = b + (down ? 22 : 0),
                  xx = c + (down ? 0 : c > a ? -68 : 68),
                  yy = d + (down ? -22 : 0);
                return (
                  <path
                    key={i}
                    d={`M${x},${y} C${x + (down ? 0 : 25)},${y + 27} ${xx - (down ? 0 : 25)},${yy - 27} ${xx},${yy}`}
                    fill="none"
                    stroke={
                      e.to === picked || e.from === picked
                        ? "#a7d6ab"
                        : "#3b564c"
                    }
                    markerEnd="url(#ar)"
                    strokeWidth={e.to === picked || e.from === picked ? 2 : 1}
                  >
                    <title>
                      {e.from} → {e.to} · {e.contract}
                    </title>
                  </path>
                );
              })}
              {nodes.map((n, i) => {
                const [x, y] = xy(i);
                const match = (n.name + n.id)
                  .toLowerCase()
                  .includes(search.toLowerCase());
                return (
                  <g
                    key={n.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => pick(n.id)}
                    onKeyDown={(e) => e.key === "Enter" && pick(n.id)}
                    opacity={match ? 1 : 0.22}
                    transform={`translate(${x} ${y})`}
                  >
                    <title>{n.name}</title>
                    <rect
                      x="-66"
                      y="-20"
                      width="132"
                      height="40"
                      rx="5"
                      fill={n.id === picked ? "#314f42" : "#1b2925"}
                      stroke={n.id === picked ? "#a4cf9c" : "#52675b"}
                    />
                    <text y="-4" textAnchor="middle" fill="#b7dbae">
                      {n.id}
                    </text>
                    <text
                      y="11"
                      textAnchor="middle"
                      fontSize="8"
                      fill="#d6ded7"
                    >
                      {n.name.slice(0, 24)}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
          <div className="cardfoot">
            {nodes.length} components · {edges.length} directed connections
          </div>
        </Panel>
        <Panel title="Component inspector">
          {detail && (
            <div className="detail">
              <span className="mono accent">{detail.id}</span>
              <h3>{detail.name}</h3>
              <Pill
                v={
                  arch.components.find((x: Row) => x.id === detail.id)
                    ?.status || "overview"
                }
              />
              <p>{detail.purpose}</p>
              <small>Output contract</small>
              <b>{detail.contract || "Overview"}</b>
              <small>Connected ports</small>
              {edges
                .filter((e: Row) => [e.from, e.to].includes(detail.id))
                .map((e: Row, i: number) => (
                  <div className="line" key={i}>
                    {e.from} → {e.to}
                    <em>{e.contract}</em>
                  </div>
                ))}
            </div>
          )}
        </Panel>
      </div>
      <Panel title="Component directory">
        <Table
          heads={["ID", "Component", "Kind", "Readiness", "Preferred map"]}
          rows={arch.components
            .filter((n: Row) =>
              (n.id + n.name).toLowerCase().includes(search.toLowerCase()),
            )
            .map((n: Row) => [
              n.id,
              <button
                className="link"
                onClick={() => {
                  selectMap(n.map);
                  pick(n.id);
                }}
              >
                {n.name}
              </button>,
              n.kind,
              <Pill v={n.status} />,
              n.map,
            ])}
        />
      </Panel>
      <Panel title="Directed connections">
        <Table
          heads={["From", "To", "Contract"]}
          rows={arch.edges.map((e: Row) => [e.from, e.to, e.contract])}
        />
      </Panel>
    </>
  );
}
export function Contracts({ arch }: { arch: Row }) {
  const [q, Q] = useState(""),
    [k, K] = useState("DecisionCertificate");
  const [s] = useLoad("/contracts/" + k);
  return (
    <div className="two">
      <Panel title="Schema definitions">
        <div className="pad">
          <input
            placeholder="Search 175 definitions"
            value={q}
            onChange={(e) => Q(e.target.value)}
          />
          <div className="chips">
            {arch.contracts
              .filter((x: string) => x.toLowerCase().includes(q.toLowerCase()))
              .map((x: string) => (
                <button
                  key={x}
                  className={x === k ? "on" : ""}
                  onClick={() => K(x)}
                >
                  {x}
                </button>
              ))}
          </div>
        </div>
      </Panel>
      <Panel title={k}>
        <Code v={s} />
      </Panel>
    </div>
  );
}
export function Operations({
  arch,
  rev,
  act,
  role,
}: {
  arch: Row;
  rev: number;
  act: Action;
  role: string;
}) {
  const [key, K] = useState("I1"),
    [mode, M] = useState("sample"),
    [ids, I] = useState(""),
    [ports, B] = useState("{}"),
    [result, R] = useState<Row>();
  const [history] = useLoad("/workflow-history", rev);
  const [map] = useLoad("/workflows/" + key);
  const [workflowPackage] = useLoad("/workflow-package/status", rev);
  return (
    <>
      <div className="two">
        <Panel title="Workflow execution">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              act(async () => {
                let v = await queued(
                  "workflow",
                  mode === "sample"
                    ? { sample: true }
                    : {
                        selection: ids.trim()
                          ? ids.split(",").map((x) => x.trim())
                          : null,
                        bindings: JSON.parse(ports),
                      },
                  key,
                );
                R(v);
              }, "Execution recorded");
            }}
          >
            <label>
              Workflow
              <select
                value={key}
                onChange={(e) => {
                  K(e.target.value);
                  if (e.target.value !== "I1") M("map");
                }}
              >
                {arch.maps.map((x: Row) => (
                  <option value={x.workflow_id} key={x.workflow_id}>
                    {x.workflow_id} · {x.title}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Execution mode
              <select value={mode} onChange={(e) => M(e.target.value)}>
                {key === "I1" && (
                  <option value="sample">Replay one scale observation</option>
                )}
                <option value="map">Map or selected components</option>
              </select>
            </label>
            {mode === "map" && (
              <>
                <label>
                  Selected component IDs
                  <input
                    value={ids}
                    onChange={(e) => I(e.target.value)}
                    placeholder="All map components"
                  />
                </label>
                <label>
                  Boundary inputs (JSON)
                  <textarea value={ports} onChange={(e) => B(e.target.value)} />
                </label>
              </>
            )}
            <button
              className="primary"
              disabled={!workflowPackage?.available || !["planner", "engineer", "steward"].includes(role)}
            >
              Execute workflow
            </button>
          </form>
        </Panel>
        <Panel title="Execution trace">
          {result ? (
            <>
              <div className="pad">
                <Pill v={result.status} />
                <p>{result.reason}</p>
              </div>
              <Table
                heads={["Node", "Contract", "Evidence digest"]}
                rows={result.trace.map((x: Row) => [
                  x.node,
                  x.contract,
                  x.hash.slice(0, 14),
                ])}
              />
            </>
          ) : (
            <div className="detail">
              <small>Full map readiness</small>
              <p>
                {map?.plan.ready
                  ? "Ready when boundary inputs are supplied."
                  : "Select a configured branch or inspect unresolved dependencies."}
              </p>
              {map?.plan.blockers.map((x: Row) => (
                <div className="line" key={x.node}>
                  {x.node}
                  <Pill v={x.reason} />
                </div>
              ))}
            </div>
          )}
        </Panel>
      </div>
      <Panel title="Persistent executions">
        <Table
          heads={["Workflow", "Status", "Site", "Recorded (UTC)"]}
          rows={(history || []).map((v: Row) => [
            v.workflow,
            <Pill v={v.status} />,
            v.site,
            v.created.slice(0, 19),
          ])}
        />
      </Panel>
    </>
  );
}
export function Solvers({ role, act }: { role: string; act: Action }) {
  const [k, K] = useState("H02"),
    [ex] = useLoad("/solvers/" + k),
    [val, V] = useState(""),
    [out, O] = useState<Row>();
  useEffect(() => {
    V(ex ? JSON.stringify(ex.example, null, 2) : "");
    O(undefined);
  }, [ex]);
  return (
    <>
      <div className="seg wide">
        {Object.entries({
          H02: "Allocation · MILP",
          H03: "Scheduling · CP-SAT",
          H04: "Routing · VRPTW",
          H06: "Min-cost flow",
        }).map(([id, n]) => (
          <button
            key={id}
            className={id === k ? "on" : ""}
            onClick={() => K(id)}
          >
            {id} · {n}
          </button>
        ))}
      </div>
      <div className="two">
        <Panel title={ex?.config.name || "Solver input"}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              act(
                async () =>
                  O(await api("/solvers/" + k, "POST", JSON.parse(val))),
                "Solver returned",
              );
            }}
          >
            <label>
              OptimizationInput
              <textarea
                className="jsoninput"
                value={val}
                onChange={(e) => V(e.target.value)}
              />
            </label>
            <button
              className="primary"
              disabled={!["planner", "engineer"].includes(role)}
            >
              Run solver
            </button>
          </form>
        </Panel>
        <Panel title="Native solver result">
          {out ? (
            <>
              <div className="pad">
                <Pill v={out.status} />
                <p>
                  Objective {fmt(out.objective)} · Bound {fmt(out.best_bound)} ·
                  Gap {fmt(out.relative_gap)}
                </p>
              </div>
              <Code v={out} />
            </>
          ) : (
            <p className="empty">
              Run the reference instance or edit its constraints.
            </p>
          )}
        </Panel>
      </div>
    </>
  );
}
export function Models({
  rev,
  role,
  act,
}: {
  rev: number;
  role: string;
  act: Action;
}) {
  const [slots] = useLoad("/models", rev);
  const [k, K] = useState("I06");
  const m = slots?.find((s: Row) => s.id === k);
  return (
    <div className="two">
      <Panel title="Local model slots">
        <Table
          heads={["Slot", "Model task", "State"]}
          rows={(slots || []).map((s: Row) => [
            s.id,
            <button className="link" onClick={() => K(s.id)}>
              {s.name}
            </button>,
            <Pill v={s.status} />,
          ])}
        />
      </Panel>
      <Panel title={m?.name || "Binding details"}>
        {m && (
          <div className="detail">
            <small>Slot {m.id}</small>
            <h3>{m.config.architecture_pattern}</h3>
            <p>
              {m.task} · {m.config.runtime.device} · local execution
            </p>
            {m.id === "I06" && ["engineer", "planner"].includes(role) && (
              <button
                onClick={() =>
                  act(
                    () => api("/models/evaluate", "POST", { sample: true }),
                    "Synthetic challenger evaluated",
                  )
                }
              >
                Evaluate synthetic baseline
              </button>
            )}
            {m.releases.map((r: Row) => (
              <div className="release" key={r.id}>
                <Pill v={r.state} />
                <p>
                  {r.data.data_class} · {r.data.count} observations · holdout
                  MAE {fmt(r.data.evaluation.mae)}
                </p>
                <small>SHA-256 {r.data.sha256.slice(0, 18)}…</small>
                {["engineer", "approver"].includes(role) && (
                  <button
                    onClick={() =>
                      act(
                        () =>
                          api("/models/" + r.id + "/release", "POST", {
                            action:
                              r.state === "active"
                                ? "retire"
                                : r.state === "retired"
                                  ? "rollback"
                                  : "promote",
                          }),
                        "Release updated",
                      )
                    }
                  >
                    {r.state === "active"
                      ? "Retire"
                      : r.state === "retired"
                        ? "Restore release"
                        : "Promote release"}
                  </button>
                )}
              </div>
            ))}
            <details>
              <summary>Binding configuration</summary>
              <Code v={m.config} />
            </details>
          </div>
        )}
      </Panel>
    </div>
  );
}
export function Intake({
  sites,
  rev,
  act,
  review = false,
  lots,
  role,
}: {
  sites: Row[];
  rev: number;
  act: Action;
  review?: boolean;
  lots: Row[];
  role: string;
}) {
  const own = sites.filter((s) => s.owned);
  const [id, S] = useState(""),
    [file, F] = useState<File>();
  let site = id || own[0]?.id || "";
  const [evidence] = useLoad(site ? "/evidence/" + site : "", rev);
  if (!site)
    return (
      <Panel title="Factory workspace">
        <p className="empty">
          Sign in as a factory steward or engineer to access private
          observations.
        </p>
      </Panel>
    );
  return (
    <>
      <div className="toolbar">
        <label>
          Factory
          <select value={site} onChange={(e) => S(e.target.value)}>
            {own.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      {!review && (
        <div className="two">
          <Panel title="Structured or document import">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (file)
                  act(async () => {
                    const fd = new FormData();
                    fd.append("file", file);
                    return api("/evidence/" + site + "/upload", "POST", fd);
                  }, "Import recorded");
              }}
            >
              <label>
                CSV, XLSX or PDF
                <input
                  type="file"
                  accept=".csv,.xlsx,.pdf"
                  onChange={(e) => F(e.target.files?.[0])}
                />
              </label>
              <small>
                Table headers: lot, attribute, value, unit, observed_at.
              </small>
              <button disabled={!file}>Import evidence</button>
            </form>
          </Panel>
          <Panel title="Manual observation">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const d = new FormData(e.currentTarget);
                act(
                  () =>
                    api("/evidence/" + site + "/manual", "POST", {
                      lot: d.get("lot"),
                      attribute: "mass",
                      value: Number(d.get("value")),
                      unit: "kg",
                      observed_at: String(d.get("observed_at")),
                    }),
                  "Observation recorded",
                );
              }}
            >
              <div className="formrow">
                <label>
                  Lot
                  <input required name="lot" defaultValue="A" />
                </label>
                <label>
                  Mass (kg)
                  <input
                    required
                    type="number"
                    step="any"
                    name="value"
                    defaultValue="6000"
                  />
                </label>
              </div>
              <label>
                Observed at (ISO time)
                <input
                  name="observed_at"
                  required
                  defaultValue="2026-12-09T06:00:00Z"
                />
              </label>
              <button>Record measurement</button>
            </form>
          </Panel>
        </div>
      )}
      <Panel title={review ? "Measurements requiring review" : "Source ledger"}>
        <Table
          heads={[
            "Source",
            "Lot or page",
            "Verdict",
            "Evidence digest",
            "Passport action",
          ]}
          rows={(evidence || [])
            .filter((r: Row) => !review || r.data.verdict !== "pass")
            .map((r: Row) => [
              r.kind,
              r.data.record?.lot_id || r.data.page || "Unresolved",
              <Pill v={r.data.verdict || "review"} />,
              r.digest.slice(0, 15),
              role === "steward" && r.data.verdict === "pass" ? (
                <button
                  onClick={() =>
                    act(
                      () =>
                        api(
                          "/evidence/" + site + "/" + r.id + "/apply",
                          "POST",
                          {
                            version: lots.find(
                              (l) => l.id === r.data.record.lot_id,
                            )?.version,
                          },
                        ),
                      "Verified evidence applied to passport",
                    )
                  }
                >
                  Apply to lot
                </button>
              ) : (
                "—"
              ),
            ])}
        />
      </Panel>
    </>
  );
}

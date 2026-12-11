import React, { useEffect, useState, useMemo } from "react";
import { createRoot } from "react-dom/client";
import { api, setToken, Row, fmt, download, queued } from "./api";
import { Logo, Icon, Panel, Table, Pill, Stats, MetricBars, Code } from "./ui";
import { Network } from "./Network";
import {
  useLoad,
  Architecture,
  Contracts,
  Operations,
  Solvers,
  Models,
  Intake,
} from "./Tools";
import { Market, Settings, Passport } from "./Market";
import "./style.css";
const groups: Record<string, [string, string][]> = {
  Workspace: [
    ["Command center", "home"],
    ["Industrial network", "network"],
    ["Factory twin", "factory"],
    ["Site directory", "layers"],
  ],
  "Material exchange": [
    ["Material passports", "file"],
    ["Data intake", "layers"],
    ["Quality review", "check"],
    ["Sharing controls", "shield"],
    ["Opportunity discovery", "search"],
    ["Match explorer", "network"],
    ["Logistics", "truck"],
  ],
  "Decision intelligence": [
    ["Scenario lab", "chart"],
    ["Decision desk", "check"],
    ["Impact analysis", "leaf"],
    ["Memory & learning", "model"],
  ],
  Engineering: [
    ["Architecture explorer", "cube"],
    ["Workflow operations", "flow"],
    ["Contract catalog", "file"],
    ["Model registry", "model"],
    ["Solver center", "chart"],
    ["Audit trail", "log"],
    ["System settings", "layers"],
  ],
};
const pages = Object.values(groups)
  .flat()
  .map((x) => x[0]);
const slug = (x: string) =>
  x
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replace(/-+$/, "");
function currentPage() {
  return (
    pages.find((x) => slug(x) === window.location.hash.slice(1)) ||
    "Command center"
  );
}
function Login({ on }: { on: (u: Row) => void }) {
  const [opts] = useLoad("/auth/options");
  const [u, U] = useState("planner"),
    [pass, P] = useState(""),
    [error, E] = useState(""),
    [busy, B] = useState(false);
  return (
    <div className="signin">
      <div className="signin-art" aria-hidden="true">
        <div className="pattern" />
        <div className="ring ring1" />
        <div className="ring ring2" />
        <svg viewBox="0 0 390 300">
          <g fill="none" stroke="#87b69e" strokeWidth="1.3">
            <path d="M18 212 160 126l177 72-145 81zM70 180l134 57m-79-90 132 56m-55-62-100 61m161-37-101 61" />
            <path d="M79 176v-42l33-20 39 16v43l-33 19z M79 134l39 17 33-21m-33 21v41 M187 162v-53l38-23 42 17v55l-41 23z M187 109l40 18 40-24m-40 24v53 M151 123V81l18-11 22 8v46l-19 9z M151 81l22 9 18-12m-18 12v43" />
          </g>
        </svg>
      </div>
      <div className="signbox">
        <Logo />
        <div className="eyebrow">INDUSTRIAL EXCHANGE</div>
        <h1>Workspace access</h1>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            E("");
            B(true);
            try {
              let s = await api("/auth/login", "POST", {
                username: u,
                password: pass,
              });
              setToken(s.csrf);
              on(s.user);
            } catch (err) {
              E((err as Error).message);
            } finally {
              B(false);
            }
          }}
        >
          <label>
            Account
            {opts?.demo ? (
              <select
                aria-label="Account"
                value={u}
                onChange={(e) => U(e.target.value)}
              >
                {opts.accounts.map((s: string) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            ) : (
              <input value={u} onChange={(e) => U(e.target.value)} />
            )}
          </label>
          <label>
            Password
            <input
              type="password"
              autoComplete="current-password"
              value={pass}
              onChange={(e) => P(e.target.value)}
              placeholder={opts?.demo ? "Enter deployment demo password" : ""}
            />
          </label>
          {error && <p className="notice error">{error}</p>}
          <button className="primary" disabled={busy}>
            {busy ? "Signing in…" : "Enter workspace"} <Icon name="arrow" />
          </button>
        </form>
        <small>
          {opts?.demo
            ? "Synthetic industrial demo · password configured by operator"
            : "Local industrial workspace"}
        </small>
      </div>
    </div>
  );
}
function App() {
  const [u, U] = useState<Row | null | undefined>(undefined);
  useEffect(() => {
    api("/auth/me")
      .then((s) => {
        setToken(s.csrf);
        U(s.user);
      })
      .catch(() => U(null));
  }, []);
  if (u === undefined)
    return (
      <div className="load">
        <Logo />
      </div>
    );
  return u ? (
    <Console
      user={u}
      logout={async () => {
        await api("/auth/logout", "POST");
        U(null);
        setToken("");
      }}
    />
  ) : (
    <Login on={U} />
  );
}
function Console({ user, logout }: { user: Row; logout: () => Promise<void> }) {
  const [page, Page] = useState(currentPage),
    [mobile, Menu] = useState(false),
    [rev, R] = useState(0),
    [busy, Busy] = useState(false),
    [msg, Msg] = useState(""),
    [error, Err] = useState(false),
    [id, Id] = useState(""),
    [site, S] = useState("nile"),
    [flat, F] = useState(false);
  const [arch, ae] = useLoad("/architecture", rev),
    [net, ne] = useLoad("/network", rev),
    [lots] = useLoad("/lots", rev),
    [history] = useLoad("/runs", rev);
  const chosen = history?.some((h: Row) => h.id === id)
    ? id
    : history?.[0]?.id || "";
  const [run] = useLoad(chosen ? "/runs/" + chosen : "", rev);
  const [events] = useLoad(page === "Audit trail" ? "/audit" : "", rev),
    [outcomes] = useLoad(page === "Memory & learning" ? "/outcomes" : "", rev);
  const [tw] = useLoad(
    page === "Factory twin" && net
      ? "/twins/" +
          (net.nodes.find((s: Row) => s.id === site)?.id || net.nodes[0]?.id)
      : "",
    rev,
  );
  useEffect(() => {
    const h = () => {
      Page(currentPage());
      Menu(false);
      Msg("");
    };
    window.addEventListener("hashchange", h);
    return () => window.removeEventListener("hashchange", h);
  }, []);
  function nav(p: string) {
    window.location.hash = slug(p);
    Page(p);
    Menu(false);
    Msg("");
    window.scrollTo(0, 0);
  }
  async function act(fn: () => Promise<unknown>, ok: string) {
    if (busy) return;
    Busy(true);
    Msg("");
    try {
      await fn();
      Msg(ok);
      Err(false);
      R((x) => x + 1);
    } catch (e) {
      Msg((e as Error).message);
      Err(true);
    } finally {
      Busy(false);
    }
  }
  const result = run?.data.result,
    plan = result?.plan,
    sites = net?.nodes || [],
    lotrows = lots || [],
    gates = run?.data.gates || [],
    stats = arch?.inventory;
  const [passport, PickPassport] = useState(""),
    [twinAsset, TwinAsset] = useState(""),
    [comparison, Compare] = useState("");
  const [other] = useLoad(comparison ? "/runs/" + comparison : "", rev);
  const activeSite = sites.find((s: Row) => s.id === site) || sites[0];
  const scenNames: Record<string, string> = {
    nominal: "Nominal exchange",
    "carbon-budget": "Carbon budget",
    "sorter-disruption": "Sorter disruption",
    "infeasible-carbon-budget": "Tight carbon budget",
  };
  const cost = plan ? fmt(plan.cost_EGP) : "—",
    fp = plan ? fmt(plan.kgCO2e) : "—";
  const st = [
    {
      label: "Material recovered",
      value: plan ? fmt(plan.recovered_output_t) + " t" : "—",
      note: "Accepted dry output",
      icon: "layers",
    },
    {
      label: "External cost",
      value: cost,
      note: "EGP · selected plan",
      icon: "chart",
    },
    {
      label: "Avoided emissions",
      value: plan ? fmt(plan.avoided_kgCO2e_vs_virgin) : "—",
      note: "kg CO₂e vs virgin baseline",
      icon: "leaf",
    },
    {
      label: "Participating sites",
      value: String(sites.length),
      note: "Visible in your scope",
      icon: "factory",
    },
  ];
  const routeNet = useMemo(() => {
    if (!net || !run?.data.result.plan) return null;
    const allot = run.data.result.plan.allocations as Row[];
    return {
      ...net,
      edges: net.edges
        .filter(
          (e: Row) =>
            e.kind !== "assay" &&
            allot.some((a) => a.option.startsWith(e.lot + "-")),
        )
        .map((e: Row) => ({
          ...e,
          tonnes: allot
            .filter((a) => a.option.startsWith(e.lot + "-"))
            .reduce(
              (t, a) => t + (e.kind === "recovered" ? a.output_t : a.input_t),
              0,
            ),
        })),
    };
  }, [net, run]);
  const mapPanel = net && (
    <Panel
      title="Industrial network"
      tools={
        <div className="seg">
          <button className={!flat ? "on" : ""} onClick={() => F(false)}>
            3D
          </button>
          <button className={flat ? "on" : ""} onClick={() => F(true)}>
            2D
          </button>
        </div>
      }
    >
      <Network network={net} select={S} selected={activeSite?.id} flat={flat} />
      <div className="cardfoot">
        <span className="dot" /> Scoped exchange{" "}
        <span className="push">{net.edges.length} authorized pathways</span>
      </div>
    </Panel>
  );
  const picker = (
    <select
      aria-label="Selected run"
      value={chosen}
      onChange={(e) => Id(e.target.value)}
    >
      {(history || []).map((h: Row) => (
        <option value={h.id} key={h.id}>
          {scenNames[h.scenario] || h.scenario} · {h.id.slice(0, 6)}
        </option>
      ))}
    </select>
  );
  function runTable() {
    return (
      <Table
        heads={["Scenario", "Solver", "External cost", "Footprint", "Decision"]}
        rows={(history || []).map((h: Row) => [
          <button
            className="link"
            onClick={() => {
              Id(h.id);
              nav("Decision desk");
            }}
          >
            {scenNames[h.scenario] || h.scenario}
          </button>,
          <Pill v={h.status} />,
          h.cost == null ? "—" : fmt(h.cost) + " EGP",
          h.carbon == null ? "—" : fmt(h.carbon) + " kg",
          <Pill v={h.state} />,
        ])}
      />
    );
  }
  function gateTable() {
    return (
      <Table
        heads={["Pathway", "Lot", "Stage", "Gate", "Reason"]}
        rows={gates.map((g: Row) => [
          g.option,
          g.lot,
          g.stage,
          <Pill v={g.verdict} />,
          g.reason,
        ])}
      />
    );
  }
  function certificate() {
    return act(
      async () =>
        download(
          "ECOLOOP-certificate-" + chosen.slice(0, 8) + ".json",
          await api("/runs/" + chosen + "/certificate"),
        ),
      "Certificate downloaded",
    );
  }
  let view: React.ReactNode = null;
  if (!net || !arch) {
    view = <p className="empty">{ae || ne || "Opening scoped workspace…"}</p>;
  } else
    switch (page) {
      case "Command center":
        view = (
          <>
            <Stats items={st} />
            <div className="two rightsmall">
              {mapPanel}
              <Panel
                title="Selected plan"
                tools={result ? <Pill v={result.status} /> : null}
              >
                <div className="detail sideplan">
                  <span className="eyebrow">TEXTILE EXCHANGE</span>
                  <h3>
                    {run ? scenNames[run.data.scenario.id] : "No exchange run"}
                  </h3>
                  <p>
                    {plan
                      ? fmt(plan.delivered_t) +
                        " dry tonnes delivered to the buyer."
                      : "Open the scenario lab to evaluate a plan."}
                  </p>
                  {plan && (
                    <>
                      <div className="line">
                        System saving<b>EGP {fmt(plan.net_saving_EGP)}</b>
                      </div>
                      <div className="line">
                        Buyer benefit<b>EGP {fmt(plan.buyer_gain_EGP)}</b>
                      </div>
                      <div className="line">
                        Supplier benefit<b>EGP {fmt(plan.supplier_gain_EGP)}</b>
                      </div>
                      <div className="line">
                        Optimality gap<b>{fmt(result.relative_gap * 100)}%</b>
                      </div>
                    </>
                  )}
                  <button
                    className="outline"
                    onClick={() => nav("Scenario lab")}
                  >
                    Open scenario lab <Icon name="arrow" />
                  </button>
                </div>
              </Panel>
            </div>
            <div className="two">
              <Panel
                title="Candidate screening"
                tools={
                  <button
                    className="link"
                    onClick={() => nav("Match explorer")}
                  >
                    View all →
                  </button>
                }
              >
                <Table
                  heads={["Candidate", "Stage", "Verdict"]}
                  rows={gates
                    .slice(0, 4)
                    .map((g: Row) => [
                      g.option,
                      g.stage,
                      <Pill v={g.verdict} />,
                    ])}
                />
              </Panel>
              <Panel title="Plan against baseline">
                {plan ? (
                  <MetricBars
                    p={plan}
                    b={run.data.baseline}
                    d={run.data.demand_t}
                  />
                ) : (
                  <p className="empty">Select a feasible plan.</p>
                )}
              </Panel>
            </div>
          </>
        );
        break;
      case "Industrial network":
        view = (
          <div className="two rightsmall">
            {mapPanel}
            <Panel title="Site inspector">
              <div className="detail">
                <label>
                  Visible site
                  <select
                    value={activeSite?.id}
                    onChange={(e) => S(e.target.value)}
                  >
                    {sites.map((s: Row) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
                {activeSite && (
                  <>
                    <h3>{activeSite.name}</h3>
                    <p>
                      {activeSite.kind} · {activeSite.data.sector}
                    </p>
                    <div className="line">
                      Material lots
                      <b>
                        {
                          lotrows.filter((l: Row) => l.site === activeSite.id)
                            .length
                        }
                      </b>
                    </div>
                    <div className="line">
                      Authorized lanes
                      <b>
                        {
                          net.edges.filter(
                            (e: Row) =>
                              e.source === activeSite.id ||
                              e.target === activeSite.id,
                          ).length
                        }
                      </b>
                    </div>
                    <button onClick={() => nav("Factory twin")}>
                      Open factory twin
                    </button>
                  </>
                )}
              </div>
            </Panel>
          </div>
        );
        break;
      case "Factory twin":
        view = (
          <>
            <div className="toolbar">
              <label>
                Facility
                <select
                  value={activeSite?.id}
                  onChange={(e) => S(e.target.value)}
                >
                  {sites.map((s: Row) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="two">
              <Panel
                title={activeSite?.name || "Factory"}
                tools={
                  <button onClick={() => F(!flat)}>{flat ? "3D" : "2D"}</button>
                }
              >
                {tw && (
                  <Network
                    network={tw}
                    select={TwinAsset}
                    selected={twinAsset}
                    flat={flat}
                  />
                )}
              </Panel>
              <Panel title="Material and equipment">
                <div className="detail">
                  <p>{tw?.visibility}</p>
                  {tw?.nodes.some((n: Row) => n.id === twinAsset) && (
                    <div className="line">
                      Selected asset
                      <b>
                        {tw.nodes.find((n: Row) => n.id === twinAsset).name}
                      </b>
                    </div>
                  )}
                  {tw?.nodes.map((n: Row) => (
                    <div className="line" key={n.id}>
                      {n.name}
                      <em>{n.kind}</em>
                    </div>
                  ))}
                </div>
              </Panel>
            </div>
          </>
        );
        break;
      case "Site directory":
        view = (
          <>
            <Panel title="Industrial entities">
              <Table
                heads={["Site", "Role", "Sector", "Visibility"]}
                rows={sites.map((s: Row) => [
                  <button
                    className="link"
                    onClick={() => {
                      S(s.id);
                      nav("Factory twin");
                    }}
                  >
                    {s.name}
                  </button>,
                  s.kind,
                  s.data.sector,
                  s.owned ? "Your factory" : "Network profile",
                ])}
              />
            </Panel>
            {["steward", "engineer"].includes(user.role) && (
              <Panel title="Register a private site">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const d = new FormData(e.currentTarget);
                    act(
                      () => api("/sites", "POST", Object.fromEntries(d)),
                      "Private site registered",
                    );
                  }}
                >
                  <div className="formrow">
                    <label>
                      Site ID
                      <input
                        name="site_id"
                        required
                        pattern="[a-z0-9_-]{2,40}"
                      />
                    </label>
                    <label>
                      Name
                      <input name="name" required />
                    </label>
                    <label>
                      Function
                      <select name="kind">
                        {[
                          "supplier",
                          "buyer",
                          "processor",
                          "carrier",
                          "laboratory",
                          "warehouse",
                        ].map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <button>Register</button>
                </form>
              </Panel>
            )}
          </>
        );
        break;
      case "Material passports":
      case "Sharing controls":
        view = (
          <>
            <Panel
              title={
                page === "Material passports"
                  ? "Lot passports"
                  : "Owner-controlled publication"
              }
            >
              <Table
                heads={[
                  "Lot",
                  "Material",
                  "Available",
                  "Cotton fraction",
                  "Visibility",
                  "Evidence",
                  ...(page === "Sharing controls" ? ["Owner action"] : []),
                ]}
                rows={lotrows.map((l: Row) => [
                  <button className="link" onClick={() => PickPassport(l.id)}>
                    {l.id}
                  </button>,
                  l.material,
                  fmt(l.available_t) + " t",
                  l.cotton
                    ? l.cotton.map((x: number) => fmt(x * 100)).join("–") + "%"
                    : "—",
                  <Pill v={l.shared ? "published" : "private"} />,
                  l.assayed ? "Lot assay" : "Awaiting assay",
                  ...(page === "Sharing controls"
                    ? [
                        l.owner_view && user.role === "steward" ? (
                          <button
                            onClick={() =>
                              act(
                                () =>
                                  api("/lots/" + l.id + "/grant", "PUT", {
                                    active: !l.shared,
                                    version: l.version,
                                  }),
                                l.shared
                                  ? "Grant withdrawn. Prior scoped plans invalidated."
                                  : "Published to scoped exchange",
                              )
                            }
                          >
                            {l.shared ? "Withdraw" : "Publish"}
                          </button>
                        ) : (
                          "Owner only"
                        ),
                      ]
                    : []),
                ])}
              />
            </Panel>
            {passport && lotrows.some((l: Row) => l.id === passport) && (
              <Passport id={passport} rev={rev} />
            )}{" "}
            {page === "Material passports" &&
              sites.some((s: Row) => s.owned) && (
                <Panel title="Create a private lot">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      let d = new FormData(e.currentTarget);
                      act(
                        () =>
                          api("/lots", "POST", {
                            lot_id: d.get("lot_id"),
                            site: d.get("site"),
                            material: d.get("material"),
                            available_t: Number(d.get("available_t")),
                            valid_until: d.get("expiry"),
                          }),
                        "Private lot created",
                      );
                    }}
                  >
                    <div className="formrow">
                      <label>
                        Lot ID
                        <input name="lot_id" required />
                      </label>
                      <label>
                        Factory
                        <select name="site">
                          {sites
                            .filter((s: Row) => s.owned)
                            .map((s: Row) => (
                              <option key={s.id} value={s.id}>
                                {s.name}
                              </option>
                            ))}
                        </select>
                      </label>
                      <label>
                        Material
                        <input name="material" required />
                      </label>
                      <label>
                        Stock (t)
                        <input
                          name="available_t"
                          type="number"
                          step="any"
                          min="0"
                          required
                        />
                      </label>
                    </div>
                    <label>
                      Validity end
                      <input
                        name="expiry"
                        defaultValue="2026-12-10T00:00:00Z"
                      />
                    </label>
                    <button>Create lot</button>
                  </form>
                </Panel>
              )}
          </>
        );
        break;
      case "Opportunity discovery":
        view = (
          <Market
            sites={sites}
            lots={lotrows}
            role={user.role}
            rev={rev}
            act={act}
          />
        );
        break;
      case "System settings":
        view = <Settings rev={rev} />;
        break;
      case "Data intake":
      case "Quality review":
        view = (
          <Intake
            review={page === "Quality review"}
            sites={sites}
            rev={rev}
            act={act}
            lots={lotrows}
            role={user.role}
          />
        );
        break;
      case "Match explorer":
        view = (
          <Panel title="Gate decisions" tools={picker}>
            {gateTable()}
          </Panel>
        );
        break;
      case "Logistics":
        view = (
          <>
            <div className="two">
              <Panel
                title="Allocated transport lanes"
                tools={
                  <button onClick={() => F(!flat)}>{flat ? "3D" : "2D"}</button>
                }
              >
                {routeNet ? (
                  <Network
                    network={routeNet}
                    select={S}
                    flat={flat}
                    selected={site}
                  />
                ) : (
                  <p className="empty">
                    Select a feasible plan to see booked flows.
                  </p>
                )}
              </Panel>
              <Panel title="Booked trips" tools={picker}>
                <Table
                  heads={["Lane", "Input", "Output", "Trips"]}
                  rows={(plan?.allocations || []).map((x: Row) => [
                    x.option,
                    fmt(x.input_t) + " t",
                    fmt(x.output_t) + " t",
                    x.trips,
                  ])}
                />
                <div className="cardfoot">
                  Prebooked lanes · synthetic transport terms
                </div>
              </Panel>
            </div>
          </>
        );
        break;
      case "Scenario lab":
        view = (
          <>
            <div className="two">
              <Panel title="Run a scenario">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const d = new FormData(e.currentTarget);
                    const req: Row = { scenario: d.get("scenario") };
                    for (let k of ["carbon", "sorter", "quantity"]) {
                      if (d.get(k) !== "") req[k] = Number(d.get(k));
                    }
                    act(async () => {
                      const v = await queued("optimization", req);
                      Id(v.id);
                    }, "Optimization completed");
                  }}
                >
                  <label>
                    Scenario
                    <select name="scenario" aria-label="Scenario">
                      {Object.entries(scenNames).map(([k, v]) => (
                        <option value={k} key={k}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="formrow">
                    <label>
                      Demand (t)
                      <input
                        type="number"
                        step="any"
                        name="quantity"
                        min=".01"
                        placeholder="10"
                      />
                    </label>
                    <label>
                      Carbon cap (kg)
                      <input
                        name="carbon"
                        type="number"
                        min="0"
                        step="any"
                        placeholder="Scenario default"
                      />
                    </label>
                    <label>
                      Sorter capacity (t)
                      <input
                        name="sorter"
                        type="number"
                        min="0"
                        step="any"
                        placeholder="Scenario default"
                      />
                    </label>
                  </div>
                  <button
                    className="primary"
                    disabled={busy || user.role !== "planner"}
                  >
                    Run optimization <Icon name="play" />
                  </button>
                  {user.role !== "planner" && (
                    <small>The planner account can start optimization.</small>
                  )}
                </form>
              </Panel>
              <Panel title="Optimization result">
                {result ? (
                  <div className="detail">
                    <Pill v={result.status} />
                    <h3>{plan ? "EGP " + cost : "No feasible allocation"}</h3>
                    <small>{scenNames[run.data.scenario.id]}</small>
                    <p>{result.native_status}</p>
                    {plan && (
                      <>
                        <div className="line">
                          Footprint<b>{fp} kg CO₂e</b>
                        </div>
                        <div className="line">
                          Best bound<b>{fmt(result.best_bound)} EGP</b>
                        </div>
                        <button onClick={certificate}>
                          Download certificate
                        </button>
                      </>
                    )}
                  </div>
                ) : (
                  <p className="empty">
                    Run a scenario to inspect the solution.
                  </p>
                )}
              </Panel>
            </div>
            <Panel title="Scenario history">{runTable()}</Panel>
            {plan && history?.length > 1 && (
              <Panel title="Compare runs">
                <div className="pad">
                  <label>
                    Comparison run
                    <select
                      aria-label="Comparison run"
                      value={comparison}
                      onChange={(e) => Compare(e.target.value)}
                    >
                      <option value="">Select a second run</option>
                      {history
                        .filter((h: Row) => h.id !== chosen)
                        .map((h: Row) => (
                          <option key={h.id} value={h.id}>
                            {scenNames[h.scenario]} · {h.id.slice(0, 6)}
                          </option>
                        ))}
                    </select>
                  </label>
                </div>
                {other && comparison !== chosen && (
                  <Table
                    heads={["Metric", "Selected run", "Comparison run"]}
                    rows={[
                      [
                        "Cost (EGP)",
                        cost,
                        fmt(other.data.result.plan?.cost_EGP),
                      ],
                      [
                        "Footprint (kg CO₂e)",
                        fp,
                        fmt(other.data.result.plan?.kgCO2e),
                      ],
                      [
                        "Delivered (t)",
                        fmt(plan.delivered_t),
                        fmt(other.data.result.plan?.delivered_t),
                      ],
                      ["Solver", result.status, other.data.result.status],
                    ]}
                  />
                )}
              </Panel>
            )}
          </>
        );
        break;
      case "Decision desk":
        view = (
          <>
            <div className="toolbar">{picker}</div>
            <div className="two">
              <Panel title="Decision certificate">
                {plan ? (
                  <div className="detail">
                    <Pill v={run.state} />
                    <h3>{scenNames[run.data.scenario.id]}</h3>
                    <small>Instance SHA-256</small>
                    <code className="break">{result.instance_hash}</code>
                    <div className="buttons">
                      <button onClick={certificate}>
                        Download certificate
                      </button>
                      {user.role === "approver" &&
                        run.state === "proposed" &&
                        ["approve", "decline"].map((d) => (
                          <button
                            key={d}
                            onClick={() =>
                              act(
                                () =>
                                  api("/runs/" + chosen + "/decision", "POST", {
                                    decision: d,
                                  }),
                                "Decision recorded",
                              )
                            }
                          >
                            {d === "approve" ? "Approve plan" : "Decline"}
                          </button>
                        ))}
                    </div>
                  </div>
                ) : (
                  <p className="empty">
                    A verified feasible result is required.
                  </p>
                )}
              </Panel>
              <Panel title="Verification evidence">
                <div className="detail">
                  {(
                    run?.data.trace.find((t: Row) => t.node === "H09")?.payload
                      .evidence_sections || []
                  ).map((t: Row) => (
                    <div className="evidence" key={t.kind}>
                      <div>
                        <b>{t.kind}</b>
                        <Pill v={t.status} />
                      </div>
                      <p>{t.detail}</p>
                    </div>
                  ))}
                </div>
              </Panel>
            </div>
          </>
        );
        break;
      case "Impact analysis":
        view = (
          <>
            {plan ? (
              <>
                <Stats items={st} />
                <div className="two">
                  <Panel title="Plan against virgin baseline" tools={picker}>
                    <MetricBars
                      p={plan}
                      b={run.data.baseline}
                      d={run.data.demand_t}
                    />
                  </Panel>
                  <Panel title="Mass balance">
                    <Table
                      heads={["Flow", "Dry mass"]}
                      rows={[
                        ["Delivered", fmt(plan.delivered_t) + " t"],
                        [
                          "Recovered output",
                          fmt(plan.recovered_output_t) + " t",
                        ],
                        ["Virgin fallback", fmt(plan.virgin_t) + " t"],
                        ["Sorting residue", fmt(plan.sort_residue_t) + " t"],
                      ]}
                    />
                  </Panel>
                </div>
              </>
            ) : (
              <Panel title="Selected plan" tools={picker}>
                <p className="empty">Choose a feasible run to view impact.</p>
              </Panel>
            )}
          </>
        );
        break;
      case "Memory & learning":
        view = (
          <>
            <Panel title="Verified outcomes">
              <Table
                heads={["Run", "Delivered", "Actual cost", "Training grant"]}
                rows={(outcomes || []).map((r: Row) => [
                  r.run.slice(0, 10),
                  fmt(r.data.delivered_t) + " t",
                  fmt(r.data.actual_cost) + " EGP",
                  r.data.training_opt_in ? "Granted" : "Private",
                ])}
              />
            </Panel>
            {user.role === "approver" && (
              <Panel title="Record an approved outcome">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const d = new FormData(e.currentTarget);
                    act(
                      () =>
                        api("/runs/" + chosen + "/outcomes", "POST", {
                          delivered_t: Number(d.get("delivered")),
                          actual_cost: Number(d.get("cost")),
                          verification_ref: d.get("ref"),
                          training_opt_in: d.get("train") === "on",
                        }),
                      "Verified outcome recorded",
                    );
                  }}
                >
                  {picker}
                  <div className="formrow">
                    <label>
                      Delivered (t)
                      <input
                        name="delivered"
                        type="number"
                        min="0"
                        step="any"
                        required
                      />
                    </label>
                    <label>
                      Actual cost (EGP)
                      <input
                        type="number"
                        min="0"
                        step="any"
                        name="cost"
                        required
                      />
                    </label>
                    <label>
                      Verification reference
                      <input name="ref" required />
                    </label>
                  </div>
                  <label className="checkbox">
                    <input type="checkbox" name="train" />
                    Grant training rights for this observation
                  </label>
                  <button disabled={run?.state !== "approved"}>
                    Record outcome
                  </button>
                </form>
              </Panel>
            )}
          </>
        );
        break;
      case "Architecture explorer":
        view = <Architecture arch={arch} />;
        break;
      case "Workflow operations":
        view = <Operations arch={arch} rev={rev} act={act} role={user.role} />;
        break;
      case "Contract catalog":
        view = <Contracts arch={arch} />;
        break;
      case "Model registry":
        view = <Models rev={rev} role={user.role} act={act} />;
        break;
      case "Solver center":
        view = <Solvers role={user.role} act={act} />;
        break;
      case "Audit trail":
        view = (
          <Panel title="Scoped activity">
            <Table
              heads={["Time (UTC)", "Actor", "Action", "Target"]}
              rows={(events || []).map((a: Row) => [
                a.created.slice(0, 19),
                a.actor,
                a.action,
                a.target,
              ])}
            />
          </Panel>
        );
        break;
    }
  return (
    <div className="shell">
      <aside className={mobile ? "show" : ""}>
        <Logo />
        <div className="nav">
          {Object.entries(groups).map(([group, items]) => (
            <div key={group}>
              <small>{group}</small>
              {items.map(([p, i]) => (
                <a
                  href={"#" + slug(p)}
                  onClick={() => {
                    if (page === p) Menu(false);
                  }}
                  className={page === p ? "active" : ""}
                  key={p}
                >
                  <Icon name={i} />
                  {p}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="profile">
          <span>{user.id.slice(0, 2).toUpperCase()}</span>
          <div>
            <b>{user.id}</b>
            <small>{user.owner}</small>
          </div>
          <button onClick={logout} aria-label="Sign out" title="Sign out">
            ↗
          </button>
        </div>
      </aside>
      <main>
        <header>
          <button className="mobilemenu" onClick={() => Menu(!mobile)}>
            ☰
          </button>
          <span className="crumb">
            Workspace <i>/</i> {page}
          </span>
          <span className="push indicator">
            <span className="dot" />
            Local runtime
          </span>
        </header>
        <div className="content">
          <div className="pagehead">
            <div>
              <div className="eyebrow">
                {Object.keys(groups).find((k) =>
                  groups[k].some((x) => x[0] === page),
                )}
              </div>
              <h1>{page}</h1>
            </div>
            <span className="replay">
              {net?.as_of?.startsWith("2026-12-09")
                ? "09 DEC 2026 · SYNTHETIC REPLAY"
                : user.role}
            </span>
          </div>
          {msg && (
            <div role="status" className={"notice " + (error ? "error" : "")}>
              {msg}
              <button onClick={() => Msg("")} aria-label="Dismiss">
                <Icon name="close" size={14} />
              </button>
            </div>
          )}
          {busy && <div className="working">Processing…</div>}
          {view}
        </div>
        <footer>
          ECOLOOP NEXUS{" "}
          <span>
            {stats
              ? stats.maps + " maps · " + stats.components + " components"
              : "Local control center"}
          </span>
        </footer>
      </main>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);

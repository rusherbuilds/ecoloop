import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Row } from "../api";

import { title, status } from "./catalog";
import type { Scope } from "./context";
import "./workflow.css";

const number = (n: number) => String(n).padStart(2, "0");
const kinds: Record<string, [string, string, string]> = {
  input: ["مصدر", "#68ccff", "M4 3h11l4 4v14H4z M14 3v6h5 M8 13h7 M8 17h5"],
  software: [
    "معالجة",
    "#48e3cf",
    "M5 4v5m0 4v7m7-16v10m0 4v2m7-16v2m0 4v10 M2 9h6v4H2z M9 14h6v4H9z M16 6h6v4h-6z",
  ],
  memory: [
    "ذاكرة",
    "#8eaeff",
    "M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0 M3 6v12a9 3 0 0 0 18 0V6 M3 12a9 3 0 0 0 18 0",
  ],
  model: ["نموذج", "#c5a2ff", "M3 17l6-7 5 3 7-9 M15 4h6v6 M3 21h18"],
  neural: [
    "شبكة عصبية",
    "#d19bff",
    "M5 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M5 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M23 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M23 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M5 6l5 5m-5 7l5-5m4-2l5-5m-5 7l5 5",
  ],
  solver: ["تحسين رياضي", "#ffc168", "M19 7V4H5l8 8-8 8h14v-3"],
  gate: ["تحقّق", "#ff8f99", "M12 2l9 4v5q0 7-9 11-9-4-9-11V6z M8 12l3 3 5-6"],
};
// Match the side labels to the work performed by the most common processing steps.
const symbols: Record<string, string> = {
  A01: "M3 4h18v16H3z M3 9h18 M9 9v11 M3 14h18",
  N01: "M3 7h17l-4-4m4 4-4 4 M21 17H4l4-4m-4 4 4 4",
  N02: "M2 15L15 2l7 7L9 22z M6 11l3 3m0-6 2 2m1-5 3 3",
  N03: "M10 8l3-3a5 5 0 1 1 7 7l-4 4 M14 16l-3 3a5 5 0 1 1-7-7l4-4 M8 16l8-8",
  I05: "M3 21V3m0 18h19 M8 17v-6m5 6V7m5 10V4",
  O02: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6",
  O15: "M2 6h12v11H7m-5-1V6m12 4h5l3 4v3h-1m-7 0h3 M7 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M21 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  G01: "M5 3h10l4 4v14H5z M9 10h6 M9 14h6 M9 18h3",
  P02: "M4 3h16v18H4z M12 8a3 3 0 1 1 0 6 3 3 0 1 1 0-6 M10 14l-1 4 3-1 3 1-1-4",
};

export function Workflow({
  context,
  select,
  expand,
}: {
  context: Scope;
  select: (id: string) => void;
  expand: () => void;
}) {
  const { view, nodes } = context;
  const [graph, setGraph] = useState<Row>();
  const [failed, setFailed] = useState(false);
  const [stage, seek] = useState(0);
  const [play, setPlay] = useState(false);
  const [point, highlight] = useState("");
  const [edge, inspect] = useState<Row>();
  const [width, setWidth] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const steps = graph?.columns.length || 0;
  const minScale = width >= 890 ? 0.71 : width < 620 ? 0.94 : 0.83;
  const scale = graph
    ? Math.max(
        minScale,
        Math.min(
          1.16,
          width / graph.width,
          Math.max(0.86, (window.innerHeight - 407) / graph.height),
        ),
      )
    : 1;
  const tile = graph?.dimensions;
  useEffect(() => {
    let live = true;
    import("../graph/layout")
      .then(({ inlineWorkflow }) => inlineWorkflow(view, nodes))
      .then((g) => {
        if (live) setGraph(g);
      })
      .catch(() => {
        if (live) setFailed(true);
      });
    return () => {
      live = false;
    };
  }, [context]);
  useLayoutEffect(() => {
    const el = frame.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    measure();
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!play) return;
    const timer = setTimeout(() => {
      if (stage === steps) setPlay(false);
      else seek(stage + 1);
    }, 1800);
    return () => clearTimeout(timer);
  }, [stage, play, steps]);
  useLayoutEffect(() => {
    const el = frame.current;
    if (!graph || !el || el.scrollWidth <= el.clientWidth) return;
    // Only scroll the inner canvas. A phase change must never jump the whole article.
    const x = stage
      ? (graph.columns[stage - 1] + tile.w / 2) * scale -
        el.scrollWidth +
        el.clientWidth / 2
      : 0;
    el.scrollTo({
      left: x,
      behavior:
        stage && !matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "smooth"
          : "instant",
    });
  }, [graph, scale, stage, width]);
  function focus(i: number) {
    setPlay(false);
    seek(i);
    highlight("");
    inspect(undefined);
  }
  const boxes: Row[] = graph?.boxes || [];
  const paths: Row[] = graph?.paths || [];
  const current = boxes.filter((n) => n.step === stage);
  const group = new Set(current.map((n) => n.id));
  const linked = (e: Row) =>
    edge
      ? edge === e
      : point
        ? e.from === point || e.to === point
        : stage > 0 && (group.has(e.to) || group.has(e.from));
  const neighbors = new Set(
    paths.filter(linked).flatMap((e) => [e.from, e.to]),
  );
  const active = !!(edge || point || stage);
  const hover = boxes.find((n) => n.id === point);
  const hasReturn = paths.some((e) => e.feedback);
  return (
    <div
      className="wf"
      role="region"
      aria-label={"تسلسل مسار العمل " + view.workflow_id}
      data-workflow={view.workflow_id}
    >
      <div className="wfHead">
        <div className="wfHeading">
          <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
            <path
              d="M2 3h7v6H2z M15 15h7v6h-7z M5.5 9v5q0 4 4 4H15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            />
          </svg>
          <strong>تسلسل العمل</strong>
          <small>
            {nodes.length} عقدة　·　{view.edges.length} وصلة
          </small>
        </div>
        <div className="wfActions">
          <button
            className="wfPlay"
            disabled={!graph}
            onClick={() => {
              if (!play) {
                highlight("");
                inspect(undefined);
                if (!stage || stage === steps) seek(1);
                frame.current
                  ?.closest(".wf")
                  ?.scrollIntoView({
                    block: "nearest",
                    behavior: matchMedia("(prefers-reduced-motion: reduce)")
                      .matches
                      ? "instant"
                      : "smooth",
                  });
              }
              setPlay(!play);
            }}
          >
            {play
              ? "Ⅱ　إيقاف مؤقت"
              : stage && stage < steps
                ? "▶　متابعة"
                : "▶　تتبّع المسار"}
          </button>
          <button
            aria-label="الخطوة السابقة"
            disabled={stage < 2}
            onClick={() => focus(stage - 1)}
          >
            →
          </button>
          <button
            aria-label="الخطوة التالية"
            disabled={stage >= steps}
            onClick={() => focus(stage + 1)}
          >
            ←
          </button>
          <button disabled={!stage} onClick={() => focus(0)}>
            الكل
          </button>
        </div>
      </div>
      <div
        className="wfFrame"
        dir="rtl"
        ref={frame}
        aria-busy={!graph && !failed}
        onMouseLeave={() => {
          highlight("");
          inspect(undefined);
        }}
      >
        {failed ? (
          <button onClick={expand}>
            تعذّر ترتيب المسار هنا. افتح الرسم الموسّع
          </button>
        ) : !graph ? (
          <div className="wfLoading">جارٍ ترتيب العُقد…</div>
        ) : (
          <div
            className="wfWindow"
            dir="ltr"
            style={{
              width: Math.round(graph.width * scale),
              height: Math.ceil(graph.height * scale),
            }}
          >
            <div
              className={graph.wide ? "wfScene wide" : "wfScene"}
              style={{
                width: graph.width,
                height: graph.height,
                transform: "scale(" + scale + ")",
              }}
            >
              {graph.columns.map((x: number, i: number) => (
                <div
                  className={"wfColumn" + (stage === i + 1 ? " chosen" : "")}
                  style={{ left: x, width: tile.w }}
                  key={i}
                >
                  <button
                    aria-label={"الخطوة " + (i + 1)}
                    aria-pressed={stage === i + 1}
                    onClick={() => focus(stage === i + 1 ? 0 : i + 1)}
                  >
                    {number(i + 1)}
                  </button>
                </div>
              ))}
              <svg
                className="wfLinks"
                width={graph.width}
                height={graph.height}
              >
                <defs>
                  {["base", "focus", "back"].map((type) => (
                    <marker
                      key={type}
                      id={"to-" + type}
                      viewBox="0 0 10 10"
                      markerWidth="8"
                      markerHeight="8"
                      refX="9"
                      refY="5"
                      orient="auto"
                      markerUnits="userSpaceOnUse"
                    >
                      <path d="M0 0L10 5L0 10L2 5Z" className={type} />
                    </marker>
                  ))}
                </defs>
                {paths.map((e, i) => {
                  const points = e.points.map(([x, y]: number[], k: number) => [
                    x +
                      (k === 0
                        ? tile.inset
                        : k === e.points.length - 1
                          ? -tile.inset
                          : 0),
                    y,
                  ]);
                  // Extend the shape to the actual sockets, including short orthogonal bends.
                  if (tile.inset) {
                    points.splice(1, 0, e.points[0]);
                    points.splice(-1, 0, e.points.at(-1));
                  }
                  const line = points
                    .map((p: number[]) => p.join(","))
                    .join(" ");
                  const tone = e.feedback
                    ? "back"
                    : linked(e)
                      ? "focus"
                      : "base";
                  return (
                    <g
                      key={i}
                      data-arc={e.from + "-" + e.to}
                      className={active && !linked(e) ? "faint" : ""}
                      onMouseEnter={() => {
                        highlight("");
                        if (!play) inspect(e);
                      }}
                      onMouseLeave={() => inspect(undefined)}
                    >
                      <title>
                        {e.from + " → " + e.to + " · " + e.contract}
                      </title>
                      <polyline
                        points={line}
                        className={"wfLine " + tone}
                        markerEnd={"url(#to-" + tone + ")"}
                      />
                      {linked(e) && !e.feedback && (
                        <polyline className="wfMoving" points={line} />
                      )}
                      <polyline points={line} className="wfHit" />
                    </g>
                  );
                })}
              </svg>
              {boxes.map((n) => {
                const [kind, color, icon] = kinds[n.kind];
                const lit = edge
                  ? [edge.from, edge.to].includes(n.id)
                  : point
                    ? point === n.id
                    : group.has(n.id);
                const incoming = paths.some((e) => e.to === n.id),
                  outgoing = paths.some((e) => e.from === n.id);
                return (
                  <button
                    key={n.id}
                    className={
                      "wfNode" +
                      (lit
                        ? " lit"
                        : active && !neighbors.has(n.id)
                          ? " muted"
                          : "")
                    }
                    style={
                      {
                        left: n.x,
                        top: n.y,
                        "--ink": color,
                        width: tile.w,
                        height: tile.h,
                      } as React.CSSProperties
                    }
                    data-unit={n.id}
                    data-step={n.step}
                    dir="rtl"
                    aria-label={
                      "الخطوة " +
                      n.step +
                      " · " +
                      n.id +
                      " · " +
                      title(n.id) +
                      " · " +
                      kind
                    }
                    onClick={() => {
                      setPlay(false);
                      highlight("");
                      select(n.id);
                    }}
                    onMouseEnter={() => {
                      if (!play) highlight(n.id);
                    }}
                    onMouseLeave={() => highlight("")}
                    onFocus={() => {
                      if (!play) highlight(n.id);
                    }}
                    onBlur={() => highlight("")}
                  >
                    <span className="wfTile">
                      {incoming && <span className="socket inputPort" />}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        width="25"
                        height="25"
                        aria-hidden="true"
                      >
                        <path d={symbols[n.id] || icon} />
                      </svg>
                      <bdi>{n.id}</bdi>
                      {outgoing && <span className="socket outputPort" />}
                    </span>
                    <span className="wfName">{title(n.id)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
      <div className="wfFoot" aria-live="polite">
        {edge ? (
          <>
            <strong>{edge.feedback ? "رجوع" : "نقل البيانات"}</strong>
            <bdi dir="ltr">
              {edge.from} → {edge.to} · {edge.contract}
            </bdi>
          </>
        ) : hover ? (
          <>
            <strong>
              {hover.id}　{title(hover.id)}
            </strong>
            <span>
              {kinds[hover.kind][0]}　·　{status[hover.status] || hover.status}
            </span>
          </>
        ) : stage ? (
          <>
            <strong>
              الخطوة {stage} من {steps}
            </strong>
            <span>{current.map((n) => title(n.id)).join("　·　")}</span>
          </>
        ) : (
          <>
            <span>
              ابدأ من اليمين. العُقد تحت نفس الرقم في مرحلة واحدة. اضغط على عقدة
              للتفاصيل.
            </span>
            {hasReturn && <span className="wfLoop">↶　سهم متقطّع للرجوع</span>}
          </>
        )}
      </div>
    </div>
  );
}

import { architecture } from "../overview/context";
import { useState, useEffect, useRef } from "react";
import { Row } from "../api";
import { layout, groups, W, H } from "./layout";
import names from "./names.json";
const types: Row = {
  input: ["مدخل", "#53dafa", "↳"],
  software: ["معالجة", "#40ead0", "⌘"],
  memory: ["ذاكرة", "#73a5ff", "▤"],
  model: ["نموذج", "#be90ff", "◈"],
  neural: ["شبكة عصبية", "#cf89ff", "✧"],
  solver: ["تحسين رياضي", "#ffbf58", "Σ"],
  gate: ["بوابة تحقق", "#ff7888", "◇"],
  macro: ["مرحلة", "#7aeaff", "⬡"],
};
const statuses: Row = {
  unbound: "غير مربوط",
  input: "مصدر",
  handler: "مدمج",
  solver: "محرك متاح",
  model_ready: "جاهز",
  unimplemented: "غير منفذ",
  active: "نشط",
};
const title = (id: string) => (names as Row)[id] || id;
import { Asset } from "../overview/Overview";
export default function Graph({
  initial,
  node,
}: {
  initial: string;
  node: string;
}) {
  const pending = useRef(node);
  const [data, set] = useState<Row>(),
    [key, view] = useState(initial),
    [g, draw] = useState<Row>(),
    [id, pick] = useState(""),
    [error, fail] = useState(false);
  const ref = useRef<HTMLDivElement>(null),
    drag = useRef<number[]>();
  const [pose, move] = useState({ x: 0, y: 0, k: 1 });
  function fit(a = g) {
    if (!a || !ref.current) return;
    const { clientWidth: w, clientHeight: h } = ref.current,
      k = Math.min((w - 48) / a.width, (h - 90) / a.height, 1.25);
    move({ x: (w - a.width * k) / 2, y: (h - a.height * k) / 2 - 12, k });
  }
  function zoom(
    r: number,
    x = ref.current!.clientWidth / 2,
    y = ref.current!.clientHeight / 2,
  ) {
    move((p) => {
      const k = Math.max(0.012, Math.min(3, p.k * r));
      return { x: x + ((p.x - x) * k) / p.k, y: y + ((p.y - y) * k) / p.k, k };
    });
  }
  useEffect(() => {
    architecture()
      .then(set)
      .catch(() => fail(true));
  }, []);
  useEffect(() => {
    if (!data) return;
    let live = true;
    pick("");
    draw(undefined);
    layout(data, key)
      .then((a) => {
        if (live) {
          draw(a);
          fit(a);
          const chosen = a.boxes.find((b: Row) => b.id === pending.current);
          if (chosen) {
            focus(chosen);
            pending.current = "";
          }
        }
      })
      .catch(() => fail(true));
    return () => {
      live = false;
    };
  }, [data, key]);
  useEffect(() => {
    const resize = () => fit();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [g]);
  if (error) return <center>تعذر تحميل المعمارية. أعد تحميل الصفحة.</center>;
  if (!data) return <center>جاري قراءة مسارات العمل…</center>;
  const current = g?.boxes.find((n: Row) => n.id === id);
  const links =
    (key === "S0" ? g?.paths : data.edges)?.filter(
      (e: Row) => e.from === id || e.to === id,
    ) || [];
  const near = new Set(links.flatMap((e: Row) => [e.from, e.to]));
  function focus(n: Row) {
    pick(n.id);
    move({
      k: 1,
      x: (ref.current!.clientWidth - 340 - W) / 2 - n.x,
      y: (ref.current!.clientHeight - H) / 2 - n.y,
    });
  }
  return (
    <main>
      <section>
        <div>
          <h2>استكشاف المعمارية</h2>
          <small>
            {data.components.length} مكوّن　/　{data.edges.length} رابط　/　
            {data.views.length} مسار عمل
          </small>
        </div>
        <select
          aria-label="مسار العمل"
          value={key}
          onChange={(e) => view(e.target.value)}
        >
          <option value="all">المعمارية الكاملة</option>
          {Object.entries(groups).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
          {data.views.map((v: Row) => (
            <option key={v.workflow_id} value={v.workflow_id}>
              {v.workflow_id} ·{" "}
              {v.workflow_id === "S0" ? "نظرة عامة" : v.description_ar}
            </option>
          ))}
        </select>
        <button onClick={() => view("all")}>كل المكوّنات</button>
        <select
          aria-label="انتقل إلى عقدة"
          value={id}
          onChange={(e) => {
            const n = g?.boxes.find((a: Row) => a.id === e.target.value);
            if (n) focus(n);
            else pick("");
          }}
        >
          <option value="">انتقل إلى عقدة</option>
          {g?.boxes.map((n: Row) => (
            <option key={n.id} value={n.id}>
              {n.id} · {title(n.id)}
            </option>
          ))}
        </select>
        <small>{g?.boxes.length} عقدة معروضة</small>
      </section>
      <div
        className="stage graph"
        ref={ref}
        dir="ltr"
        onWheel={(e) => {
          const b = e.currentTarget.getBoundingClientRect();
          zoom(e.deltaY > 0 ? 0.86 : 1.16, e.clientX - b.x, e.clientY - b.y);
        }}
        onPointerDown={(e) => {
          if ((e.target as Element).closest("button,aside")) return;
          drag.current = [e.clientX - pose.x, e.clientY - pose.y];
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current)
            move({
              ...pose,
              x: e.clientX - drag.current[0],
              y: e.clientY - drag.current[1],
            });
        }}
        onLostPointerCapture={() => (drag.current = undefined)}
      >
        {!g ? (
          <center>جاري ترتيب العقد…</center>
        ) : (
          <div
            className="world"
            style={{
              transform: `translate(${pose.x}px,${pose.y}px) scale(${pose.k})`,
            }}
          >
            {g.lanes.map((l: Row) => (
              <div
                className="lane"
                key={l.id}
                style={{
                  left: l.x,
                  top: l.y,
                  width: l.width,
                  height: l.height,
                }}
              >
                {(groups as Row)[l.id]}
              </div>
            ))}
            <svg width={g.width} height={g.height}>
              <defs>
                <marker
                  id="arrow"
                  markerWidth="6"
                  markerHeight="6"
                  refX="6"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0 0L6 3L0 6" fill="#56bfce" />
                </marker>
              </defs>
              {g.paths.map((e: Row, i: number) => (
                <polyline
                  key={i}
                  points={e.points.join(" ")}
                  markerEnd="url(#arrow)"
                  strokeDasharray={e.feedback ? "8 5" : undefined}
                  stroke={
                    id === e.from || id === e.to
                      ? "#ffbf58"
                      : e.feedback
                        ? "#ff9575"
                        : "#4190a7"
                  }
                  opacity={!id || [e.from, e.to].includes(id) ? 1 : 0.21}
                  strokeWidth="2"
                  fill="none"
                />
              ))}
            </svg>
            {g.boxes.map((n: Row) => {
              const [type, color, icon] = types[n.kind];
              return (
                <button
                  dir="rtl"
                  key={n.id}
                  className="node"
                  style={{
                    left: n.x,
                    top: n.y,
                    width: W,
                    height: H,
                    borderRightColor: color,
                    opacity: !id || near.has(n.id) || id === n.id ? 1 : 0.4,
                    outline: id === n.id ? "2px solid " + color : "",
                  }}
                  onClick={() => focus(n)}
                >
                  <b style={{ color }}>
                    <span>
                      {icon}　{type}
                    </span>
                    <bdi dir="ltr">
                      {n.step ? String(n.step).padStart(2, "0") + " · " : ""}
                      {n.id}
                    </bdi>
                  </b>
                  <strong>{title(n.id)}</strong>
                  <small>●　{statuses[n.status] || "تجميع بصري"}</small>
                </button>
              );
            })}
          </div>
        )}
        <div className="tools">
          <button onClick={() => zoom(1.25)}>＋</button>
          <small>{Math.round(pose.k * 100)}%</small>
          <button onClick={() => zoom(0.8)}>−</button>
          <button onClick={() => fit()}>احتواء</button>
          <button
            onClick={() => {
              pick("");
              fit();
            }}
          >
            إعادة ضبط
          </button>
        </div>
        {g && current && (
          <aside dir="rtl" onWheel={(e) => e.stopPropagation()}>
            <button onClick={() => pick("")}>×</button>
            <h2>
              {title(id)} · {id}
            </h2>
            <p>
              {types[current.kind][0]} ·{" "}
              {statuses[current.status] || "مرحلة تجميع"}
            </p>
            <p>
              {current.kind !== "macro" && (
                <>
                  تعمل هذه العقدة ضمن مسار{" "}
                  {
                    data.views.find((v: Row) => v.workflow_id === current.map)
                      ?.description_ar
                  }
                  .{" "}
                  {current.contract && (
                    <>
                      عقد البيانات <bdi>{current.contract}</bdi>.
                    </>
                  )}
                </>
              )}
            </p>
            <p>
              {data.views.find((v: Row) => v.workflow_id === current.map)
                ?.summary_ar || g.view?.summary_ar}
            </p>
            {current.kind !== "macro" && <Asset n={current} />}
            {current.component_refs?.map((k: string) => (
              <p key={k}>
                {k} · {title(k)}
              </p>
            ))}
            {["to", "from"].map((field, i) => (
              <div key={field}>
                <h3>{i ? "المخرجات والوجهات" : "المدخلات والاعتماديات"}</h3>
                {links
                  .filter((e: Row) => e[field] === id)
                  .map((e: Row, j: number) => {
                    const k = i ? e.to : e.from,
                      n = g.boxes.find((a: Row) => a.id === k);
                    return (
                      <button
                        className="link"
                        key={j}
                        onClick={() => (n ? focus(n) : view("all"))}
                      >
                        {title(k)} · {k}
                        <small>
                          {e.contract}
                          {!n ? " · فتح الكل" : ""}
                        </small>
                      </button>
                    );
                  })}
              </div>
            ))}
          </aside>
        )}
      </div>
      <footer>
        {g?.view?.summary_ar || "اختر عقدة لتتبّع المدخلات والمخرجات"}
        <span>للاستكشاف فقط</span>
      </footer>
    </main>
  );
}

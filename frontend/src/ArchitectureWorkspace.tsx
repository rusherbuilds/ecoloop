import { useState, useRef, lazy, Suspense } from "react";
import "./nexus.css";
import Overview from "./overview/Overview";
const Graph = lazy(() => import("./graph/Graph"));
const Simulation = lazy(() => import("./simulation/Simulation"));
const City = lazy(() => import("./city/City"));
export default function Workspace() {
  const [mode, set] = useState("overview"),
    [target, seek] = useState({ initial: "all", node: "" });
  const [revision, bump] = useState(0);
  const record = useRef({
    key: "",
    phase: 0,
    position: 0,
    recent: { inner: [] as string[], outer: [] as string[] },
  });
  function open(initial: string, node = "") {
    seek({ initial, node });
    set("graph");
  }
  return (
    <>
      <header>
        <strong dir="ltr">
          <i>⬡</i> ECOLOOP <em>NEXUS</em> <small>2.1</small>
        </strong>
        <nav>
          {[
            ["overview", "استعراض المعمارية"],
            ["simulation", "محاكاة المطابقة"],
            ["city", "مدينة الاتصال الصناعي"],
          ].map(([key, label]) => (
            <button
              key={key}
              className={mode === key ? "active" : ""}
              onClick={() => {
                if (key === "overview") {
                  record.current.key = "";
                  record.current.position = 0;
                  record.current.phase = 0;
                  bump((v) => v + 1);
                }
                set(key);
              }}
            >
              {label}
            </button>
          ))}
        </nav>
        {mode === "graph" ? (
          <button onClick={() => set("overview")}>العودة إلى الدليل</button>
        ) : (
          <span className="live">●　عرض محلي　 /　 برافو ون</span>
        )}
      </header>
      <Suspense fallback={<center>جاري التحميل…</center>}>
        {mode === "overview" ? (
          <Overview key={revision} open={open} record={record} />
        ) : mode === "graph" ? (
          <Graph {...target} />
        ) : mode === "city" ? (
          <City />
        ) : (
          <Simulation explore={() => open("X1")} />
        )}
      </Suspense>
    </>
  );
}

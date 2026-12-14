import { architecture } from "../overview/context";
import { useState, useRef, useEffect } from "react";
import { api, Row, download } from "../api";
import { stages, Stage } from "./replay";
import { viewport } from "./viewport";
import "./console.css";
type Run = { city: Row; result: Row; view: Row; steps: Stage[] };
let pending: Promise<Run> | undefined;
function load() {
  return (pending ??= (async () => {
    const [city, result, registry] = await Promise.all([
      api("/city"),
      api("/city/match", "POST"),
      architecture(),
    ]);
    if (city.snapshot !== result.snapshot) throw Error();
    const view = registry.views.find((v: Row) => v.workflow_id === "X1");
    return { city, result, view, steps: stages(city, result) };
  })().finally(() => (pending = undefined)));
}
export default function Simulation({ explore }: { explore: () => void }) {
  const [data, set] = useState<Run>(),
    [index, seek] = useState(0),
    [playing, play] = useState(true),
    [speed, rate] = useState(1),
    [error, fail] = useState(""),
    [attempt, retry] = useState(0);
  const host = useRef<HTMLDivElement>(null),
    scene = useRef<ReturnType<typeof viewport>>();
  function jump(i: number) {
    seek(i);
    play(false);
  }
  useEffect(() => {
    let live = true;
    load()
      .then((d) => {
        if (live) {
          set(d);
          seek(0);
          play(true);
        }
      })
      .catch(() => {
        if (live) fail("تعذّر تحميل مسار المطابقة أو التحقق من البيانات.");
      });
    return () => {
      live = false;
    };
  }, [attempt]);
  useEffect(() => {
    if (!data || !host.current) return;
    try {
      scene.current = viewport(host.current, data.view, data.steps, jump);
    } catch {
      fail("تعذّر عرض المشهد. يلزم تفعيل WebGL 2.");
    }
    return () => scene.current?.dispose();
  }, [data]);
  useEffect(() => {
    scene.current?.update(index, playing, speed);
    if (!playing || !data) return;
    const timer = setTimeout(() => {
      if (index + 1 < data.steps.length) seek(index + 1);
      else play(false);
    }, 3800 / speed);
    return () => clearTimeout(timer);
  }, [index, playing, speed, data]);
  function fresh() {
    set(undefined);
    fail("");
    retry((a) => a + 1);
  }
  if (error)
    return (
      <center>
        {error} <button onClick={fresh}>إعادة المحاولة</button>
        <button onClick={explore}>استكشاف البنية</button>
      </center>
    );
  if (!data) return <center>جاري تجهيز مسار X1 وحل المطابقة…</center>;
  const { result, view, steps } = data,
    s = steps[index],
    last = index === steps.length - 1,
    win = result.options[result.selected];
  const edges: Row[] = view.edges.filter(
    (e: Row) => s.ids.includes(e.to) && e.from !== "H06",
  );
  const passed = index >= steps.findIndex((t) => t.ids.includes("H00"));
  const solved = steps.slice(0, index + 1).some((t) => t.ids.includes("H02"));
  return (
    <main className="sim">
      <div className="strip">
        <div>
          <small>غرفة العمليات　 /　 X1</small>
          <h2>محاكاة المطابقة الصناعية</h2>
        </div>
        <span>
          {view.ids.length} عقدة　·　{view.edges.length} رابط
        </span>
        <button onClick={fresh}>↻　حل جديد</button>
        <button onClick={explore}>استكشاف المعمارية　←</button>
      </div>
      <div className="cockpit">
        <div className="space">
          <div ref={host} className="holo" dir="ltr" />
          <div className="caption">
            <b>◉　{playing ? "إعادة عرض القرار" : "عرض ثابت"}</b>　/　بيانات
            اصطناعية
          </div>
          <div className="key">
            <span>◆　ذكاء الشبكة</span>　 <strong>◆　بحوث العمليات</strong>　{" "}
            <small>◇　H06 غير مستخدم</small>
          </div>
          <button className="origin" onClick={() => scene.current?.reset()}>
            ⌖　ضبط المنظور
          </button>
        </div>
        <div className="telemetry">
          <div className="split">
            <small>
              المرحلة {index + 1} من {steps.length}
            </small>
            <b dir="ltr">{s.ids.join(" + ")}</b>
          </div>
          <h2>{s.title}</h2>
          <div className="metric">
            <strong>{s.value}</strong> {s.unit}
          </div>
          <p>{s.text}</p>
          <small>
            {s.ids.includes("H02")
              ? "تشغيل فعلي · HiGHS / MILP"
              : s.ids.includes("H07")
                ? "تحقق محلي مستقل"
                : "تمثيل لدور العقدة في المعمارية"}
          </small>
          <hr />
          <div className="split">
            <b>مسارات الصفقة</b>
            <small>نقطة لكل مسار</small>
          </div>
          <div className="matrix" dir="ltr">
            {result.options.map((o: Row, i: number) => (
              <i
                key={i}
                title={
                  o.ids.join(" → ") +
                  " · " +
                  (o.reasons.join("، ") || o.benefit + " جنيه")
                }
                className={
                  solved && i === result.selected
                    ? "winner"
                    : passed && o.reasons.length
                      ? "out"
                      : ""
                }
              />
            ))}
          </div>
          <small>
            {passed
              ? "الأحمر مستبعد" + (solved ? "　·　الذهبي مختار" : "")
              : "بانتظار فحص الأهلية"}
          </small>
          {last && win ? (
            <>
              <p dir="ltr">{win.route.join(" › ")}</p>
              <button onClick={() => download("X1-replay.json", data)}>
                تنزيل سجل المحاكاة
              </button>
            </>
          ) : (
            <>
              <hr />
              <small>المدخلات</small>
              <div dir="ltr" className="contracts">
                {edges.map((e) => e.from + " · " + e.contract).join("  /  ") ||
                  "X1 · CandidateMatch"}
              </div>
            </>
          )}
        </div>
      </div>
      <div className="transport">
        <button
          className="go"
          onClick={() => {
            if (last && !playing) {
              seek(0);
              play(true);
            } else play(!playing);
          }}
        >
          {playing ? "Ⅱ　إيقاف مؤقت" : last ? "↻　إعادة العرض" : "▶　متابعة"}
        </button>
        <button disabled={!index} onClick={() => jump(index - 1)}>
          السابق
        </button>
        <div className="track">
          {steps.map((t, i) => (
            <button
              key={i}
              title={t.title}
              className={index === i ? "now" : index > i ? "past" : ""}
              onClick={() => jump(i)}
            >
              {t.ids[0]}
            </button>
          ))}
        </div>
        <button disabled={last} onClick={() => jump(index + 1)}>
          التالي
        </button>
        <select
          aria-label="سرعة العرض"
          value={speed}
          onChange={(e) => rate(+e.target.value)}
        >
          {[0.5, 1, 2, 4].map((k) => (
            <option value={k} key={k}>
              {k}×
            </option>
          ))}
        </select>
      </div>
    </main>
  );
}

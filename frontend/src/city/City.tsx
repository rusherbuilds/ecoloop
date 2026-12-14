import { useState, useEffect, useRef, useMemo } from "react";
import { api, Row } from "../api";
import { scene, colors, CityCamera } from "./scene";
import { Report, Profile } from "./Report";
export default function City() {
  const [data, set] = useState<Row>(),
    [filters, filter] = useState<Row>({}),
    [id, choose] = useState(""),
    [result, solve] = useState<Row>(),
    [busy, wait] = useState(false),
    [error, fail] = useState(""),
    [alt, compare] = useState(-1),
    [panel, show] = useState(false);
  const saved = useRef<CityCamera>(),
    previous = useRef<Row>();
  const host = useRef<HTMLDivElement>(null),
    view = useRef<ReturnType<typeof scene>>();
  useEffect(() => {
    api("/city")
      .then(set)
      .catch(() => fail("تعذر تحميل بيانات المدينة"));
  }, []);
  const entities: Row[] = data?.entities || [];
  const visible = useMemo(
    () =>
      new Set<string>(
        entities
          .filter((e) =>
            Object.entries(filters).every(([k, v]) => !v || e[k] === v),
          )
          .map((e) => e.id),
      ),
    [data, filters],
  );
  const selected = entities.find((e) => e.id === id),
    deal = result?.options[result.selected];
  useEffect(() => {
    if (!data || !host.current) return;
    try {
      view.current = scene(
        host.current,
        data,
        visible,
        deal?.route || [],
        deal?.path || [],
        result?.options[alt]?.ids || [],
        id,
        choose,
        previous.current === deal ? saved.current : undefined,
      );
      previous.current = deal;
    } catch {
      fail("تعذر تشغيل المشهد. تحقق من دعم WebGL 2.");
    }
    return () => {
      saved.current = view.current?.pose();
      view.current?.dispose();
    };
  }, [data, visible, deal, alt, id]);
  async function run() {
    wait(true);
    fail("");
    try {
      const r = await api("/city/match", "POST");
      if (r.snapshot !== data?.snapshot) throw Error();
      filter({});
      choose("");
      compare(-1);
      solve(r);
      show(true);
    } catch {
      fail(
        "تعذّر التحقق من الحل أو تغيّرت البيانات. أعد تحميل الصفحة للمحاولة مجددًا.",
      );
    } finally {
      wait(false);
    }
  }
  if (!data) return <center>{error || "جاري بناء المدينة…"}</center>;
  return (
    <main>
      <section>
        <div>
          <h2>مدينة الاتصال الصناعي</h2>
          <small>
            {visible.size} من {entities.length} جهة　/　محاكاة محلية
          </small>
        </div>
        {Object.entries({
          type: "كل الجهات",
          sector: "كل القطاعات",
          material: "كل المواد",
        }).map(([k, name]) => (
          <select
            aria-label={name}
            key={k}
            value={filters[k] || ""}
            onChange={(e) => {
              filter({ ...filters, [k]: e.target.value });
              choose("");
              solve(undefined);
              compare(-1);
            }}
          >
            <option value="">{name}</option>
            {Array.from(new Set(entities.map((e) => e[k]))).map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        ))}
        <button
          onClick={() => {
            filter({});
            choose("");
            solve(undefined);
            compare(-1);
            view.current?.reset();
          }}
        >
          إعادة ضبط
        </button>
        {result && (
          <button
            onClick={() => {
              choose("");
              show(true);
            }}
          >
            ملف الصفقة
          </button>
        )}
        <button className="run" disabled={busy} onClick={run}>
          {busy ? "جاري الحل…" : "تشغيل المطابقة الشاملة　←"}
        </button>
      </section>
      <div className="stage">
        <div className="canvas" ref={host} />
        {(error || !visible.size) && (
          <center>{error || "لا توجد جهات مطابقة للفلاتر"}</center>
        )}
        <div className="places">
          <select
            aria-label="انتقل إلى معلم"
            value=""
            onChange={(ev) => {
              choose("");
              show(false);
              view.current?.visit(+ev.target.value);
            }}
          >
            <option value="" disabled>
              ⌖　معالم المدينة
            </option>
            {data.rules.landmarks.map((l: Row, i: number) => (
              <option key={i} value={i}>
                {l.name}
              </option>
            ))}
          </select>
          <select
            aria-label="انتقل إلى منشأة"
            value=""
            onChange={(ev) => {
              view.current?.locate(ev.target.value);
              choose(ev.target.value);
            }}
          >
            <option value="" disabled>
              ◎　انتقل لمنشأة
            </option>
            {entities
              .filter((e) => visible.has(e.id))
              .map((e) => (
                <option key={e.id} value={e.id}>
                  {e.id} · {e.name}
                </option>
              ))}
          </select>
        </div>
        <div className="legend">
          {Object.keys(colors).map((k) => (
            <span key={k} style={{ color: colors[k] }}>
              ◆　{entities.find((e) => e.kind === k)?.type}　
              {entities.filter((e) => e.kind === k).length}
            </span>
          ))}
        </div>
        <div className="tools">
          <button onClick={() => view.current?.reset()}>
            ⌖　المنظور الافتراضي
          </button>
          <small>اسحب للدوران　·　الزر الأيمن للتحريك　·　العجلة للتقريب</small>
        </div>
        {(selected || (result && panel)) && (
          <aside>
            <button
              onClick={() => {
                choose("");
                show(false);
              }}
            >
              ×
            </button>
            {selected ? (
              <Profile e={selected} />
            ) : (
              <Report
                data={data}
                result={result!}
                choose={choose}
                compare={compare}
              />
            )}
          </aside>
        )}
      </div>
      <footer>
        جميع الأسماء والإحداثيات والأسعار والتراخيص والنتائج اصطناعية لأغراض
        العرض.
        <span>
          {deal ? "المسار المختار بالذهبي" : "اختر منشأة لعرض ملفها الرقمي"}
        </span>
      </footer>
    </main>
  );
}

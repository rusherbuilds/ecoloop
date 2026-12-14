import { useEffect, useMemo, useState, useRef } from "react";
import { ScopeInspector } from "./ScopeInspector";
import { Row } from "../api";
import { title, parts, refs, kinds, status } from "./catalog";
import { roles } from "./roles";
import {
  architecture,
  forget,
  scope,
  metrics,
  taxonomy,
  partFor,
  systemFor,
  matches,
} from "./context";
import { Workflow } from "./Workflow";
import { Systems } from "./Systems";
import { Lab } from "./Lab";
import { flow } from "./flow";
import "./guide.css";
type Open = (key: string, id?: string) => void;
export function Asset({ n }: { n: Row }) {
  const ref = refs[n.id],
    folder =
      n.kind === "solver"
        ? "solvers"
        : ["neural", "model"].includes(n.kind)
          ? "models"
          : "";
  return (
    <div className="asset">
      <p>{roles[n.id]}</p>
      <div dir="ltr">{n.architecture_pattern}</div>
      {taxonomy[n.id] && (
        <>
          <div className="tagline">
            <span>{taxonomy[n.id][0]}</span>
            <span dir="ltr">{taxonomy[n.id][1]}</span>
          </div>
          <p>
            نوع البيانات · {taxonomy[n.id][2]}
            <br />
            الناتج · {taxonomy[n.id][3]}
            <br />
            مجال التخصيص · {taxonomy[n.id][4]}
          </p>
          <small>
            ملف التخصيص قالب إعداد. القيم الفعلية تعتمد على الربط والتشغيل.
          </small>
        </>
      )}
      {["components", folder, folder && "tuning"].filter(Boolean).map((k) => (
        <a
          key={k}
          target="_blank"
          rel="noopener noreferrer"
          href={`/api/v1/architecture/asset?component=${n.id}&category=${k}`}
        >
          ↗　
          <bdi>
            configs/{k === "tuning" ? "customizations/" + folder : k}/{n.id}
            .yaml
          </bdi>
        </a>
      ))}
      {ref && (
        <>
          <a href={ref[1]} target="_blank" rel="noopener noreferrer">
            ↗　<bdi>{ref[0]}</bdi>
          </a>
          <small>{ref[2] || "توثيق الأداة المستخدمة في المشروع"}</small>
        </>
      )}
    </div>
  );
}
function Detail({
  n,
  d,
  close,
  select,
  open,
}: {
  n: Row;
  d: Row;
  close: () => void;
  select: (id: string) => void;
  open: Open;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
    ref.current?.scrollTo(0, 0);
  }, [n]);
  return (
    <dialog ref={ref} onCancel={close} className="detail">
      <button style={{ float: "left" }} onClick={close}>
        ×
      </button>
      <small>
        {kinds[n.kind]}　/　{status[n.status] || n.status}
      </small>
      <h2>
        {title(n.id)}　<bdi>{n.id}</bdi>
      </h2>
      <small>{n.name}</small>
      <Asset n={n} />
      {["to", "from"].map((k, i) => (
        <div key={k}>
          <h3>{i ? "المخرجات" : "المدخلات"}</h3>
          {d.edges
            .filter((e: Row) => e[k] === n.id)
            .map((e: Row, j: number) => {
              const id = i ? e.to : e.from;
              return (
                <button className="rel" key={j} onClick={() => select(id)}>
                  {title(id)} · {id}　<bdi>{e.contract}</bdi>
                </button>
              );
            })}
          {!d.edges.some((e: Row) => e[k] === n.id) && (
            <small>لا توجد روابط داخلية في هذا الاتجاه</small>
          )}
        </div>
      ))}
      <h3>الفرع الرئيسي</h3>
      <button onClick={() => open(n.map)}>
        {n.map}　
        {d.views.find((v: Row) => v.workflow_id === n.map)?.description_ar} ↗
      </button>
      <br />
      <button className="jump" onClick={() => open(n.map[0], n.id)}>
        عرض موقع المكوّن في القسم　←
      </button>
    </dialog>
  );
}
export type Bookmark = {
  key: string;
  phase: number;
  position: number;
  recent: Record<string, string[]>;
};
export default function Overview({
  open,
  record,
}: {
  open: Open;
  record: { current: Bookmark };
}) {
  const mark = record.current;
  const [d, set] = useState<Row>(),
    [key, view] = useState(mark.key),
    [phase, step] = useState(mark.phase),
    [q, search] = useState(""),
    [id, select] = useState(""),
    [error, fail] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    architecture()
      .then(set)
      .catch(() => fail(true));
  }, []);
  useEffect(() => {
    if (d && root.current) root.current.scrollTop = mark.position;
  }, [d, key, phase]);
  const context = useMemo(() => (d && key ? scope(d, key) : null), [d, key]);
  function enter(k: string, p = 0) {
    mark.key = k;
    mark.phase = p;
    mark.position = 0;
    if (k) {
      const s = systemFor(k).id;
      mark.recent[s] = [k, ...mark.recent[s].filter((x) => x !== k)].slice(
        0,
        5,
      );
    }
    view(k);
    step(p);
    search("");
    select("");
    root.current?.scrollTo(0, 0);
  }
  function go(k: string, n?: string) {
    mark.position = root.current!.scrollTop;
    open(k, n);
  }
  if (!d)
    return (
      <center>{error ? "تعذّر تحميل المعمارية" : "جاري فهرسة المكوّنات…"}</center>
    );
  if (!context)
    return (
      <div ref={root} className="guide">
        <Systems d={d} enter={enter} />
      </div>
    );
  const system = systemFor(key),
    part = partFor(key),
    v = context.view,
    selected = d.components.find((n: Row) => n.id === id);
  const list: Row[] = d.views.filter((x: Row) =>
    system.keys.includes(x.workflow_id[0]),
  );
  const components: Row[] = d.components.filter((n: Row) =>
    system.keys.includes(n.map[0]),
  );
  const hits = components.filter((n) => matches(n, q));
  const tech = context.nodes.filter((n) => taxonomy[n.id]);
  const last = mark.recent[system.id];
  function chip(n: Row) {
    return (
      <button
        key={n.id}
        data-id={n.id}
        className="chip"
        onClick={() => select(n.id)}
      >
        <code>{n.id}</code>
        {title(n.id)}
        <span>↖</span>
      </button>
    );
  }
  function handoffs(edges: Row[], out: boolean) {
    const links = edges.filter((e) => e.key !== key);
    return (
      <div>
        <h3>{out ? "تنتقل النتائج إلى" : "تصل البيانات من"}</h3>
        {links.length === 0 && (
          <p>لا توجد وصلة خارجية مباشرة في هذا الاتجاه.</p>
        )}
        <div className="handoffs">
          {links.map((e, i) => (
            <button key={i} onClick={() => enter(e.key)}>
              <strong>
                {e.key}　
                {
                  d!.views.find((v: Row) => v.workflow_id === e.key)
                    ?.description_ar
                }
              </strong>
              <bdi dir="ltr">
                {e.from} → {e.to} · {e.contract}
              </bdi>
            </button>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div
      className="guide"
      ref={root}
      style={{ "--accent": system.color } as React.CSSProperties}
    >
      <div className="sheet">
        <div className="bread">
          <button onClick={() => enter("")}>→　النظامان</button>
          <b dir="ltr">{system.name}</b>
          <small>
            {components.length} مكوّن رئيسي　/　{list.length} مسار
          </small>
          <button onClick={() => go("all")}>الرسم الكامل ↗</button>
          <button onClick={() => go("S0")}>التدفق العام ↗</button>
        </div>
        <div className="workspace">
          <div className="directory">
            <input
              value={q}
              placeholder="بحث في النظام بالاسم أو المهمة…"
              onChange={(e) => search(e.target.value)}
            />
            {q ? (
              <>
                <button onClick={() => search("")}>مسح ×</button>　{hits.length}{" "}
                نتيجة{hits.map(chip)}
              </>
            ) : (
              parts
                .filter((p) => system.keys.includes(p.id))
                .map((p) => (
                  <div key={p.id}>
                    <button className="part" onClick={() => go(p.id)}>
                      {p.name}　↗
                    </button>
                    {list
                      .filter((a) => a.workflow_id[0] === p.id)
                      .map((w) => (
                        <button
                          key={w.workflow_id}
                          data-flow={w.workflow_id}
                          className={
                            key === w.workflow_id ? "branch current" : "branch"
                          }
                          onClick={() => enter(w.workflow_id)}
                        >
                          <code>{w.workflow_id}</code> {w.description_ar}
                        </button>
                      ))}
                  </div>
                ))
            )}
          </div>
          <div className="reader">
            <div className="bar branchTitle">
              <div>
                <small>
                  {part.name}　/　<bdi>{key}</bdi>
                </small>
                <h1>{v.description_ar}</h1>
              </div>
              <button className="draw" onClick={() => go(key)}>
                توسيع الرسم ↗
              </button>
            </div>
            <div className="phases">
              {["مسار العمل", "السياق والتكلفة", "اختبار النظام"].map(
                (t, i) => (
                  <button
                    className={phase === i ? "current" : ""}
                    key={i}
                    onClick={() => enter(key, i)}
                  >
                    0{i + 1}　{t}
                  </button>
                ),
              )}
            </div>
            {phase === 0 && (
              <>
                <Workflow
                  key={key}
                  context={context}
                  select={select}
                  expand={() => go(key)}
                />
                <p className="lead">{v.summary_ar}</p>
                <div className="io">
                  {flow[key].map((s, i) => (
                    <div key={i}>
                      <small>{i ? "المخرج" : "المدخل"}</small>
                      <p>{s}</p>
                      <div>
                        {(i ? v.exit_nodes : v.entry_nodes).map(
                          (uid: string) => (
                            <button onClick={() => select(uid)} key={uid}>
                              {uid} · {title(uid)}
                            </button>
                          ),
                        )}
                        {!(i ? v.exit_nodes : v.entry_nodes).length && (
                          <small>حلقة تغذية راجعة</small>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <details>
                  <summary>دور القسم وفائدته　·　{part.name}</summary>
                  <p>
                    {part.body} {part.benefit}
                  </p>
                  <p>{part.example}</p>
                </details>
                <h3>النماذج والشبكات وأدوات التحسين　·　{tech.length}</h3>
                {!tech.length && (
                  <p>
                    يعتمد هذا الفرع على مكوّنات تشغيل وقواعد محددة دون نموذج أو
                    محرك تحسين داخله.
                  </p>
                )}
                {tech.map((n) => (
                  <button
                    className="tech"
                    key={n.id}
                    data-tech={n.id}
                    onClick={() => select(n.id)}
                  >
                    <div className="bar">
                      <strong>
                        {n.id}　{title(n.id)}
                      </strong>
                      <small>{status[n.status]}</small>
                    </div>
                    <div className="tagline">
                      <span>{kinds[n.kind]}</span>
                      <span>{taxonomy[n.id][0]}</span>
                      <span dir="ltr">{taxonomy[n.id][1]}</span>
                    </div>
                    <bdi dir="ltr">{n.architecture_pattern}</bdi>
                    <p>{roles[n.id]}</p>
                    <small>
                      {taxonomy[n.id][2]}　←　{taxonomy[n.id][3]}
                    </small>
                  </button>
                ))}
                <a
                  className="yaml"
                  target="_blank"
                  rel="noreferrer"
                  href={
                    "/api/v1/architecture/asset?category=branch&component=" +
                    key
                  }
                >
                  تخصيص الفرع　↗　
                  <bdi>
                    customizations/{v.partition_id}/{key}.yaml
                  </bdi>
                </a>
                <h3>كل مكوّنات الرسم　·　{context.nodes.length}</h3>
                <div className="inventory">{context.nodes.map(chip)}</div>
                <h3>انتقال البيانات بين الفروع</h3>
                <small>
                  كل سطر يوضح المرسِل والمستقبِل واسم البيانات. يفتح الضغط الفرع
                  الرئيسي للطرف الآخر.
                </small>
                {handoffs(context.outgoing, true)}
                {handoffs(context.incoming, false)}
                <details>
                  <summary>الروابط داخل الفرع　·　{v.edges.length}</summary>
                  {v.edges.map((e: Row, i: number) => (
                    <button
                      className="rel"
                      key={i}
                      onClick={() => select(e.to)}
                    >
                      <bdi dir="ltr">
                        {e.from} → {e.to} · {e.contract}
                      </bdi>
                      　{title(e.to)}
                    </button>
                  ))}
                </details>
                <button className="next" onClick={() => enter(key, 1)}>
                  التالي　·　السياق والتكلفة ←
                </button>
              </>
            )}
            {phase === 1 && (
              <div className="lesson">
                <ScopeInspector context={context} key={key} />
                <h3>إعادة استخدام البيانات الثابتة</h3>
                <p>
                  طلبات الدليل الفعلية {metrics.requests}　·　مرات إعادة
                  استخدامه {metrics.reuses}　·　استرجاع سياق فرع {metrics.hits}
                </p>
                <p>
                  يحتفظ التبويب بدليل واحد لثلاث دقائق عند الطلب، وبستة سياقات
                  مشتقة كحد أقصى لكل نسخة. تُحسب قرارات المطابقة مجددًا عند طلب
                  الحل.
                </p>
                <h3>ذاكرة التصفّح الخاصة بالنظام</h3>
                <p>
                  آخر خمسة فروع داخل هذا النظام فقط. تُمسح عند إعادة تحميل
                  الصفحة.
                </p>
                {last.map((k) => (
                  <button className="recent" key={k} onClick={() => enter(k)}>
                    {k}　
                    {
                      d.views.find((v: Row) => v.workflow_id === k)
                        ?.description_ar
                    }
                  </button>
                ))}
                <br />
                <button
                  onClick={() => {
                    forget(d);
                    mark.recent = { inner: [], outer: [] };
                    window.location.reload();
                  }}
                >
                  مسح الذاكرة وإعادة التحميل
                </button>
                <button className="next" onClick={() => enter(key, 2)}>
                  التالي　·　اختبار النظام ←
                </button>
              </div>
            )}
            {phase === 2 && <Lab system={system.id} />}
          </div>
        </div>
        {selected && (
          <Detail
            n={selected}
            d={d}
            close={() => select("")}
            select={select}
            open={go}
          />
        )}
      </div>
    </div>
  );
}

import { useState } from "react";
import { api, Row, download, fmt } from "../api";
import { title } from "./catalog";
export function Lab({ system }: { system: string }) {
  const [res, show] = useState<Row>(),
    [busy, wait] = useState(false),
    [error, fail] = useState(false);
  const inner = system === "inner";
  async function run(linked: boolean) {
    show(undefined);
    fail(false);
    wait(true);
    try {
      show(
        await api(
          "/architecture/practice?system=" + system + "&linked=" + linked,
          "POST",
        ),
      );
    } catch {
      fail(true);
    } finally {
      wait(false);
    }
  }
  return (
    <div className="lesson">
      <small>
        تجربة النظام {inner ? "الداخلي" : "الخارجي"}　 /　بيانات المدينة
        الاصطناعية
      </small>
      <h2>
        {inner
          ? "من قراءة الميزان إلى قرار الفحص"
          : "من الكمية المعتمدة إلى حل التخصيص"}
      </h2>
      <p>
        اختبر طلب المصنع نفسه مرة مع مرجع الدفعة ومرة بدونه.{" "}
        {inner
          ? "تعمل عقد القراءة والتوحيد والمراجعة من I1 وI2 وI3."
          : "تُفحص الكمية أولًا، ثم تُرسل القيمة المعتمدة إلى المطابقة لتشغيل H02."}{" "}
        لا تُشغّل هذه التجربة نماذج غير مربوطة.
      </p>
      <div className="labActions">
        <button disabled={busy} onClick={() => run(true)}>
          تشغيل بدفعة موثّقة
        </button>
        <button disabled={busy} onClick={() => run(false)}>
          تجربة مرجع مفقود
        </button>
      </div>
      {busy && <p>جاري تنفيذ المسار…</p>}
      {error && <p>تعذّر التحقق من النتيجة. أعد المحاولة.</p>}
      {res && (
        <div className="trial" role="status">
          <h3>
            {!res.shared
              ? "توقّف عند التحقق · لم تُمرّر أي كمية"
              : inner
                ? "اجتازت الدفعة فحص البيانات"
                : res.winner
                  ? "اختار محرّك التخصيص مسارًا"
                  : "لم يُنتج المحرك خطة"}
          </h3>
          {inner ? (
            <p>
              {fmt(res.kg)} كجم　←　{fmt(res.normalized.value)} طن
            </p>
          ) : (
            res.shared && (
              <p>
                {res.eligible} من {res.total} مسارًا اجتازت الفحص
              </p>
            )
          )}
          {res.shared && (
            <p>
              الكمية المسموح بتمريرها إلى المطابقة　{res.shared.quantity}{" "}
              طن　·　{res.shared.buyer}
            </p>
          )}
          {res.routing && (
            <p>
              من {res.routing.requests} طلب مسار بين بوابتين، حُسب{" "}
              {res.routing.searches} مسارًا مختلفًا وأُعيد استخدام النتائج{" "}
              {res.routing.reused} مرة في هذه التجربة.
            </p>
          )}
          {res.winner && (
            <>
              <strong>
                {fmt(res.winner.benefit)} جنيه توفير　·　{fmt(res.winner.km)} كم
              </strong>
              <p dir="ltr">{res.winner.route.join(" → ")}</p>
            </>
          )}
          {res.trace.map((t: Row) => (
            <div className="execRow" key={t.node}>
              <code>{t.node}</code> {title(t.node)}
              <bdi>{t.contract}</bdi>
            </div>
          ))}
          <button onClick={() => download("ECOLOOP-" + system + ".json", res)}>
            تنزيل أدلة التنفيذ
          </button>
        </div>
      )}
    </div>
  );
}

import { Row, download } from "../api";
export function Profile({ e }: { e: Row }) {
  const supplier = e.role === "مورد";
  return (
    <>
      <small>
        {e.id}　/　{e.sector}
      </small>
      <h2>{e.name}</h2>
      <h3>
        {e.role} · {e.material}
      </h3>
      <p>
        الموقع المحلي ({e.x}، {e.z})　·　توريد {e.frequency}
      </p>
      <p>
        السعة {e.capacity} طن　·　
        {supplier
          ? "المخلفات المتاحة"
          : e.kind === "F"
            ? "الطلب"
            : "الطاقة المتاحة"}{" "}
        {e.quantity} طن
      </p>
      {e.production && <p>الإنتاج الأسبوعي {e.production} طن</p>}
      {e.kind === "F" && (
        <p>
          {supplier ? "تحليل المخلفات" : "شروط القبول"}　·　النقاء {e.purity}%
          والرطوبة {e.moisture}%
        </p>
      )}
      {e.kind === "P" && (
        <p>
          رفع النقاء {e.gain} نقاط وخفض الرطوبة {e.drying} نقطة
        </p>
      )}
      {e.kind === "L" && <p>فحص النقاء والرطوبة لعينة ممثلة للدفعة</p>}
      <p>
        {e.role === "مستقبل" ? "سعر البديل الخام" : "التعرفة"} {e.price} جنيه /
        طن {e.kind === "T" ? "لكل كم" : ""}
      </p>
      <p>
        نافذة التشغيل {e.window.join(" – ")}　·　زمن التجهيز {e.hours} ساعة
      </p>
      <p>
        الانبعاثات {e.emission} كجم مكافئ كربون / طن{" "}
        {e.kind === "T" ? "لكل كم" : ""}
      </p>
      <p>
        الاعتمادية {e.reliability}%　·　ترخيص النشاط{" "}
        {e.permit ? "سارٍ" : "موقوف"}
      </p>
      <small>مصدر الحقول · سجل محاكاة {e.document}</small>
    </>
  );
}
export function Report({
  data,
  result,
  choose,
  compare,
}: {
  data: Row;
  result: Row;
  choose: (id: string) => void;
  compare: (n: number) => void;
}) {
  const o = result.options[result.selected],
    r = data.rules,
    s = result.solver;
  if (!o)
    return (
      <p>
        {result.status === "infeasible"
          ? "لا يوجد مسار مستوفٍ للشروط"
          : "لم يُرجع المحرك حلاً قابلاً للتنفيذ"}
      </p>
    );
  const chain: Row[] = o.ids.map((id: string) =>
    data.entities.find((e: Row) => e.id === id),
  );
  const [a, l, p, w, t, b] = chain,
    q = b.quantity;
  const eligible = result.options.filter((x: Row) => !x.reasons.length);
  const cost = o.costs.reduce((x: number, y: number) => x + y, 0);
  return (
    <>
      <small>
        ملف الصفقة　/　{b.material}　·　{q} طن
      </small>
      <h2>{o.benefit.toLocaleString("en-US")} جنيه توفير</h2>
      <div className="chips">
        {chain.map((e) => (
          <button key={e.id} onClick={() => choose(e.id)}>
            {e.role} {e.id}
          </button>
        ))}
      </div>
      <details open>
        <summary>١　التحقق الرياضي</summary>
        <p>
          الحل{" "}
          {result.status === "optimal"
            ? "أمثل ضمن البدائل المفحوصة"
            : "قابل للتنفيذ دون إثبات الأمثلية"}{" "}
          · X1 / H02 · HiGHS
        </p>
        <p>
          تعظيم التوفير لطلب كامل واحد. اجتاز {eligible.length} من{" "}
          {result.options.length} مسارًا شروط السعة والجودة والوقت والترخيص
          والتوفير الموجب. قيمة الهدف {s.objective} جنيه، الحد{" "}
          {s.best_bound ?? "غير متاح"}، الفجوة {s.relative_gap ?? "غير متاحة"}.
        </p>
      </details>
      <details>
        <summary>٢　التوافق الفني</summary>
        <p>
          {a.material} · متاح {a.quantity} طن لطلب {q} طن. النقاء {a.purity} +{" "}
          {p.gain} = {o.purity}% بحد أدنى {b.purity}%. الرطوبة {a.moisture} −{" "}
          {p.drying} = {o.moisture}% بحد أقصى {b.moisture}%. نفترض ثبات كتلة
          الدفعة بعد التهيئة.
        </p>
      </details>
      <details>
        <summary>٣　التكاليف والعائد</summary>
        {[a, l, p, w, t].map((e, i) => (
          <p key={e.id}>
            {e.role} {e.id} · {e.price} × {q} {i === 4 ? "× " + o.km : ""} ={" "}
            {o.costs[i]} جنيه
          </p>
        ))}
        <p>
          إيراد المورد {o.costs[0]} جنيه. تحميل {r.handling} جنيه. إجمالي
          التكلفة {cost} جنيه. البديل {b.price} × {q} = {b.price * q} جنيه.
          الفرق {o.benefit} جنيه.
        </p>
      </details>
      <details>
        <summary>٤　المسار والتسليم</summary>
        <p dir="ltr">{o.route.join(" → ")}</p>
        <p>
          من مستودع الناقل عبر بوابات التقاطعات، عدد وصلات الطرق والكباري{" "}
          {o.path.length - 1} × {r.kmPerBlock} كم = {o.km} كم. حمولة المركبة{" "}
          {t.capacity} طن. التخزين {w.hours} ساعة بسعة {w.capacity} طن.
        </p>
        <p>
          المسافة ÷ {r.speed} كم/س + تحميل {r.loadingHours} س + أوقات التجهيز (
          {chain.map((e) => e.hours).join(" + ")}) = {o.hours} س. البداية{" "}
          {o.start} والنهاية {(o.start + o.hours).toFixed(2)} بالساعة العشرية
          قبل {Math.min(...chain.map((e) => e.window[1]))}.
        </p>
        <p>
          أُعيد استخدام {result.routing.reused} مقطعًا من{" "}
          {result.routing.requests} طلب مسار. حُسبت {result.routing.searches}{" "}
          مسارات مختلفة داخل هذه العملية.
        </p>
      </details>
      <details>
        <summary>٥　الأثر البيئي</summary>
        <p>
          استغلال {q} طن بدلًا من نفس كتلة الخام. الانبعاثات المتجنبة {o.carbon}{" "}
          كجم مكافئ CO₂. الكمية × (معامل الخام {r.rawCarbon} − مجموع معاملات
          المواقع{" "}
          {chain.filter((e) => e !== t).reduce((x, e) => x + e.emission, 0)} −{" "}
          {t.emission} × {o.km}). المعاملات افتراضية.
        </p>
      </details>
      <details>
        <summary>٦　تراخيص النشاط</summary>
        {chain.map((e) => (
          <p key={e.id}>
            {e.id} · {e.role} · {e.material} · {e.permit ? "سارٍ" : "موقوف"}{" "}
            افتراضيًا
          </p>
        ))}
      </details>
      <details>
        <summary>٧　المخاطر والاعتمادية</summary>
        {chain.map((e) => (
          <p key={e.id}>
            {e.name} · {e.reliability}%
          </p>
        ))}
        <p>
          توريد {a.frequency}، احتياطي المورد {a.quantity - q} طن. هامش النقاء{" "}
          {o.purity - b.purity} نقطة. هامش التأخير{" "}
          {(
            Math.min(...chain.map((e) => e.window[1])) -
            o.start -
            o.hours
          ).toFixed(2)}{" "}
          ساعة. توقف أي طرف يستدعي إعادة الحل.
        </p>
      </details>
      <details>
        <summary>٨　الأدلة وسجل القرار</summary>
        <p>
          تثبيت الطلب ← مطابقة المادة ← فحص القيود ← تخصيص الدفعة ← مراجعة
          القيمة. المعاملات من ملف المدينة، وباقي الحقول من سجلات المحاكاة.
        </p>
        <p>{chain.map((e) => e.document).join(" · ")}</p>
        <small>{result.snapshot}</small>
        <button
          onClick={() => download("ECOLOOP-audit.json", { data, result })}
        >
          تنزيل المدخلات ونتائج الحل
        </button>
      </details>
      <details>
        <summary>البدائل المستبعدة · {result.options.length - 1}</summary>
        <small>اختر بديلًا لإظهار الجهات المختلفة بالأحمر</small>
        {result.options.map(
          (x: Row, i: number) =>
            i !== result.selected && (
              <button key={i} className="link" onClick={() => compare(i)}>
                {x.ids.join(" · ")}
                <small>
                  {x.reasons.join("، ") ||
                    (x.benefit === o.benefit
                      ? "توفير متساوٍ"
                      : "توفير أقل")}{" "}
                  · {x.benefit} جنيه
                </small>
              </button>
            ),
        )}
      </details>
    </>
  );
}

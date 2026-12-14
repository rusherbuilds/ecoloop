import { api, Row } from "../api";
import { parts, title, refs } from "./catalog";
import { roles } from "./roles";

export const systems = [
  {
    id: "inner",
    keys: "I",
    name: "Inner System",
    ar: "داخل المصنع",
    tag: "01",
    color: "#54efcf",
    text: "من قراءات العدادات وشهادات التحليل إلى ملف مصنع وجواز خامة قابلين للمراجعة.",
  },
  {
    id: "outer",
    keys: "GOX",
    name: "Outer System",
    ar: "شبكة التبادل الصناعي",
    tag: "02",
    color: "#ffaf60",
    text: "من العروض المصرّح بها إلى اختيار الشركاء وحساب تكلفة النقل والتحقق من قرار التخصيص.",
  },
];
export const systemFor = (key: string) =>
  systems.find((s) => s.keys.includes(key[0]))!;
export const partFor = (key: string) => parts.find((p) => p.id === key[0])!;
export const taxonomy: Record<string, string[]> = {
  A04: [
    "الرؤية الحاسوبية",
    "Image to Text · OCR",
    "صور أسطر ممسوحة",
    "نص مع مواضع القراءة",
    "تجزئة الأسطر، وربط حقول النص بالمستند",
  ],
  O19: [
    "معالجة اللغة الطبيعية",
    "Feature Extraction",
    "وحدات نصية متعددة اللغات وقناع الانتباه",
    "حالات خفية لكل وحدة نصية",
    "طول السلسلة وحجم الدفعة وتوافق إصدار المرمّز",
  ],
  I03: [
    "معالجة اللغة الطبيعية",
    "Text Retrieval",
    "وصف خامة وقاموس معتمد",
    "تصنيفات مرشّحة",
    "مطابقة الحقول وحدود قبول التشابه",
  ],
  I06: [
    "سلاسل زمنية",
    "Time Series Forecasting",
    "قياسات تاريخية",
    "نطاقات توقع موسمية",
    "نوافذ القياس وتقييم التوقع",
  ],
  I07: [
    "بيانات جدولية",
    "Quantile Regression",
    "سجل زمني وخصائص رقمية",
    "نطاقات كمية متوقعة",
    "الخصائص وقياس تغطية النطاق",
  ],
  O03: [
    "معالجة اللغة الطبيعية",
    "Text Retrieval",
    "نصوص العروض والطلبات",
    "فرص مرتبة نصيًا",
    "معالجة الحروف وعتبة الاسترجاع",
  ],
  O04: [
    "معالجة اللغة الطبيعية",
    "Embedding Pooling",
    "حالات وحدات النص وقناعها",
    "متجه مطبّع للمقارنة",
    "تجميع الحالات وربط المخرجات بالفهرس",
  ],
  O16: [
    "تحليل المخاطر",
    "Risk Estimation",
    "مرشح وسجل نتائج",
    "نطاق المخاطر",
    "معايرة احتمالات الإخفاق",
  ],
  L04: [
    "رصد الأداء",
    "Drift Detection",
    "فروق التوقع والتنفيذ",
    "تقرير انحراف",
    "حدود الإنذار ونوافذ المقارنة",
  ],
  L05: [
    "تعلّم آلي",
    "Offline Training",
    "بيانات تدريب منفصلة وتقارير أداء",
    "نسخة مرشحة للتقييم",
    "سياسة التقييم وفصل بيانات الاختبار",
  ],
  H02: [
    "بحوث العمليات",
    "MILP · HiGHS",
    "متغيّرات وقيود وتكاليف",
    "قرار التخصيص وحد الحل",
    "الحد الزمني وفجوة الحل",
  ],
  H03: [
    "بحوث العمليات",
    "CP-SAT · Scheduling",
    "مهام وموارد وفترات زمنية",
    "جدول المواعيد",
    "زمن البحث وإعدادات الجدولة",
  ],
  H04: [
    "بحوث العمليات",
    "VRPTW · Routing",
    "مركبات ونوافذ زمنية ومحطات",
    "خطوط الاستلام والتسليم",
    "حدود البحث وسياسة المسارات",
  ],
  H06: [
    "بحوث العمليات",
    "Min Cost Flow",
    "عقد وسعات وتكاليف وصلات",
    "تدفقات بأقل تكلفة",
    "تدرّج الوحدات وتحويلها إلى أعداد صحيحة",
  ],
};
export const size = (x: unknown) =>
  new TextEncoder().encode(JSON.stringify(x)).length;

// One read-only catalogue per page session. Do not cache orders, permissions or solver decisions.
let memo: Promise<Row> | undefined,
  expires = 0;
export const metrics = { requests: 0, reuses: 0, hits: 0 };
export function architecture() {
  if (memo && Date.now() < expires) {
    metrics.reuses++;
    return memo;
  }
  metrics.requests++;
  expires = Date.now() + 180000;
  memo = api("/architecture?compact=true").catch((e) => {
    memo = undefined;
    throw e;
  });
  return memo!;
}
export type Scope = {
  view: Row;
  nodes: Row[];
  incoming: Row[];
  outgoing: Row[];
  bytes: number;
  raw: number;
};
const totals = new WeakMap<Row, number>();
const cache = new WeakMap<Row, Map<string, Scope>>();
export function scope(d: Row, key: string): Scope {
  let store = cache.get(d);
  if (!store) {
    store = new Map();
    cache.set(d, store);
  }
  const old = store.get(key);
  if (old) {
    store.delete(key);
    store.set(key, old);
    metrics.hits++;
    return old;
  }
  const view = d.views.find((v: Row) => v.workflow_id === key);
  const ids = new Set(view.ids),
    known = new Map<string, Row>(d.components.map((c: Row) => [c.id, c]));
  const nodes: Row[] = view.ids
    .map((id: string) => known.get(id))
    .filter(Boolean);
  const incoming: Row[] = [],
    outgoing: Row[] = [];
  for (const edge of d.edges) {
    const a = ids.has(edge.from),
      b = ids.has(edge.to);
    if (a === b) continue;
    const other = known.get(a ? edge.to : edge.from)!;
    (a ? outgoing : incoming).push({ ...edge, key: other.map });
  }
  const value = { view, nodes, incoming, outgoing };
  const raw = totals.get(d) ?? size(d);
  totals.set(d, raw);
  const obj = { ...value, bytes: size(value), raw };
  if (store.size >= 6) store.delete(store.keys().next().value!);
  store.set(key, obj);
  return obj;
}
export function forget(d: Row) {
  cache.delete(d);
  totals.delete(d);
  memo = undefined;
  metrics.hits = metrics.reuses = metrics.requests = 0;
}
export function matches(n: Row, q: string) {
  return [
    n.id,
    n.name,
    title(n.id),
    roles[n.id],
    n.architecture_pattern,
    ...(taxonomy[n.id] || []),
    refs[n.id]?.[0],
  ]
    .join(" ")
    .toLowerCase()
    .includes(q.trim().toLowerCase());
}

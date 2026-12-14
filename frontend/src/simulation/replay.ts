import { Row, fmt } from "../api";
export type Stage = {
  title: string;
  ids: string[];
  text: string;
  value: string;
  unit: string;
};
export const positions: Record<string, [number, number]> = {
  O11: [-9, 0],
  O12: [-6, -4.4],
  O13: [-6, 0],
  O15: [-6, 4.4],
  O17: [-3, 4.4],
  H00: [-3, 0],
  H01: [0, 0],
  H02: [3, -3.6],
  H06: [3, 3.6],
  H07: [5.1, 0],
  H08: [8, -2.8],
  H09: [9.2, 1.9],
};
export function stages(city: Row, result: Row): Stage[] {
  const buyer = city.entities.find((e: Row) => e.id === city.rules.buyer);
  const all: Row[] = result.options,
    ok = all.filter((o) => !o.reasons.length),
    win = all[result.selected];
  const count = (k: string) => new Set(all.map((o) => o[k])).size;
  const steps: Stage[] = [];
  function add(
    title: string,
    ids: string[],
    text: string,
    value: string | number,
    unit: string,
  ) {
    steps.push({ title, ids, text, value: String(value), unit });
  }
  add(
    "تجميع المرشحين",
    ["O11"],
    `يطلب ${buyer.name} دفعة من ${buyer.quantity} طن من ${buyer.material}. نربط الموردين بخدمات الفحص والمعالجة والتخزين والنقل.`,
    all.length,
    "مسار محتمل",
  );
  if (all.length) {
    add(
      "فحص الموارد",
      ["O12"],
      `نقارن سعة كل طرف بحجم الدفعة. تشترك ${new Set(all.flatMap((o) => o.ids)).size} جهة في البدائل المطروحة.`,
      all.filter((o) => !o.reasons.some((s: string) => s.includes("سعة")))
        .length,
      "مسار يستوفي السعة",
    );
    add(
      "مقارنة التكلفة",
      ["O13"],
      `تكلفة الخام البديل ${fmt(buyer.price * buyer.quantity)} جنيه. نخصم الشراء والفحص والمعالجة والتخزين والنقل والتحميل لحساب التوفير.`,
      all.filter((o) => o.benefit > 0).length,
      "مسار بتوفير موجب",
    );
    add(
      "محاكاة النقل",
      ["O15", "O17"],
      `نقيس المسافة على طرق المدينة من مستودع الناقل حتى المستقبِل. تتراوح أزمنة الرحلة والتجهيز بين ${fmt(Math.min(...all.map((o) => o.hours)))} و${fmt(Math.max(...all.map((o) => o.hours)))} ساعة.`,
      count("km"),
      "مسافات مختلفة",
    );
  }
  add(
    "بوابة الأهلية",
    ["H00"],
    `استُبعد ${all.length - ok.length} مسارًا. ${[...new Set(all.flatMap((o) => o.reasons))].join("، ") || "لا توجد مخالفات مسجلة."}`,
    ok.length,
    "مسار مؤهل",
  );
  if (!result.model) return steps;
  add(
    "صياغة النموذج",
    ["H01"],
    `يبني النظام نموذج MILP لتعظيم التوفير تحت ${result.model.rows.length} قيدًا. الحد الأدنى لكل مسار يساوي الدفعة المطلوبة، فيُختار مسار واحد على الأكثر.`,
    result.model.variables.length,
    "متغيّر قرار",
  );
  const solver = result.solver;
  add(
    "حل التخصيص",
    ["H02"],
    `شغّل الخادم HiGHS عبر H02. ${solver.status === "optimal" ? "الحل أمثل داخل السيناريو." : "لم تثبت الأمثلية."} الحد ${fmt(solver.best_bound)} جنيه، والفجوة ${solver.relative_gap == null ? "غير متاحة" : fmt(100 * solver.relative_gap) + "%"}.`,
    fmt(solver.objective),
    "جنيه · قيمة الهدف",
  );
  if (!win) return steps;
  const total = win.costs.reduce((a: number, b: number) => a + b, 0);
  const verified =
    !win.reasons.length &&
    Math.abs(buyer.quantity * buyer.price - total - solver.objective) < 0.01;
  add(
    "مراجعة النتيجة",
    ["H07"],
    `تكلفة البديل ${fmt(buyer.quantity * buyer.price)} ناقص إجمالي الصفقة ${fmt(total)} يساوي ${fmt(buyer.quantity * buyer.price - total)} جنيه. نطابق الفرق مع هدف المحرك.`,
    verified ? "متطابق" : "اختلاف",
    "فحص حسابي محلي",
  );
  if (!verified) return steps;
  const second = ok
    .filter((o) => o !== win)
    .sort((a, b) => b.benefit - a.benefit)[0];
  add(
    "مقارنة البدائل",
    ["H08"],
    second
      ? `يوفر البديل التالي ${fmt(second.benefit)} جنيه. الفرق لصالح المسار المختار ${fmt(win.benefit - second.benefit)} جنيه.`
      : "لا يوجد بديل مؤهل آخر.",
    fmt(win.km),
    "كم · المسار المختار",
  );
  add(
    "ملخص القرار",
    ["H09"],
    `دفعة ${buyer.quantity} طن خلال ${fmt(win.hours)} ساعة. الانبعاثات المتجنبة المقدّرة ${fmt(win.carbon)} كجم مكافئ CO₂. لا يتم حجز الموارد تلقائيًا.`,
    fmt(win.benefit),
    "جنيه توفير",
  );
  return steps;
}

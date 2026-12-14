import names from "../graph/names.json";
import { Row } from "../api";
export const title = (id: string) => (names as Row)[id] || id;
export const parts = [
  {
    id: "I",
    name: "ذكاء المصنع",
    color: "#55e6d3",
    task: "ما الذي ينتجه المصنع فعلًا؟",
    body: "يجمع قراءات العدادات وسجلات الإنتاج وشهادات المعامل. يوحّد الوحدات، ويربط كل دفعة بمصدرها، ثم يتحقق من اتزان الكميات قبل إصدار ملف المصنع وجواز الخامة.",
    benefit: "يعرف المصنع الكمية المتاحة للتبادل من دون نشر سجلاته الداخلية.",
    example:
      "إذا سجّل الميزان ١٢٬٠٠٠ كجم وطلب المشتري ١٢ طنًا، توحّد العقدة N02 الوحدات قبل المقارنة.",
    out: "ملف مصنع وجواز خامة",
  },
  {
    id: "G",
    name: "البنية المشتركة",
    color: "#76baff",
    task: "من يقدر يشوف البيانات ويستخدمها؟",
    body: "يسجّل الجهات وقدراتها ويجمع تعريفات المواد والمواصفات. يمر العرض بقرار صلاحيات قبل نشر الحقول المسموح بها في سجل العرض والطلب.",
    benefit:
      "تتبادل المصانع معلومات قابلة للمقارنة مع الاحتفاظ بسرية تفاصيل التشغيل.",
    example:
      "يمكن مشاركة نقاء الرقائق والكمية المتاحة مع مشترٍ محدد، مع حجب تفاصيل خط الإنتاج.",
    out: "عروض وطلبات مصرح بها",
  },
  {
    id: "O",
    name: "ذكاء الشبكة",
    color: "#c49aff",
    task: "أي جهات تقدر تنفّذ الصفقة معًا؟",
    body: "يبحث عن المواد المتوافقة ويختبر الجودة المباشرة، ثم يبني بدائل تشمل المعامل والمعالجين والمخازن والناقلين. يربط تكلفة كل خدمة وزمنها بالمسار المقترح.",
    benefit: "يكشف فرصة تبادل حتى لو احتاجت الخامة معالجة قبل التسليم.",
    example:
      "إذا كان النقاء أقل من المطلوب، يختبر مسارًا يمر بمعالج ثم يعيد فحص المواصفات بعد المعالجة.",
    out: "مسارات مرشحة وتكاليفها",
  },
  {
    id: "X",
    name: "الهندسة وبحوث العمليات",
    color: "#ffb65e",
    task: "أي خطة تحقق الهدف داخل القيود؟",
    body: "يفحص أهلية البدائل ويبني متغيّرات القرار والقيود ودالة الهدف. يحلّ مسألة التخصيص ويربطها بالجدولة والتدفقات عند الحاجة، ثم يراجع الخطة ويجهز سجل القرار.",
    benefit: "يمكن مراجعة سبب الاختيار وتحديد القيد الذي استبعد بديلًا أرخص.",
    example:
      "في محاكاة X1 يشغّل H02 نموذج MILP لاختيار دفعة كاملة تحقق أعلى توفير ضمن البدائل المؤهلة.",
    out: "خطة قابلة للمراجعة",
  },
];
export const kinds: Row = {
  neural: "شبكات عصبية",
  model: "نماذج وتحليلات",
  solver: "أدوات بحوث العمليات",
  gate: "بوابات تحقق",
  memory: "ذاكرة وفهارس",
  input: "مصادر إدخال",
  software: "مكوّنات برمجية",
};
export const status: Row = {
  unbound: "غير مربوط",
  handler: "معالج مدمج",
  solver: "محرك متاح",
  input: "مصدر بيانات",
  model_ready: "جاهز",
  active: "نشط",
  unimplemented: "غير منفذ",
};
export const refs: Row = {
  H03: [
    "Google OR-Tools · CP-SAT",
    "https://developers.google.com/optimization/scheduling/job_shop",
  ],
  H04: [
    "Google OR-Tools · VRPTW",
    "https://developers.google.com/optimization/routing/vrptw",
  ],
  H06: [
    "Google OR-Tools · Min Cost Flow",
    "https://developers.google.com/optimization/flow/mincostflow",
  ],
  H02: [
    "SciPy · HiGHS MILP",
    "https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.milp.html",
  ],
  O19: [
    "Hugging Face · MiniLM L12",
    "https://huggingface.co/sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2",
    "نموذج مقترح للمقارنة فقط، لم يُربط بالمشروع.",
  ],
  A04: [
    "Tesseract OCR · GitHub",
    "https://github.com/tesseract-ocr/tesseract",
    "مرجع لمحرك القراءة. لا توجد أوزان مربوطة.",
  ],
};

# حزمة ECOLOOP AI Workflows v0.3

**المسار الإلزامي داخل البرنامج:**

`ecoloop-workflows/ECOLOOP_AI_Workflows_v0.3/`

هذه الحزمة تحتوي على خرائط الـ Inner Factory وConnection Ground وOuter Network وEngineering، وتعريفات العقود، وإعدادات المكونات والموديلات والـ OR Solvers.

- 36 Workflow Maps: I0–I7 وG0–G9 وO0–O11 وX1–X5 وS0.
- 94 Component Nodes.
- 202 Directed Edges.
- 175 Data Contracts.
- 10 Model Slots و4 Solver Slots.

## سياسة التشغيل

- الـ Backend يقرأ الخرائط والإعدادات من هذا المجلد فقط.
- لا يوجد تنزيل تلقائي للموديلات أو اتصال Inference خارجي.
- الـ AI اختياري وعند الحاجة؛ قواعد التوافق والقيود الصلبة والـ OR Solvers هي المرجع النهائي للجدوى والتخصيص.
- النماذج غير المربوطة تظل Disabled ولا يتم الادعاء بأنها تعمل.
- حذف المجلد أو أي ملف مختوم أو تعديل محتواه يمنع تشغيل الـ Workflows.

## التحقق

يحتوي `manifest.json` على SHA-256 لكل ملف. البرنامج يتحقق من الحزمة عند بدء التشغيل وقبل تنفيذ أي Workflow. لإعادة ختم الحزمة بعد تعديل مقصود، استخدم:

`python scripts/seal_workflow_package.py`

ثم أعد تشغيل الاختبارات. لا تستخدم إعادة الختم لإخفاء تعديل غير مراجع.

# نشر ECOLOOP NEXUS على GitHub وRailway

هذه الحزمة معدّة كـ **Demo deployment** ببيانات صناعية اصطناعية. لا تستخدمها لتخزين بيانات مصانع حقيقية أو بيانات حساسة قبل تنفيذ مراجعة أمنية وتشغيلية منفصلة. لا تتضمن الحزمة أي بيانات دخول؛ وضع العرض يصدر جلسة Guest محدودة تلقائياً.

## ما الذي سيتم نشره؟

- خدمة واحدة من Dockerfile متعدد المراحل: بناء React باستخدام Node 22 ثم تشغيل FastAPI باستخدام Python 3.12.
- مجلد AI Workflows إلزامي داخل المستودع:
  `ecoloop-workflows/ECOLOOP_AI_Workflows_v0.3/`
- PostgreSQL مُدار من Railway لحفظ الحسابات والقرارات وسجل التشغيل.
- بيانات Connection Ground اصطناعية تضم 3,450 كياناً: 2,000 مصنع و1,000 معمل و300 مقدم نقل ولوجستيات و150 مقدم خدمة صناعية إضافياً.

## 1. رفع المشروع إلى GitHub

1. أنشئ Repository جديداً.
2. فك ضغط `ECOLOOP_NEXUS_RAILWAY_READY.zip`.
3. ارفع **محتويات المجلد** إلى جذر الـ Repository، بحيث يكون `Dockerfile` في الجذر مباشرة.
4. تأكد أن المسار التالي موجود في GitHub كما هو:
   `ecoloop-workflows/ECOLOOP_AI_Workflows_v0.3/manifest.json`
5. لا ترفع `.env` أو قواعد بيانات محلية أو أسرار.

## 2. إنشاء مشروع Railway

1. افتح Railway وأنشئ Project جديداً.
2. اختر Deploy from GitHub Repo واربط المستودع.
3. Railway سيكتشف `Dockerfile` الموجود في جذر المستودع ويبني صورة التطبيق.
4. أضف PostgreSQL Database Service إلى نفس المشروع.

## 3. متغيرات خدمة التطبيق

من خدمة التطبيق افتح Variables وأضف:

| Variable | Value |
|---|---|
| `ECOLOOP_DEMO_MODE` | `1` |
| `ECOLOOP_ISOLATED_DEMO` | `1` |
| `ECOLOOP_SECURE_COOKIE` | `1` |
| `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` |

إذا سميت قاعدة البيانات اسماً آخر، استبدل `Postgres` باسم الخدمة الفعلي في صيغة Railway Reference Variable.

**مهم:** لا توجد بيانات دخول مشتركة أو كلمة مرور افتراضية داخل الحزمة. في وضع Demo يصدر الخادم جلسة Guest محدودة تلقائياً، ولا يسمح هذا الدور بتسجيل كيانات أو تعديل ملفاتها. استخدم حسابات تشغيل منفصلة خارج وضع Demo لأي استخدام تشغيلي.

Railway يحقن `PORT` تلقائياً، و`start.py` يستمع عليه على `0.0.0.0`. لا تضف قيمة ثابتة لـ PORT إلا إذا كان لديك سبب محدد.

## 4. إعداد Healthcheck والدومين

في إعدادات خدمة التطبيق:
- Healthcheck Path: `/api/v1/health`
- Healthcheck Timeout: 300 seconds
- Generate Domain من Networking.

بعد نجاح النشر، افتح الدومين. ستبدأ جلسة العرض تلقائياً دون إدخال بيانات دخول.


## 5. التحقق بعد النشر

افتح:

- `/api/v1/health` — يجب أن يعيد `200`.
- `/api/docs` — توثيق API.
- `/api/v1/connection-ground/cairo` — دليل القاهرة الاصطناعي المرقّم.
- `/api/v1/connection-ground/matching-demo` — صفقة المطابقة الواحدة وملف التحقق ذي الأبعاد الثمانية.
- `/api/v1/architecture` — يجب أن يعرض فهرس المعمارية وخريطة الـ workflows.
- `/api/v1/connection-ground/ai-status` — يعرض حالة الـ workflows والـ Model Registry.

إذا لم يجد التطبيق حزمة الـ Workflows أو فشل التحقق من SHA-256، يمنع تشغيل الـ Workflows. يجب أن تبقى الحزمة في المسار المحدد ولا يعاد تسميتها.

## 6. ملاحظات تشغيلية مهمة

- استخدم PostgreSQL، ولا تعتمد على SQLite داخل حاوية Railway لأن نظام ملفات الحاوية ليس قاعدة بيانات دائمة.
- ابدأ بنسخة واحدة (replica) من التطبيق؛ الـ background job runner الحالي داخل العملية نفسها وليس طابوراً موزعاً متعدد العمال.
- لا تفعّل Horizontal Scaling قبل نقل الـ job queue إلى خدمة موزعة مثل Redis-backed worker، وإضافة locking/claim semantics مناسبة لـ PostgreSQL.
- بيانات المصانع والكيانات في هذا الإصدار Synthetic Demo Data وليست بيانات حقيقية.
- واجهة v1.5 بها صفحتان فقط: AI Architecture (استطلاع لكل العقد الـ94 والروابط الـ202)، وConnection Ground (مدينة القاهرة ثلاثية الأبعاد). واجهة Matching Lifecycle غير معروضة في هذا الإصدار، مع بقاء Backend المطابقة كما هو. Model Registry يظل Under Construction.
- Neural model slots في حزمة Workflows ما زالت غير مربوطة بملفات أوزان مدرّبة؛ لا تعرضها على أنها inference models نشطة. الـ demo يستخدم X1/H02 SciPy MILP / HiGHS. H03 وH04 وH06 معرّفة في المعمارية لكنها لا تُشغّل في صفقة العرض الحالية.
- بيانات المصانع والمعامل والناقلين والاختبارات والتصاريح والأسعار والإحداثيات التخطيطية كلها اصطناعية.
- وضع العرض يستخدم Guest session محدوداً للقراءة وتشغيل Matching showcase فقط. التسجيل وإدارة الحسابات التشغيلية ما زالا خارج نطاق هذه النسخة.
- لا تنشر بيانات مصانع حقيقية على هذا الـ demo.

## 7. تشغيل محلي عبر Docker

```bash
docker build -t ecoloop-nexus .
docker run --rm -p 8000:8000 \
  -e ECOLOOP_DEMO_MODE=1 \
  -e ECOLOOP_ISOLATED_DEMO=1 \
  ecoloop-nexus
```

افتح `http://localhost:8000`.

## Troubleshooting

- **Build fails:** راجع Docker build logs، خصوصاً تثبيت npm dependencies في مرحلة Node 22 ثم `requirements.txt` في مرحلة Python.
- **Healthcheck fails:** تأكد أن الخدمة تستمع على `0.0.0.0:$PORT` وأن Healthcheck Path هو `/api/v1/health`.
- **Database connection fails:** استخدم Railway reference variable `${{Postgres.DATABASE_URL}}` وتأكد أن قاعدة Postgres في نفس المشروع.
- **Workflow package blocked:** تأكد من رفع المجلد كاملاً دون حذف أو تعديل الملفات المختومة.
- **Guest session fails:** تأكد من تشغيل التطبيق مع `ECOLOOP_DEMO_MODE=1` وأن قاعدة البيانات قابلة للكتابة حتى يتم إنشاء جلسة العرض.

## Official Railway references

- Dockerfile deployments: https://docs.railway.com/builds/dockerfiles
- Healthchecks and `PORT`: https://docs.railway.com/deployments/healthchecks
- Railway variables and references: https://docs.railway.com/variables/reference
- PostgreSQL service: https://docs.railway.com/databases/build-a-database-service

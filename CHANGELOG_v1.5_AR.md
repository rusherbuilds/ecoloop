# ECOLOOP NEXUS v1.5 — واجهة المعمارية ومدينة القاهرة ثلاثية الأبعاد

## ما تغير في الواجهة

- الواجهة تحتوي على صفحتين فقط: AI Architecture وConnection Ground.
- AI Architecture يعرض جميع المكونات الـ94 وروابط الاعتماد الـ202 بدلاً من اختزال المكونات إلى عقد مجمعة.
- توزيع العقد حسب الـ workflow map داخل أربعة قطاعات: Inner Factory، Connection Ground، Outer Network، Engineering & OR.
- إضافة مسافات ثابتة بين الأعمدة والصفوف، وعناوين للقطاعات والـ workflow maps لتقليل التداخل.
- تحسين ألوان العقد والخطوط والخلفية إلى طابع tactical dark عالي التباين، مع بطاقات حادة وحدود واضحة.
- إصلاح TypeScript pointer traversal باستخدام `THREE.Object3D | null`.
- إضافة صفحة Connection Ground تستخدم مكوّن CesiumJS الموجود مسبقاً لعرض Google Photorealistic 3D Tiles وإسقاط 3,450 كياناً اصطناعياً على خريطة القاهرة.
- إضافة ملخص أعداد الكيانات ومفتش ملف الجهة عند اختيار علامة على الخريطة.

## ما لم يتغير

- لم تتغير ملفات Backend أو بيانات القاهرة أو AI workflow package أو OR configurations أو matching engine.
- واجهة Matching Lifecycle غير ظاهرة في هذا الإصدار؛ أصول المطابقة الخلفية محفوظة كما هي.
- AI Architecture استكشافية فقط ولا تشغل النماذج.
- تسجيل الجهات وModel Registry يظلان تحت الإنشاء.

## متطلبات صفحة المدينة

تحتاج صفحة المدينة إلى Google Maps Platform API Key مع تفعيل Map Tiles API وBilling، ويجب تقييد المفتاح بـ HTTP referrer وبـ Map Tiles API. المفتاح يُدخل وقت التشغيل ويُحفظ في `sessionStorage` للمتصفح الحالي فقط. Google 3D Tiles يتم بثها ولا يتم تنزيلها أو تخزينها محلياً. مواقع الكيانات اصطناعية حول مراكز المناطق الصناعية وليست عناوين مصانع حقيقية.

## التشغيل على Windows

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File ".\Run_ECOLOOP_Demo.ps1"
```

يستخدم المشغل `npm.cmd` مباشرة لتجنب حظر `npm.ps1` بسبب Execution Policy، ويعيد بناء الواجهة عند غياب علامة v1.5.

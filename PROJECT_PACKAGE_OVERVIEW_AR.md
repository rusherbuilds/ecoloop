# ECOLOOP NEXUS – Cairo Industrial Demo v1.0

## الهدف
نسخة استعراضية مركزة تعرض بنية ECOLOOP AI وعمليات Industrial Symbiosis على مجتمع صناعي اصطناعي يحاكي نطاق القاهرة الكبرى. لا تتضمن هذه النسخة نظاماً إنتاجياً أو ربطاً حقيقياً بمصانع أو نماذج عصبية مدربة.

## الواجهة: تبويبان فقط
1. **AI Architecture**: خريطة تفرعية للاستطلاع تعرض 36 workflow و94 component و202 dependency و175 contract، مع عقد H00-H10 الخاصة بمسار OR. اختيار العقدة يعرض الغرض والنمط والـ contract والمدخلات والمخرجات وdispatch. لا توجد أزرار لتشغيل المعمارية. Model Registry معلّم Under Construction.
2. **Connection Ground**: قاعدة كيانات القاهرة الاصطناعية، ببحث وفلاتر وصفحات وملف تفصيلي لكل كيان، ثم عملية Matching واحدة قابلة للتشغيل.

## قاعدة بيانات العرض
- 2,000 مصنع.
- 1,000 معمل اختبار صناعي.
- 300 شركة نقل ولوجستيات.
- 150 مقدم خدمة صناعية (معالجة، تدوير، مخازن، إدارة مخلفات، معالجة متخصصة، تجارة مواد ثانوية).
- الإجمالي 3,450 كياناً.
- 10 قطاعات صناعية و10 تجمعات/مناطق تخطيطية.
- ملف المصنع يشمل الطاقة والإنتاج والموارد، عروض المخلفات والمواد الثانوية، الطلب، الجودة، التوافر، التخزين، المعالجة، الماليات، البيئة، الامتثال، المخاطر والأدلة.
- ملف المعمل يشمل methods وscope وcapacity وturnaround وfees وsampling وchain-of-custody وcalibration وaccreditation simulation.
- ملف الناقل يشمل fleet وvehicle types وpayload وcoverage وroutes وservice modes وcosts وbackhaul وon-time وinsurance وhazmat وemissions.

## سيناريو المطابقة
- يختار النظام صفقة واحدة من بيانات مجتمع القاهرة: مورد واحد، مصنع مستقبِل واحد، ومعمل، وستة بدائل نقل/اختبار.
- candidate discovery يستخدم البيانات الاصطناعية الكاملة، ثم ينفذ X1/H02 (SciPy MILP / HiGHS) على مجموعة البدائل المحددة.
- نتيجة الاختبار: 6 بدائل، مسار واحد مختار، حالة Optimal، independent recheck ناجح.
- يظهر تقرير التحقق بالأبعاد الثمانية مع التفاصيل والمراجع وبصمة solver scope.
- مسار الصفقة المختار مباشر؛ لا يحتاج معالجة وسيطة أو تخزين وسيط وفق افتراضات الجودة الاصطناعية لهذه الحالة.

## ملاحظات تقنية
- API pagination: `/api/v1/connection-ground/cairo`.
- Entity detail: `/api/v1/connection-ground/cairo/entities/{entity_id}`.
- Matching: `POST /api/v1/connection-ground/matching-demo`.
- Architecture: `/api/v1/architecture`.
- OR engines المعرفة: H02 MILP/HiGHS، H03 CP-SAT، H04 VRPTW، H06 Min-Cost Flow. المطابقة الحالية تنفذ H02 فقط.
- Neural models غير مربوطة، والـ Registry غير مفعّل.

## التشغيل
راجع `START_HERE_AR.md` للتشغيل على Windows و`RAILWAY_DEPLOYMENT_AR.md` للنشر. Dockerfile يبني الواجهة باستخدام Node 22 ثم يشغل FastAPI على Python 3.12.

## تنبيه دقة
كل السجلات والكميات والأسعار والتحاليل والتصاريح والإحداثيات التخطيطية والانبعاثات افتراضية اصطناعية. لا يجوز تقديمها باعتبارها بيانات شركات حقيقية أو نتائج مختبر أو موافقات تنظيمية. المطابقة تحل candidate set محدوداً لصفقة العرض ولا تدّعي تحسين كل الشبكة أو تشغيلها إنتاجياً.

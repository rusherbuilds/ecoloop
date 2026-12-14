# ECOLOOP NEXUS — تصدير سياق المحادثة إلى Codex

> هذا مستند تسليم منظم مستخلص من سياق المحادثة المتاح، وليس تفريغاً حرفياً لكل رسالة. بعض الرسائل القديمة في سجل المحادثة كانت مختصرة/مطوية، لذلك يحفظ هذا المستند القرارات والمتطلبات الفنية المؤكدة والاتجاه النهائي للمشروع.

## 1. تعريف المشروع
**ECOLOOP** هو نظام لبناء Industrial Connection Ground واتخاذ قرارات Industrial Symbiosis باستخدام AI هجين + Operations Research.

الفكرة: مخلفات مصنع قد تكون مادة خام لمصنع آخر. النظام يبني ملفات رقمية للمصانع والجهات المساندة، يكتشف فرص التبادل، ثم يقارن سيناريوهات المورد/المستقبل/الفحص/المعالجة/التخزين/النقل للوصول إلى أفضل حل ضمن القيود الفنية والمالية واللوجستية والبيئية والتنظيمية.

اسم المشروع البرمجي: **ECOLOOP NEXUS**.
اسم الفريق في سياق الهاكاثون: **Bravo One**.
المسابقة: AOU AI Summit 2026، Track: Agentic AI & Autonomous Intelligent Systems.
أعضاء الفريق الذين ذكرهم المستخدم: مصطفى أيمن، محمد حسام، مروة محمد، سارة سامح، مريم عماد.
هذه التفاصيل سياق للمشروع وليست متطلبات واجهة المستخدم.

## 2. الفلسفة الأساسية
- On-prem: بيانات المصنع تبقى داخل بنيته، ولا تُرسل إلى خدمة سحابية افتراضياً.
- Zero/Low Adoption Barrier: يتكيف النظام مع أنظمة المصنع الحالية قدر الإمكان بدلاً من فرض استبدالها.
- لا يعتمد على LLM prompt wrapper عام؛ المطلوب AI + OR رياضي قابل للقياس والتفسير.
- النماذج العصبية مساعدة في مهامها (تصنيف/تنبؤ/استخراج/تقدير)، بينما قرارات التخصيص والمطابقة المقيدة يجب أن تمر عبر Optimization/OR Solver.
- Model Registry والتسجيل الفعلي للمصانع ما زالا Under Construction في نسخة العرض؛ Architecture Exploration read-only.
- بيانات العرض اصطناعية ويجب وسمها بوضوح.

## 3. أنظمة المصنع التي يتكامل معها Inner System
المصانع لديها أنظمة قائمة تجمع بيانات التشغيل:
- ERP: المخزون والمشتريات والمبيعات والتكاليف.
- MES: الإنتاج الفعلي والعمليات والـ Batches.
- SCADA / PLC: القراءات الحية والمعدات والتحكم.
- LIMS / QMS: التحاليل والجودة والتركيب الكيميائي.
- CMMS / EAM: المعدات والصيانة والاعتمادية.
- EHS: البيئة والمخلفات والامتثال.
- WMS / Logistics / Documents: المخازن والنقل والشحن وملفات Excel/PDF والشهادات.

الـ Inner System يكتسب البيانات من الأنظمة المتاحة أو الإدخال اليدوي، ثم:
1. Data acquisition / extraction.
2. Normalization.
3. Validation.
4. Process understanding: تحديد المنتجات والمخلفات والمواد الثانوية من كل مرحلة إنتاج.
5. Digital Factory Profile / Material Passport.
6. Continuous learning: مراقبة التغيرات وتحسين توقعات الإنتاج والمخلفات والموارد المتاحة.

## 4. Connection Ground وOuter System
- Connection Ground هو الشبكة التي تضم الملفات الرقمية للمصانع والمعامل وشركات النقل والحلول اللوجستية والمخازن والمعالجين ومقدمي الخدمات والتجار/الوسطاء.
- Outer Network Intelligence مسؤولة عن معالجة بيانات الجهات، mapping للعناصر، status/compatibility analysis، ثم اكتشاف فرص Industrial Symbiosis.
- عند وجود عدد كبير من الجهات، يبحث النظام عن matching متعدد الأطراف، وليس فقط مصنع لديه شحنة ومصنع لديه طلب.
- قد تكون المادة مناسبة فنياً لكن المعالجة أو النقل أو التخزين يجعل الصفقة غير اقتصادية؛ لذلك يجب اختبار سيناريوهات متعددة.

## 5. AI + OR Architecture
المستخدم يريد Hybrid Architecture مرنة، تستخدم كل تقنية في الوقت المناسب:
- AI/Neural Networks لمهام مثل extraction، classification، quality prediction، demand/supply forecasting، anomaly/risk scoring وغيرها بحسب ملفات الـ workflow الفعلية.
- OR Tools / Mathematical Optimization لحل تخصيص الموارد والقيود ومقارنة البدائل.
- المطلوب تشغيل الـ workflows والـ OR components الموجودة في المشروع، لا اختراع أسماء أو ادعاء تشغيل نموذج غير مربوط.
- H02 / MILP adapter مذكور في وصف `backend/connection_ground.py` في خط الأساس؛ على Codex فحص التنفيذ الحقيقي قبل الاعتماد عليه.
- لا توجد أوزان مدربة بالضرورة في الحزمة؛ Model Registry تحت الإنشاء. يجب توضيح أي model unbound أو fallback.

## 6. الأبعاد الثمانية لكل Matching
كل Match/Deal يجب أن يحمل ملف تحقق يضم:

1. **Mathematical Validation:** إثبات الحل الأفضل رياضياً ضمن القيود والبيانات المحددة، مع objective/constraints/status ومقارنة البدائل.
2. **Technical Feasibility:** توافق المادة ومواصفاتها وجودتها وكميتها مع المصنع المستقبِل.
3. **Financial Validation:** التكلفة الإجمالية والعائد والتوفير وصافي الجدوى.
4. **Logistics Validation:** النقل والتخزين والمعالجة والمسارات والأطراف الثالثة بأقل تكلفة ممكنة.
5. **Environmental Impact:** كمية المخلفات المستغلة والموارد البديلة والانبعاثات المتجنبة.
6. **Regulatory Compliance:** التراخيص والاشتراطات المرتبطة بالمادة والنشاط؛ في الديمو تكون افتراضية بوضوح.
7. **Risk & Reliability Assessment:** مخاطر الجودة والتأخير واستمرارية التوريد وموثوقية الموردين.
8. **Evidence & Traceability:** مصدر كل معلومة ومستند وحساب بحيث يمكن تدقيق النتيجة.

## 7. قرارات تجربة العرض النهائية
المستخدم حسم أن الـ Demo النهائي في المرحلة الحالية يحتوي على **صفحتين فقط**:

### الصفحة الأولى: AI Architecture
- مساحة عمل graph شبيهة بـ n8n workspace.
- عرض كامل للـ AI architecture وOR tools كعقد Nodes وروابط Dependencies.
- كل workflow/model/neural network/solver/element ظاهر ومفهوم.
- المستخدم يريد أن يستكشف كل node ويشاهد التفاصيل.
- Read-only / Exploration فقط؛ لا يوجد تشغيل نماذج أو تسجيل من هذه الصفحة.
- لا يريد قوائم جانبية كثيرة مشتتة.
- React + Three.js مستخدمان في المشروع الحالي.
- مشكلة متكررة في النسخ السابقة: Nodes كثيرة متداخلة/overlapped، وبعض العقد/النصوص غير واضحة. هذه مشكلة قبول أساسية يجب حلها هندسياً وليس بتغيير الألوان فقط.
- المطلوب Layout حقيقي non-overlapping (مثل ELK Layered) مع partitions/lanes، spacing، routed edges، zoom/pan/fit، Inspector.
- الستايل: Dark tactical command-center، sharp/high contrast، cyan/amber/red/violet، إحساس واجهة لعبة عسكرية حديثة/Call of Duty من حيث الحدة والإخراج، دون نسخ أصول أو شعارات اللعبة.
- العربية RTL في الواجهة كلها، مع الإبقاء على المصطلحات التقنية الأساسية.

### الصفحة الثانية: Connection Ground
- يجب أن تكون مدينة صناعية خيالية ثلاثية الأبعاد، وليس Google API placeholder ولا صورة PNG ثابتة.
- المستخدم لا يريد آلاف العناصر كنقاط متراكمة. يريد عشرات الكيانات فقط، لكن كل كيان غني ببيانات واقعية محاكاة.
- آخر توزيع مقترح في النقاش (قابل للتعديل، والإجمالي 60):
  - 24 مصنعاً
  - 10 معامل
  - 8 شركات نقل/حلول لوجستية
  - 6 جهات معالجة طرف ثالث
  - 5 مخازن
  - 4 منشآت إعادة تدوير
  - 3 تجار/وسطاء صناعيين
- يجب أن تكون المدينة نفسها ظاهرة في الخلفية بجودة عالية، مع هيكل خريطة مفهوم: طرق رئيسية وفرعية، تقاطعات، بلوكات، مناطق صناعية، منطقة معامل، مجمع لوجستي، مخازن، معالجة وتدوير.
- Viewport ثلاثي الأبعاد تفاعلي: Orbit / Pan / Zoom / select.
- كل نوع جهة له مجسم/رمز/لون واضح ومختلف، والضغط على العنصر يعرض Digital Profile.
- Night cinematic view، dark navy/black، cyan/amber/red/violet neon، إضاءة مبانٍ وشوارع وضباب خفيف وعمق. يجب أن تظل التفاصيل واضحة ولا يطمسها bloom.
- لا حاجة إلى Google Maps API Key؛ الأفضل procedural local city في Three.js حتى تعمل محلياً دون مفاتيح خارجية.

## 8. أهم قرار بيانات: Matching يجب أن يأتي من نفس الـ Mock Dataset
المستخدم شدد على أن البيانات المعروضة لكل مصنع ومعمل وشركة نقل ومعالج هي نفسها التي بُني عليها الـ Matching.
- لا يجوز وجود mock dataset للمدينة ونتيجة Matching مكتوبة يدوياً أو مولدة من dataset آخر.
- يجب أن يكون هناك canonical dataset واحد يقرأ منه Backend والـ City viewport والـ Entity Inspector والـ Matching engine.
- كل كيان يجب أن يحمل معرفاً ثابتاً ID.
- الصفقة الواحدة يجب أن تشير إلى IDs موجودة فعلاً في dataset، وتظهر تلك الجهات نفسها على المدينة.
- يجب أن تتأثر أهلية الصفقة/نتيجة المطابقة إذا تغيرت كمية أو جودة أو سعر أو مسافة أو سعة أحد الأطراف، لإثبات أنها ليست hard-coded.
- السيناريو المقترح متعدد الأطراف: مصنع مورد → معمل فحص → معالج طرف ثالث عند الحاجة → مخزن عند الحاجة → شركة نقل → مصنع مستقبِل.
- يجب عرض route والجهات المشاركة والبدائل وأسباب الرفض على المدينة.
- عرض matching واحد فقط كـ demo operation داخل صفحة Connection Ground (panel/overlay أو detail view). **لا تضف صفحة ثالثة مستقلة** لأن أحدث قرار هو صفحتان فقط.
- أظهر نتائج الأبعاد الثمانية المذكورة أعلاه بأرقام ومعادلات ومصادر قابلة للتتبع.

## 9. اللغة والتصميم
- كل الموقع بالعربية: navigation، العناوين، الأزرار، الفلاتر، cards، inspectors، tooltips، loading/error/empty states.
- RTL مضبوط.
- لا تستخدم HTML default white buttons/inputs. كل controls يجب أن تكون من design system واحد.
- Transitions ناعمة وmicro-interactions واضحة.
- لا تكثر القوائم والخيارات؛ المستخدم يريد تجربة مباشرة ومختصرة.

## 10. سجل النسخ والأخطاء السابقة
- تم تداول إصدارات v1.0 إلى v1.6.1.
- ملفات سابقة تضمنت Google 3D Tiles placeholder/API key، ثم محاولة مدينة procedural، لكن النتيجة المرئية بقيت grid/نقاط كثيرة وليست مدينة مرضية.
- مشاكل AI graph overlap تكررت في لقطات الشاشة؛ لا تعتبر تغيير الألوان أو وضع 3 أعمدة إصلاحاً كافياً.
- مشكلة Windows PowerShell: `npm` يستدعي `npm.ps1` ويُحظر بسبب ExecutionPolicy؛ استخدم `npm.cmd`.
- كان هناك مسار Frontend صحيح `frontend\src\ArchitectureWorkspace.tsx` وليس `src\ArchitectureWorkspace.tsx`.
- تم ذكر Workflow integrity error بسبب 21 ملف YAML. خط الأساس الحالي `v1.6.1_WORKFLOW_PACKAGE_RESTORED.zip` يحتوي بالفعل على ملفات patch الـ21 نفسها، وقد تم التحقق من تطابق SHA-256 لكل ملف بين الـ package والـ patch. لا تحذفها ولا تستبدلها.
- في النسخة المتاحة، الملفات الرئيسية تشمل:
  - `frontend/src/ArchitectureWorkspace.tsx`
  - `frontend/src/CairoCityPage.tsx`
  - `frontend/src/Cairo3DMap.tsx`
  - `frontend/src/Demo.tsx`
  - `backend/cairo_demo.py`
  - `backend/connection_ground.py`
  - `demo/` بيانات المحاكاة
  - `ecoloop-workflows/ECOLOOP_AI_Workflows_v0.3/`
- `frontend/package.json` في خط الأساس يضم React 18.3.1 وThree.js 0.170.0 وVite 6.4.1 وTypeScript 5.7.2. لا يظهر `elkjs` ضمن dependencies الحالية؛ أضفه فقط إذا اخترت ELK layout فعلاً.

## 11. آخر طلب صريح من المستخدم
تنفيذ نسخة محسنة بسرعة وفق الآتي:
1. خريطة مدينة صناعية ثلاثية الأبعاد ذات بنية حقيقية/مقروءة، وليس grid نقاط.
2. تقليل عدد العناصر المعروضة إلى عشرات، لا آلاف.
3. جعل المدينة نفسها خلفية واضحة وفاخرة في الـ viewport.
4. ملفات Mock كاملة وواقعية لكل مصنع ومعمل وشركة نقل/لوجستيات ومعالج/مخزن/Recycler/Trader.
5. إجراء Matching واحد فعلي مبني على نفس البيانات المعروضة.
6. إصلاح Node overlap في AI Architecture بشكل جذري.
7. الموقع كله عربي، RTL، مع تصميم controls وfilters وpanels وsmooth transitions.
8. صفحتان فقط: AI Architecture وConnection Ground.

## 12. ما يجب أن يسلّمه Codex
- كود فعلي قابل للتشغيل، وليس وصفاً أو mock screenshot.
- تحديث المشروع مع الحفاظ على ملفات workflow والـ manifests.
- `CHANGELOG_v1.7_AR.md`.
- تقرير اختبارات صريح بنتائج فعلية.
- لقطات شاشة للصفحتين بعد التشغيل.
- أمر PowerShell واحد للتشغيل، باستخدام `npm.cmd` وتحقق من build محدث.
- توضيح أي جزء لم يكتمل، وأي Solver/Model غير مربوط.

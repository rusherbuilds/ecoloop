# ECOLOOP NEXUS — Matching Lifecycle Demo

## واجهة العرض

هذا المستند يشرح أصول Matching Lifecycle الموجودة في Backend. في واجهة v1.5 لا توجد صفحة Matching Lifecycle؛ الواجهة تعرض AI Architecture وConnection Ground فقط. لا توجد واجهة تسجيل أو إدارة حسابات؛ الوصول Guest محدود، والـ Model Registry يظل Under Construction.

## دورة الصفقة

1. **CD-00 — Candidate Deal Intake:** فحص المجتمع الصناعي الاصطناعي وتكوين صفقة مورد/مستقبل واحدة، مع تسجيل Offer وDemand references وبدائل المسارات.
2. **G9 — Industrial Network Snapshot:** تثبيت نطاق الكيانات المشاركة في الصفقة والبدائل المرتبطة بها.
3. **O03-FALLBACK — Opportunity Discovery:** اكتشاف بدائل التبادل باستخدام Material Ontology وقواعد حتمية. Neural retrieval غير مربوط في هذا الـ Demo.
4. **O06 — Technical Feasibility Gate:** فحص هوية المادة ومواصفات الجودة والقيود الفنية.
5. **O10-O11 — Multi-Party Route Assembly:** ربط بدائل المعالجة والمعمل والناقل والتخزين حيث تتطلب الصفقة ذلك.
6. **H01 — MILP Model Construction:** إنشاء Decision Variables وConstraints وObjective Function.
7. **X1/H02 — Mathematical Optimization:** تنفيذ MILP باستخدام SciPy MILP / HiGHS.
8. **H07-CHECK — Independent Feasibility Recheck:** إعادة فحص الكميات والطاقات والقيود المشتركة بصورة مستقلة.
9. **Eight-Dimensional Evidence Dossier:** عرض نتائج Mathematical, Technical, Financial, Logistics, Environmental, Regulatory, Risk & Reliability, Evidence & Traceability.
10. **Proposed Industrial Match:** إظهار المسار المختار كمقترح صفقة، مع إبقاء الموافقة التجارية والتحقق الواقعي خارج نطاق المحاكاة.

## ما تعرضه الواجهة

- قائمة مراحل قابلة للتحديد والتنقل.
- Candidate Deal Snapshot: المورد، المصنع المستقبل، المادة، Offer/Demand references.
- عدد الكيانات التي تم البحث داخلها، وعدد بدائل المسارات، والمرشحين المؤهلين.
- أعداد Decision Variables والقيود وعدد المرشحين داخل نموذج MILP.
- حالة solver وrelative gap ووقت التنفيذ عند إرجاعها.
- عدد اختبارات التحقق المستقل والإخفاقات.
- تفاصيل الأدلة الثمانية في صورة JSON قابلة للفحص.
- Runtime pipeline trace وSolver scope hash.

## حدود الدقة

جميع البيانات اصطناعية. الـ 3,450 كياناً تمثل مجتمع القاهرة الافتراضي؛ يتم بناء صفقة عرض واحدة وبدائل مسارات محدودة لها. لا يعني ذلك حل كل التبادلات الممكنة بين جميع الكيانات. H02 هو المحرك المنفذ فعلياً؛ نماذج AI العصبية غير مربوطة، وحقول التراخيص والامتثال والاختبارات المعملية محاكاة وليست إثباتات حقيقية. المقترح النهائي يحتاج موافقة الأطراف وتحققاً واقعياً قبل أي التزام تجاري.

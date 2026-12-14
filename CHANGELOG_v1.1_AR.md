# ECOLOOP NEXUS Cairo Demo — v1.1

## التغيير الرئيسي
تمت إضافة قسم مستقل لاستعراض Matching Lifecycle مع الإبقاء على نطاق المنتج محدوداً بثلاثة أقسام فقط:

1. AI Architecture — استكشاف فقط، Read-only.
2. Connection Ground — قاعدة القاهرة الاصطناعية واستعراض الكيانات وتشغيل Matching showcase.
3. Matching Lifecycle — تتبع دورة الصفقة من Candidate Deal Intake إلى Proposed Industrial Match.

## Lifecycle trace
- CD-00 Candidate Deal Intake.
- G9 Industrial Network Snapshot.
- O03-FALLBACK Opportunity Discovery.
- O06 Technical Feasibility Gate.
- O10-O11 Multi-Party Route Assembly.
- H01 MILP Model Construction.
- X1/H02 Mathematical Optimization.
- H07-CHECK Independent Feasibility Recheck.
- Eight-Dimensional Evidence Dossier.
- Proposed Industrial Match.

## بيانات التشغيل
تعرض الواجهة بيانات الـ Backend الفعلية الخاصة بالتشغيل: حجم المجتمع الصناعي الاصطناعي، عدد بدائل المسارات، مراجع العرض والطلب، أعداد المتغيرات والقيود، حالة Solver، Relative Gap، زمن التنفيذ، عدد فحوص التحقق، وملف الأدلة الثمانية.

## ما لم يتغير
- 2,000 مصنع، 1,000 معمل، 300 شركة نقل ولوجستيات، و150 مقدم خدمة صناعية إضافياً.
- AI Architecture وModel Registry يظلان للاستطلاع فقط / Under Construction.
- بيانات القاهرة كلها Synthetic.
- H02 SciPy MILP / HiGHS هو المحرك المستخدم في الصفقة التجريبية؛ لا يتم الادعاء بتشغيل Neural Models أو H03/H04/H06 في هذا السيناريو.
- Guest demo بدون credentials ثابتة، والتسجيل ما زال معطلاً.

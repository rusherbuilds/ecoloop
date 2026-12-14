# AGENTS.md — ECOLOOP NEXUS

اقرأ `CODEX_TASK_AR.md` و`CHAT_CONTEXT_EXPORT_AR.md` قبل تعديل المشروع. هذان المستندان هما مرجع التسليم من محادثة المستخدم.

الأولوية:
1. افحص الكود والـ manifests والـ workflows والـ OR solver والبيانات الحالية قبل التعديل.
2. لا تحذف أو تغيّر ملفات `ecoloop-workflows/ECOLOOP_AI_Workflows_v0.3` أو manifest دون ضرورة موثقة.
3. المطلوب النهائي صفحتان فقط: AI Architecture وConnection Ground.
4. يجب أن يكون Matching واحداً فعلياً ومبنياً على نفس dataset الذي يعرضه الـ 3D city viewport.
5. أصلح node overlap بخوارزمية layout واختبار هندسي، وليس بتغيير CSS عشوائي.
6. ابنِ مدينة procedural حقيقية في Three.js دون Google API key، مع عشرات الكيانات فقط.
7. كل واجهة المستخدم بالعربية RTL.
8. شغّل build والاختبارات فعلياً. لا تدّعِ نجاح شيء لم تنفذه.
9. لا تضف credentials أو أسراراً. لا تغيّر backend/AI/OR logic خارج نطاق المطلوب.

import { useState } from "react";
import { Row, download } from "../api";
import { title } from "./catalog";
import { Scope, size } from "./context";
import { advice, patterns } from "./advice";

export function ScopeInspector({ context }: { context: Scope }) {
  const [focus, choose] = useState("");
  const { view, nodes, incoming, outgoing, raw } = context;
  const key = view.workflow_id;
  const payload = focus
    ? {
        workflow_id: key,
        component: nodes.find((n) => n.id === focus),
        edges: [...view.edges, ...incoming, ...outgoing].filter(
          (e) => e.from === focus || e.to === focus,
        ),
      }
    : { view, nodes, incoming, outgoing };
  const bytes = focus ? size(payload) : context.bytes;
  const ratio = bytes / raw;
  return (
    <>
      <h2>ما الذي يحتاجه هذا الفرع؟</h2>
      <label className="focusRow">
        نطاق البيانات
        <select value={focus} onChange={(e) => choose(e.target.value)}>
          <option value="">الفرع كاملًا · {nodes.length} مكوّنًا</option>
          {nodes.map((n) => (
            <option key={n.id} value={n.id}>
              {n.id} · {title(n.id)}
            </option>
          ))}
        </select>
      </label>
      <p>
        {focus
          ? "يضم السياق تعريف المكوّن المختار وروابطه المباشرة داخل الفرع وعند حدوده."
          : "يجمع السياق مكوّنات الفرع وروابطها والبيانات المتبادلة مع الفروع الأخرى."}
      </p>
      <div className="io" aria-live="polite">
        {[
          [raw, "دليل العرض لكل الأنظمة"],
          [bytes, "سياق " + (focus || key)],
        ].map(([n, label]) => (
          <div key={label}>
            {label}
            <h2>{Number(n).toLocaleString("en-US")} بايت</h2>
            <div className="volume">
              <i style={{ width: (100 * Number(n)) / raw + "%" }} />
            </div>
          </div>
        ))}
      </div>
      <p>
        انخفاض حجم JSON بنسبة {(100 * (1 - ratio)).toFixed(1)}٪ مقارنة بدليل
        العرض. يخص القياس البيانات المجهّزة محليًا قبل تنسيق ملف التنزيل. التكلفة
        المالية واستهلاك ذاكرة الجهاز غير مقاسَين.
      </p>
      <button
        className="exportScope"
        onClick={() =>
          download(
            [key, focus, "context"].filter(Boolean).join("-") + ".json",
            payload,
          )
        }
      >
        تنزيل السياق الحالي
      </button>
      <h3>اقتراح لتحسين تشغيل {key}</h3>
      <p>{advice[key]}</p>
      <details>
        <summary>مراجع تصميم السياق والذاكرة</summary>
        <p>
          توضح الروابط أفكارًا منشورة استلهمنا منها الوظائف المحلية أدناه. لا
          يتصل العرض بهذه الخدمات ولا يرسل لها بيانات.
        </p>
        {patterns.map(([name, idea, href]) => (
          <a
            className="rel"
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <bdi dir="ltr">{name}</bdi> ↗　 ·　{idea}
          </a>
        ))}
      </details>
    </>
  );
}

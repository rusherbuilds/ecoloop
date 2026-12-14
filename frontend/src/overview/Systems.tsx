import { Row } from "../api";
import { systems } from "./context";

function Drawing({ outer }: { outer: boolean }) {
  const tint = outer ? "#ffad59" : "#4af4d7";
  const key = outer ? "city" : "plant";
  function tower(x: number, y: number, w: number, h: number, index: number) {
    const r = w * 0.49;
    return (
      <g
        transform={`translate(${x} ${y})`}
        key={index}
        stroke={tint}
        strokeWidth=".9"
        strokeLinejoin="round"
      >
        <path
          d={`M0 0l${-w} ${-r}v${-h}l${w} ${r}Z`}
          fill={outer ? "#512f21" : "#0a5051"}
        />
        <path
          d={`M0 0l${w} ${-r}v${-h}l${-w} ${r}Z`}
          fill={outer ? "#302327" : "#0a2436"}
        />
        <path
          d={`M0 ${-h}l${-w} ${-r}l${w} ${-r}l${w} ${r}Z`}
          fill={outer ? "#966039" : "#197c75"}
        />
        {Array.from({ length: Math.floor(h / 6) }, (_, j) => (
          <path
            key={j}
            d={`M${-w + 3} ${-4 - j * 6 - r}l${w - 6} ${r - 3}m6 0l${w - 6} ${3 - r}`}
            opacity={j % 3 ? 0.7 : 0.32}
            strokeWidth="1.6"
          />
        ))}
      </g>
    );
  }
  const pins = outer
    ? [
        [72, 117],
        [151, 59],
        [366, 57],
        [436, 119],
        [340, 177],
        [157, 173],
      ]
    : [
        [80, 103],
        [149, 62],
        [357, 65],
        [429, 107],
        [355, 177],
        [151, 178],
      ];
  return (
    <svg
      className="blueprint"
      viewBox="0 0 510 215"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id={key} width="34" height="17" patternUnits="userSpaceOnUse">
          <path
            d="M0 8.5L17 0L34 8.5L17 17Z"
            stroke={tint}
            strokeWidth=".4"
            opacity=".3"
          />
          <circle cx="17" r="1" fill={tint} />
        </pattern>
      </defs>
      <rect width="510" height="215" fill={"url(#" + key + ")"} />
      {[72, 130, 186].map((r) => (
        <ellipse
          key={r}
          cx="255"
          cy="112"
          rx={r}
          ry={r * 0.48}
          stroke={tint}
          opacity=".38"
          strokeDasharray={r === 130 ? "4 6" : ""}
        />
      ))}
      {pins.map(([x, y], i) => (
        <g key={i}>
          <path
            d={
              outer
                ? `M255 108Q${x} ${y - 63} ${x} ${y}`
                : `M255 110L${(x + 255) / 2} ${y}H${x}`
            }
            stroke={tint}
            opacity=".8"
            strokeDasharray="5 4"
            className="stream"
          />
          <ellipse cx={x} cy={y} rx="16" ry="7" fill="#0c1b27" stroke={tint} />
          {outer ? (
            tower(x, y, 10, i % 2 ? 17 : 11, i)
          ) : (
            <circle cx={x} cy={y} r="4" fill={tint} />
          )}
        </g>
      ))}
      {tower(255, 174, 93, 8, 1)}
      {outer ? (
        <>
          {tower(215, 132, 24, 39, 2)}
          {tower(289, 135, 27, 54, 3)}
          {tower(251, 117, 21, 68, 4)}
          {tower(250, 152, 21, 22, 5)}
        </>
      ) : (
        <>
          {tower(238, 133, 45, 34, 2)}
          {tower(285, 115, 31, 42, 3)}
          {tower(271, 148, 27, 24, 4)}
          {[213, 234].map((x, i) => (
            <g key={x} stroke={tint}>
              <rect
                x={x}
                y={42 + i * 10}
                width="12"
                height="42"
                fill="#0b3e49"
              />
              <ellipse cx={x + 6} cy={42 + i * 10} rx="6" ry="3" fill={tint} />
              <path d={`M${x} ${53 + i * 10}h12m-12 6h12`} />
            </g>
          ))}
        </>
      )}
    </svg>
  );
}
export function Systems({ d, enter }: { d: Row; enter: (k: string) => void }) {
  return (
    <div className="entry">
      <div className="eyebrow">دليل المعمارية　 /　 ECOLOOP NEXUS</div>
      <h1>استعراض المعمارية</h1>
      <p>اختر نطاق العمل لتتبّع البيانات من مصدرها إلى القرار.</p>
      <div className="portals">
        {systems.map((s, i) => {
          const nodes = d.components.filter((n: Row) =>
            s.keys.includes(n.map[0]),
          );
          const flows = d.views.filter((v: Row) =>
            s.keys.includes(v.workflow_id[0]),
          );
          return (
            <button
              className="portal"
              key={s.id}
              style={{ "--accent": s.color } as React.CSSProperties}
              onClick={() => enter(i ? "G1" : "I1")}
            >
              <div className="bar">
                <small>النظام {i ? "الخارجي" : "الداخلي"}</small>
                <code dir="ltr">0{i + 1} / 02</code>
              </div>
              <Drawing outer={!!i} />
              <div className="portalBody">
                <div className="bar">
                  <strong dir="ltr">{s.name}</strong>
                  <span>↖</span>
                </div>
                <h2>{s.ar}</h2>
                <p>{s.text}</p>
                <div className="totals">
                  <span>
                    <b>{flows.length}</b> مسار عمل
                  </span>
                  <span>
                    <b>{nodes.length}</b> مكوّن
                  </span>
                  <span>
                    <b>
                      {
                        nodes.filter((n: Row) =>
                          ["model", "neural"].includes(n.kind),
                        ).length
                      }
                    </b>{" "}
                    نماذج وشبكات
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

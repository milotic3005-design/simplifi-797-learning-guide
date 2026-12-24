// Shared pieces for the lesson diagrams.
// Every SVG uses a 360-unit-wide canvas so 13-unit labels stay about 13px on a phone.
import { useId } from "react";
import { C } from "./palette";

export function Svg({ h, label, children, max = 480 }) {
  return (
    <svg viewBox={`0 0 360 ${h}`} role="img" aria-label={label} className="lv-svg" style={{ maxWidth: max }}>
      {children}
    </svg>
  );
}

// Text label. `t` may be an array of lines.
export function T({ x, y, t, size = 13, w = 400, fill = C.ink, a = "start", lh = 1.25 }) {
  const lines = Array.isArray(t) ? t : [t];
  return (
    <text x={x} y={y} fontSize={size} fontWeight={w} fill={fill} textAnchor={a}>
      {lines.map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l}</tspan>)}
    </text>
  );
}

export function Box({ x, y, w, h, fill = C.paper, stroke = C.ink, sw = 1.5, r = 3, dash }) {
  return (
    <>
      {!dash && fill !== "none" && <rect x={x} y={y + 2.4} width={w} height={h} rx={r} className="pa-shadow" />}
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={sw} strokeDasharray={dash} />
    </>
  );
}

// Arrow along a path. Set `flow` for the moving-dash airflow look.
export function Arrow({ d, color = C.air, sw = 2, flow, dash }) {
  const id = useId();
  return (
    <>
      <defs>
        <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M0 0 10 5 0 10z" fill={color} />
        </marker>
      </defs>
      <path d={d} fill="none" stroke={color} strokeWidth={sw} strokeDasharray={dash} className={flow ? "lv-flow" : undefined} markerEnd={`url(#${id})`} />
    </>
  );
}

export function Badge({ x, y, t, color = C.ink, r = 12 }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} />
      <text x={x} y={y + 4.5} fontSize="13" fontWeight="700" textAnchor="middle" fill={C.paper}>{t}</text>
    </g>
  );
}

export function Figure({ title, caption, children }) {
  return (
    <figure className="lv-fig">
      <div className="lv-fig-title">{title}</div>
      {children}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function Toggle({ options, value, onChange, label }) {
  return (
    <div className="lv-toggle" role="group" aria-label={label}>
      {options.map(([id, text]) => (
        <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}>{text}</button>
      ))}
    </div>
  );
}

export function DoDont({ good, bad }) {
  return (
    <div className="lv-dd">
      {[["good", "Do", good], ["bad", "Don't", bad]].map(([k, word, item]) => (
        <div key={k} className={`lv-dd-card is-${k}`}>
          <div className="lv-dd-word"><span aria-hidden="true">{k === "good" ? "✓" : "✕"}</span> {word}</div>
          {item.art}
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}

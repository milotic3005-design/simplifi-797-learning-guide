// Cut-paper things that the pictures, the moving scenes and the home page share.
// Each stands around its own middle at (x, y) unless noted; `s` is its size and `turn` its rotation.
// A sheet of paper = a shadow shape under it + a coloured face with a thin edge. Colors are --a-* in art.css.

const v = (name) => `var(--a-${name})`;
const at = (x, y, s = 1, turn = 0) => `translate(${x} ${y})${turn ? ` rotate(${turn})` : ""}${s === 1 ? "" : ` scale(${s})`}`;

export const Put = ({ x = 0, y = 0, s, turn, children }) => <g transform={at(x, y, s, turn)}>{children}</g>;

/** Any outline, cut from paper. */
export function Sheet({ d, f = "piece", e = "line", sw = 1.3, lift = 2.6 }) {
  return (
    <>
      {lift > 0 && <path d={d} transform={`translate(0 ${lift})`} className="pa-shadow" />}
      <path d={d} fill={v(f)} stroke={v(e)} strokeWidth={sw} strokeLinejoin="round" />
    </>
  );
}
export function Card({ x, y, w, h, r = 5, ...rest }) {
  return <Sheet d={`M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`} {...rest} />;
}
export const Disc = ({ x = 0, y = 0, r, ...rest }) => <Sheet d={`M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`} {...rest} />;

export const Words = ({ x, y, t, size = 14, w = 600, a = "middle", f = "ink" }) => (
  <text x={x} y={y} fontSize={size} fontWeight={w} textAnchor={a} fill={v(f)}>{t}</text>
);

/** Thick rounded strokes that read as one piece of paper with an outline. `lines` are [path, width]. */
export function Union({ lines, f, e, lift = 2.4 }) {
  const run = (extra) => lines.map(([d, w], i) => <path key={i} d={d} strokeWidth={w + extra} />);
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {lift > 0 && <g transform={`translate(0 ${lift})`} stroke="var(--a-shadow)">{run(2.4)}</g>}
      <g stroke={v(e)}>{run(2.6)}</g>
      <g stroke={v(f)}>{run(0)}</g>
    </g>
  );
}

const GLOVES = { blue: ["blue-bits", "blue-deep"], skin: ["skin", "skin-line"], hd: ["hd", "hd-deep"], white: ["piece", "line-2"] };
/** An open hand, fingers up. About 60 wide and 90 high. Mirror it for the other hand. */
export function Hand({ x, y, s = 1, turn, tone = "blue", mirror, cuff = true }) {
  const [f, e] = GLOVES[tone];
  return (
    <Put x={x} y={y} s={s} turn={turn}>
      <g transform={mirror ? "scale(-1 1)" : undefined}>
        {cuff && <Card x={-15} y={20} w={30} h={24} r={4} f={f} e={e} />}
        <Union f={f} e={e} lines={[["M-12 4L-15-21", 7.4], ["M-4 0L-5-31", 7.4], ["M4.4 0L5-30", 7.4], ["M12.4 4L15-20", 7.4], ["M-9 20Q-18 14-27 0", 8], ["M-7 7V20H7V7H-7z", 17]]} />
      </g>
    </Put>
  );
}

const TONES = { clear: "blue-floor", hd: "hd", red: "red", cloudy: "cloud", green: "green" };
/** A vial, 36 wide and 64 high. */
export function Vial({ x, y, s, turn, tone = "clear", level = 0.6, cap = true }) {
  const top = 30 - 40 * level;
  return (
    <Put x={x} y={y} s={s} turn={turn}>
      <Sheet d="M-9-20H9V-15Q18-12 18-4V27Q18 32 13 32H-13Q-18 32-18 27V-4Q-18-12-9-15z" e="ink-2" />
      <path d={`M-16 ${top}H16V27Q16 30 13 30H-13Q-16 30-16 27z`} fill={v(TONES[tone])} />
      <path d="M-11-3V22" stroke={v("piece")} strokeWidth="3" strokeLinecap="round" opacity=".7" />
      {cap ? <Card x={-12} y={-32} w={24} h={12} r={3} f={tone === "hd" ? "hd-deep" : "blue-deep"} e="ink-2" lift={0} /> : <Card x={-10} y={-27} w={20} h={8} r={2} f="sand-bits" e="ink-2" lift={0} />}
    </Put>
  );
}

/** A syringe that points right. `fill` runs from 0 to 1. The barrel is 72 long, the needle 30. */
export function Syringe({ x, y, s, turn, tone = "clear", fill = 0.5, needle = true, hot }) {
  const p = 32 - 62 * fill;
  const crit = hot ? "red-deep" : "ink-2";
  return (
    <Put x={x} y={y} s={s} turn={turn}>
      <Sheet d={`M${p - 72}-3H${p}V3H${p - 72}z`} f="sand-floor" e={crit} />
      <Card x={p - 78} y={-12} w={7} h={24} r={2} f="sand-floor" e="ink-2" />
      <Card x={-36} y={-11} w={72} h={22} r={4} e="ink-2" />
      <path d={`M${p} -9H33V9H${p}z`} fill={v(TONES[tone])} />
      <path d={`M${p - 5}-9.4H${p}V9.4H${p - 5}z`} fill={v("ink-2")} />
      <path d={`M${p - 5} 0H-34`} stroke={v(hot ? "red-deep" : "sand-bits")} strokeWidth={hot ? 5 : 4} />
      <path d="M-20-10V-4M-8-10V-4M4-10V-4M16-10V-4" stroke={v("ink-2")} strokeWidth="1.3" />
      <Card x={-40} y={-17} w={6} h={34} r={2} f="sand-floor" e="ink-2" lift={0} />
      <Sheet d="M36-6H44V6H36z" f={hot ? "red" : "blue-floor"} e={crit} lift={0} />
      {needle && <path d="M44 0H74" stroke={v(crit)} strokeWidth={hot ? 3.4 : 2.2} strokeLinecap="round" />}
    </Put>
  );
}

/** An infusion bag, 50 wide and 74 high, with an optional label line. */
export function Bag({ x, y, s, turn, tone = "clear", label = true, children }) {
  return (
    <Put x={x} y={y} s={s} turn={turn}>
      <Sheet d="M-6 36H6V46H-6z" f="blue-bits" e="ink-2" />
      <Sheet d="M-17-38H17Q25-36 25-26V28Q25 37 16 37H-16Q-25 37-25 28V-26Q-25-36-17-38z" e="ink-2" />
      <path d="M-22-12Q-10-17 0-12T22-12V27Q22 34 15 34H-15Q-22 34-22 27z" fill={v(TONES[tone])} />
      <path d="M-6-30H6" stroke={v("ink-2")} strokeWidth="3.4" strokeLinecap="round" />
      {label && <><Card x={-15} y={-4} w={30} h={24} r={2} e="line-2" lift={1} /><path d="M-10 3H10M-10 9H6M-10 15H8" stroke={v("line-2")} strokeWidth="2" /></>}
      {children}
    </Put>
  );
}

export function Ampule({ x, y, s, turn }) {
  return <Put x={x} y={y} s={s} turn={turn}><Sheet d="M0-36Q5-36 5-28Q5-20 3-16Q12-12 12-4V26Q12 32 0 32T-12 26V-4Q-12-12-3-16Q-5-20-5-28Q-5-36 0-36z" e="ink-2" /><path d="M-10 4H10V26Q10 30 0 30T-10 26z" fill={v("blue-floor")} /></Put>;
}

const SPIKES = Array.from({ length: 8 }, (_, i) => { const q = (i * Math.PI) / 4; return `M0 0L${(12 * Math.cos(q)).toFixed(1)} ${(12 * Math.sin(q)).toFixed(1)}`; }).join("");
export const Germ = ({ x, y, s }) => (
  <Put x={x} y={y} s={s}>
    <path d={SPIKES} stroke={v("red-deep")} strokeWidth="2.6" strokeLinecap="round" />
    <Disc r={8.4} f="red" e="red-deep" lift={0} />
    <circle cx="-2.6" cy="-1.6" r="1.7" fill={v("red-deep")} /><circle cx="3" cy="2.4" r="1.4" fill={v("red-deep")} />
  </Put>
);

/** Loose dots: [x, y, r?]. */
export const Dots = ({ at: list, f = "red-deep", r = 3 }) => list.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q || r} fill={v(f)} />);

/** An agar plate from above. `dots` are colonies. */
export function Plate({ x, y, s, dots = [], t }) {
  return (
    <Put x={x} y={y} s={s}>
      <Disc r={36} e="ink-2" />
      <circle r="30" fill={v("agar")} stroke={v("sand-edge")} />
      <Dots at={dots} f="red-deep" r={3.4} />
      {t && <Words x={0} y={5} t={t} />}
    </Put>
  );
}

const MARKS = { ok: "M-6.5 .5L-2 5 7-5", no: "M-5-5L5 5M5-5L-5 5", ask: "M-4.5-3Q-4.5-8 0-8 5-8 5-3.6 5-.6 0 1.4V3M0 7.4V7.6", stop: "M0-6V2M0 6.6V6.8" };
/** Right, wrong, a question, or caution. The mark carries the meaning, so it reads without colour. */
export function Sign({ x, y, s, kind }) {
  const f = { ok: "green-deep", no: "red-deep", ask: "blue-deep", stop: "hd" }[kind];
  return (
    <Put x={x} y={y} s={s}>
      {kind === "stop" ? <Sheet d="M0-16L17 12Q17.5 14 15 14H-15Q-17.5 14-17 12z" f={f} e="hd-deep" sw={2} /> : <Disc r={13} f={f} e="piece" />}
      <path d={MARKS[kind]} fill="none" stroke={v(kind === "stop" ? "hd-deep" : "piece")} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </Put>
  );
}

/** A straight arrow. Air is blue, used air is red and wavy. */
export function Way({ from: [x1, y1], to: [x2, y2], f = "blue-deep", sw = 3, dash }) {
  const q = Math.atan2(y2 - y1, x2 - x1);
  const n = 9;
  return (
    <>
      <path d={`M${x1} ${y1}L${x2 - n * Math.cos(q)} ${y2 - n * Math.sin(q)}`} stroke={v(f)} strokeWidth={sw} strokeLinecap="round" strokeDasharray={dash ? "5 6" : undefined} fill="none" />
      <path d="M0 0L-11-6V6z" fill={v(f)} transform={at(x2, y2, 1, (q * 180) / Math.PI)} />
    </>
  );
}
export const Wavy = ({ x, y, turn, s, f = "red-deep" }) => (
  <Put x={x} y={y} s={s} turn={turn}><path d="M0 0q7-7 14 0t14 0" fill="none" stroke={v(f)} strokeWidth="2.8" strokeLinecap="round" /><path d="M0 0L-9-5V5z" fill={v(f)} transform="translate(38 0)" /></Put>
);

/** A sheet with lines of writing, from its top left corner. `ticks` puts a tick, or an x for false, on each row. */
export function Page({ x, y, w = 70, h = 90, rows = 4, clip, title, ticks, f }) {
  const top = title ? 32 : clip ? 20 : 16;
  const step = (h - top - 12) / Math.max(rows - 1, 1);
  const left = ticks ? 26 : 10;
  return (
    <Put x={x} y={y}>
      <Card x={0} y={0} w={w} h={h} r={4} f={f} />
      {clip && <Card x={w / 2 - 15} y={-6} w={30} h={12} r={3} f="ink-2" e="ink-2" lift={0} />}
      {title && <Words x={w / 2} y={20} t={title} />}
      {Array.from({ length: rows }, (_, i) => (
        <g key={i} fill="none" strokeLinecap="round">
          <path d={`M${left} ${top + i * step}H${w - 10 - [0, 14, 5, 20][i % 4] * (w / 100)}`} stroke={v("line-2")} strokeWidth="3" />
          {ticks && (ticks[i] == null ? <path d={`M8 ${top - 5 + i * step}h10v10h-10z`} stroke={v("red-deep")} strokeWidth="1.8" /> : <path d={ticks[i] ? "M0 0l4 4 7-8" : "M0-4l9 8M9-4l-9 8"} transform={`translate(8 ${top + i * step})`} stroke={v(ticks[i] ? "green-deep" : "red-deep")} strokeWidth="2.8" />)}
        </g>
      ))}
    </Put>
  );
}

/** A calendar from its top left corner. `on` are marked days; it carries no numbers on purpose. */
export function Calendar({ x, y, cols = 5, rows = 3, on = [], tone = "blue-deep" }) {
  const w = cols * 15 + 11, h = rows * 15 + 27;
  return (
    <Put x={x} y={y}>
      <Card x={0} y={0} w={w} h={h} r={4} />
      <path d={`M0 15V4Q0 0 4 0H${w - 4}Q${w} 0 ${w} 4V15z`} fill={v(tone)} />
      <path d="M16-4V5M34-4V5" transform={`translate(${w / 2 - 25} 0)`} stroke={v("ink-2")} strokeWidth="3.4" strokeLinecap="round" />
      {Array.from({ length: cols * rows }, (_, i) => <rect key={i} x={7 + (i % cols) * 15} y={21 + Math.floor(i / cols) * 15} width="11" height="11" rx="2" fill={v(on.includes(i) ? tone : "sheet")} />)}
    </Put>
  );
}

export function Clock({ x, y, s, hour = 60, min = 0 }) {
  return (
    <Put x={x} y={y} s={s}>
      <Disc r={21} e="ink-2" sw={2.4} />
      <path d="M0-17V-14M0 17V14M-17 0H-14M17 0H14" stroke={v("ink-2")} strokeWidth="2" />
      <path d="M0 0V-9" transform={`rotate(${hour})`} stroke={v("ink")} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M0 0V-13" transform={`rotate(${min})`} stroke={v("red-deep")} strokeWidth="2.4" strokeLinecap="round" />
    </Put>
  );
}

/** A dial. `turn` is the needle, from -70 to 70. The green part is the allowed range. */
export function Gauge({ x, y, s, needle = 0 }) {
  return (
    <Put x={x} y={y} s={s}>
      <Disc r={27} e="ink-2" sw={2} />
      <path d="M-18 6A19 19 0 0 1 18 6" fill="none" stroke={v("red")} strokeWidth="6" />
      <path d="M-9.5-16.5A19 19 0 0 1 9.5-16.5" fill="none" stroke={v("green-deep")} strokeWidth="6" />
      <path d="M0 4V-17" transform={`rotate(${needle} 0 4)`} stroke={v("ink")} strokeWidth="3" strokeLinecap="round" />
      <circle cy="4" r="4" fill={v("ink")} />
    </Put>
  );
}

/** A hood from its top left corner. Horizontal ("h") air leaves the left wall; vertical ("v") air leaves the ceiling. */
export function Hood({ x, y, w = 150, h = 110, kind = "h", tone = "blue", grille, children }) {
  const deep = `${tone === "hd" ? "hd" : "blue"}-deep`;
  const lines = kind === "h" ? Array.from({ length: Math.floor((h - 26) / 8) }, (_, i) => `M12 ${15 + i * 8}h12`) : Array.from({ length: Math.floor((w - 26) / 8) }, (_, i) => `M${15 + i * 8} 12v12`);
  return (
    <Put x={x} y={y}>
      <Card x={0} y={0} w={w} h={h} r={7} f={tone === "hd" ? "hd" : "blue-floor"} e={deep} />
      <path d={`M9 9H${w - 9}V${h - 13}H9z`} fill={v("blue-rim")} />
      <path d={kind === "h" ? `M9 9h18V${h - 13}H9z` : `M9 9H${w - 9}v18H9z`} fill={v("blue-bits")} />
      <path d={lines.join("")} stroke={v("piece")} strokeWidth="2" />
      <path d={`M4 ${h - 13}H${w - 4}V${h - 5}H4z`} fill={v("sand-floor")} stroke={v("sand-edge")} />
      {grille && <path d={`M${w - 38} ${h - 9}h30`} stroke={v("ink-2")} strokeWidth="4" strokeDasharray="3 3" />}
      {children}
    </Put>
  );
}

/** A person from the top of the head. 150 high at size 1. Everything they wear is a flag. */
export function Person({ x, y, s, cap, mask, gown, gloves, shoes, shield, clothes = "blue-bits", hideHair }) {
  const g = gown === "hd" ? ["hd", "hd-deep"] : ["piece", "line-2"];
  const arms = [["M-17 50Q-27 66-28 86", 10], ["M17 50Q27 66 28 86", 10]];
  const hand = GLOVES[gloves || "skin"];
  return (
    <Put x={x} y={y} s={s}>
      <Union f="sand-edge" e="ink-2" lines={[["M-8 90L-9 134", 12], ["M8 90L9 134", 12]]} />
      <Sheet d="M-19 139Q-19 131-9 131-3 132-3 143H-18z" f={shoes ? "blue-rim" : "ink-2"} e={shoes ? "blue-deep" : "ink"} sw={shoes ? 2 : 1} />
      <Sheet d="M19 139Q19 131 9 131 3 132 3 143H18z" f={shoes ? "blue-rim" : "ink-2"} e={shoes ? "blue-deep" : "ink"} sw={shoes ? 2 : 1} />
      <Union f={hand[0]} e={hand[1]} lines={[["M-29 90V95", 11], ["M29 90V95", 11]]} />
      <Union f={gown ? g[0] : clothes} e={gown ? g[1] : "blue-deep"} lines={arms.map(([d, w]) => [d, gown ? w + 3 : w])} />
      <Sheet d={gown ? "M-20 44Q0 34 20 44L25 118H-25z" : "M-19 44Q0 35 19 44L17 96H-17z"} f={gown ? g[0] : clothes} e={gown ? g[1] : "blue-deep"} />
      {gown && <path d="M0 42V116M-19 80H19" stroke={v(g[1])} strokeWidth="1.5" fill="none" />}
      <Sheet d="M-6 28H6V42Q0 46-6 42z" f="skin" e="skin-line" lift={0} />
      <Disc y={18} r={15} f="skin" e="skin-line" />
      {!cap && !hideHair && <path d="M-16 17Q-17 1 0 1T16 17Q10 8 0 9T-16 17z" fill={v("hair")} />}
      {cap && <Sheet d="M-17 15Q-19-3 0-3T17 15Q0 7-17 15z" f="blue-floor" e="blue-deep" lift={0} />}
      <circle cx="-5" cy="17" r="1.8" fill={v("hair")} /><circle cx="5" cy="17" r="1.8" fill={v("hair")} />
      {mask ? <Sheet d="M-13 21Q0 17 13 21L10 31Q0 37-10 31z" f="piece" e="blue-deep" lift={0} /> : <path d="M-4 25Q0 28 4 25" fill="none" stroke={v("hair")} strokeWidth="1.8" strokeLinecap="round" />}
      {shield && <path d="M-17 10H17V32Q0 40-17 32z" fill={v("blue-floor")} opacity=".55" stroke={v("blue-deep")} />}
    </Put>
  );
}

export const Drop = ({ x, y, s, f = "blue-bits" }) => <Put x={x} y={y} s={s}><path d="M0-9Q7 0 7 4A7 7 0 0 1-7 4Q-7 0 0-9z" fill={v(f)} stroke={v("ink-2")} strokeWidth="1" /></Put>;

/** A spray or pump bottle, 34 wide and 70 high. */
export function Bottle({ x, y, s, t, f = "blue-floor", spray }) {
  return (
    <Put x={x} y={y} s={s}>
      <Sheet d={spray ? "M-6-22V-32H-20V-40H8Q14-38 13-30L6-22z" : "M-4-22V-32H-16V-37H6V-22z"} f="ink-2" e="ink" />
      <Sheet d="M-8-24H8V-18Q18-14 18-4V30Q18 35 13 35H-13Q-18 35-18 30V-4Q-18-14-8-18z" f={f} e="ink-2" />
      <Card x={-14} y={0} w={28} h={22} r={2} e="line-2" lift={0} />
      {t && <Words x={0} y={16} t={t} size={14} />}
    </Put>
  );
}

/** A folded wipe. */
export const Wipe = ({ x, y, s, turn, f = "piece" }) => <Put x={x} y={y} s={s} turn={turn}><Sheet d="M-24-10Q-8-15 8-11T24-10L22 12Q6 8-8 12T-24 11z" f={f} e="line-2" /><path d="M-18 1Q0-4 18 1" fill="none" stroke={v("line-2")} strokeWidth="1.5" /></Put>;

export function Bin({ x, y, s, f = "sand-bits", t }) {
  return <Put x={x} y={y} s={s}><Sheet d="M-24-24H24L19 34H-19z" f={f} e="ink-2" /><Card x={-28} y={-33} w={56} h={10} r={3} f={f} e="ink-2" lift={0} />{t && <Words x={0} y={10} t={t} />}</Put>;
}

export function Lens({ x, y, r = 34, children }) {
  return (
    <Put x={x} y={y}>
      <path d={`M${r * 0.75} ${r * 0.75}L${r * 1.45} ${r * 1.45}`} stroke={v("ink-2")} strokeWidth="10" strokeLinecap="round" />
      <Disc r={r} e="ink-2" sw={5} />
      {children}
    </Put>
  );
}

/** The device that seals a needle joint. Points right, 44 long. */
export const Seal = ({ x, y, s, turn }) => <Put x={x} y={y} s={s} turn={turn}><Card x={-22} y={-13} w={44} h={26} r={9} f="green" e="green-deep" sw={2} /><path d="M-8-8V8M8-8V8" stroke={v("green-deep")} strokeWidth="2" /></Put>;

/** A wavy bench or floor along the bottom of a 320 by 180 picture. */
export const Ground = ({ y = 146, f = "sand-floor" }) => <path d={`M-2 ${y}Q80 ${y - 7} 160 ${y}T430 ${y - 2}V700H-2z`} fill={v(f)} />;

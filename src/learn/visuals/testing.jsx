import { Arrow, Badge, Box, Figure, Svg, T } from "./kit";
import { C } from "./palette";

function Plate({ x, hand, spots }) {
  const prints = [[-36, -4], [-18, -28], [6, -34], [30, -20], [hand === "Left" ? 34 : -34, 28]];
  return (
    <g transform={`translate(${x} 96)`}>
      <circle r="74" fill={C.paper2} stroke={C.ink} strokeWidth="2" />
      <circle r="66" fill={C.hdSoft} stroke={C.rule} />
      {prints.map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx="10" ry="14" fill="none" stroke={C.ink2} strokeWidth="1.3" strokeDasharray="3 2" />)}
      {spots.map(([a, b], i) => <circle key={i} cx={a} cy={b} r="4" fill={C.bad} />)}
      <T x={0} y={96} t={`${hand} hand`} a="middle" w={700} />
    </g>
  );
}

export function Plates() {
  return (
    <Figure title="One plate per hand, one total" caption="Four fingertips and a thumb on each plate. The red dots are example colonies. Compare the total with the chapter's action level.">
      <Svg h={250} label="Left and right agar plates with fingerprints. Colonies on both plates are added together">
        <Plate x={92} hand="Left" spots={[[-34, -6], [8, -32]]} />
        <Plate x={268} hand="Right" spots={[[28, -18]]} />
        <T x={180} y={102} t="+" a="middle" size={22} w={700} />
        <Box x={60} y={208} w={240} h={34} fill={C.badSoft} stroke={C.bad} />
        <T x={180} y={230} t="Add both plates, then compare" a="middle" w={700} />
      </Svg>
    </Figure>
  );
}

export function Media() {
  const bottle = (x, bad) => (
    <g transform={`translate(${x} 0)`} stroke={C.ink} strokeWidth="1.5">
      <path d="M28 188h34v14q18 5 18 18v56q0 5-5 5H15q-5 0-5-5v-56q0-13 18-18z" fill={C.paper} />
      <path d="M11 228h68v47q0 5-5 5H16q-5 0-5-5z" fill={bad ? C.bad : C.air} opacity={bad ? 0.4 : 0.18} stroke="none" />
      {bad && [[24, 244], [40, 258], [56, 240], [66, 262], [30, 268], [50, 270]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r="3.5" fill={C.bad} stroke="none" />)}
    </g>
  );
  return (
    <Figure title="Media fill, start to finish" caption="The growth medium stands in for the drug. Clear all the way through incubation is a pass, and any growth is a fail.">
      <Svg h={326} label="Compound with medium, sample gloves and surface, incubate, then inspect: clear passes, cloudy fails">
        {[["1", "Compound", "with medium"], ["2", "Sample gloves", "and surface"], ["3", "Incubate", "and inspect"]].map(([n, a, b], i) => (
          <g key={n}>
            <Box x={10 + i * 119} y={26} w={102} h={82} fill={C.airSoft} stroke={C.air} />
            <Badge x={61 + i * 119} y={26} t={n} color={C.air} />
            <T x={61 + i * 119} y={66} t={[a, b]} a="middle" w={600} />
            {i < 2 && <Arrow d={`M${112 + i * 119} 67 h14`} color={C.ink} />}
          </g>
        ))}
        <Arrow d="M299 108 V138 H108 V176" color={C.ink} />
        <Arrow d="M299 108 V176" color={C.ink} />
        {bottle(63, false)}{bottle(254, true)}
        <T x={108} y={308} t="✓ Clear: pass" a="middle" w={700} size={15} fill={C.ok} />
        <T x={299} y={308} t="✕ Cloudy: fail" a="middle" w={700} size={15} fill={C.bad} />
      </Svg>
    </Figure>
  );
}

const A = (p) => <Badge {...p} t="A" color={C.air} />;
const S = (p) => <Badge {...p} t="S" color={C.ok} />;

export function Sampling() {
  return (
    <Figure title="Where samples are taken" caption="An example map. Your facility writes its own sampling plan and picks the sites most likely to be contaminated.">
      <Svg h={376} label="Floor map with air and surface sampling points in the PEC, buffer room, anteroom and pass-through">
        <Box x={10} y={10} w={340} h={180} fill={C.airSoft} />
        <T x={24} y={34} t="Buffer room" w={700} />
        <Box x={88} y={48} w={184} h={74} />
        <T x={180} y={70} t="PEC work surface" a="middle" w={600} />
        <A x={146} y={98} /><S x={212} y={98} />
        <A x={40} y={92} />
        <Box x={196} y={142} w={96} h={36} /><T x={208} y={165} t="Cart" /><S x={274} y={160} />
        <Box x={10} y={190} w={340} h={108} />
        <T x={24} y={284} t="Anteroom" w={700} />
        <A x={40} y={246} />
        <Box x={196} y={222} w={96} h={36} /><T x={208} y={245} t="Bench" /><S x={274} y={240} />
        <Box x={70} y={174} w={116} h={40} fill={C.hdSoft} /><T x={78} y={198} t="Pass-through" size={12} /><S x={170} y={194} />
        <A x={24} y={328} /><T x={44} y={332.5} t="Air, drawn through a powered sampler" />
        <S x={24} y={358} /><T x={44} y={362.5} t="Surface, after work and before cleaning" />
      </Svg>
    </Figure>
  );
}

export function Loop() {
  const n = [[180, 38, ["Result over", "action level"], C.badSoft, C.bad], [286, 122, ["Find the", "cause"], C.paper, C.ink], [286, 226, ["Fix and", "retrain"], C.paper, C.ink], [180, 306, ["Clean and", "resample"], C.paper, C.ink], [74, 226, ["Document", "and review"], C.paper, C.ink], [74, 122, ["Watch the", "trend"], C.okSoft, C.ok]];
  return (
    <Figure title="Close the loop on a high result" caption="Also decide whether to stop compounding and what happens to products already made. That call belongs to the designated person.">
      <Svg h={344} label="Cycle: result over action level, find the cause, fix and retrain, clean and resample, document and review, watch the trend">
        {["M238 44 Q276 52 284 90", "M286 154 V194", "M282 258 Q272 292 240 302", "M122 302 Q88 292 78 262", "M74 194 V158", "M78 90 Q88 52 118 44"].map((d) => <Arrow key={d} d={d} color={C.ink2} />)}
        {n.map(([x, y, t, f, s]) => <g key={t[0]}><Box x={x - 56} y={y - 28} w={112} h={56} fill={f} stroke={s} sw={2} r={6} /><T x={x} y={y - 4} t={t} a="middle" w={600} /></g>)}
      </Svg>
    </Figure>
  );
}

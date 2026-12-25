import { useState } from "react";
import { Arrow, Box, DoDont, Figure, Svg, T, Toggle } from "./kit";
import { C } from "./palette";

function Vial({ x, y, fill = C.paper2, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={C.ink} strokeWidth="1.5">
      <path d="M10 14v8q-10 4-10 12v36q0 4 4 4h32q4 0 4-4V34q0-8-10-12v-8z" fill={fill} />
      <rect x="6" y="2" width="28" height="12" rx="2" fill={C.ink2} />
    </g>
  );
}
function Hand({ x, y, r = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <path d="M0 0h30q7 0 7 6t-7 6h12q6 0 6 6t-6 6H30h8q6 0 6 5t-6 5H0q-10 0-10-10V10Q-10 0 0 0z" fill={C.hdSoft} stroke={C.ink} strokeWidth="1.5" />
    </g>
  );
}

export function FirstAir() {
  const [hood, setHood] = useState("h");
  const [pos, setPos] = useState("bad");
  const h = hood === "h", bad = pos === "bad";
  return (
    <Figure
      title="Can the first air reach the vial?"
      caption={bad ? (h ? "The hand is between the filter and the vial, so the vial gets used air." : "The hand is above the vial, so everything it sheds falls onto the stopper.") : "Nothing is between the filter and the vial. The hand stays to the side, or downstream."}
    >
      <Toggle label="Hood airflow" value={hood} onChange={setHood} options={[["h", "Horizontal flow"], ["v", "Vertical flow"]]} />
      <Toggle label="Hand position" value={pos} onChange={setPos} options={[["bad", "Hand blocking"], ["good", "Hand clear"]]} />
      <Svg h={262} label={`${h ? "Horizontal" : "Vertical"} airflow with the hand ${bad ? "blocking first air to the vial" : "clear of the vial"}`}>
        <Box x={10} y={10} w={340} h={210} />
        {h ? <>
          <Box x={10} y={10} w={32} h={210} fill={C.airSoft} stroke={C.air} />
          <text transform="translate(31 115) rotate(-90)" textAnchor="middle" fontSize="13" fontWeight="600" fill={C.air}>HEPA filter</text>
          {[34, 66, 98].map((y) => <Arrow key={y} d={`M50 ${y} H${!bad && y > 60 ? 205 : 338}`} flow />)}
          {bad ? <>
            <Arrow d="M50 142 H94" flow /><Arrow d="M50 166 H94" flow />
            <Hand x={112} y={132} />
            {[136, 156, 176].map((y) => <Arrow key={y} d={`M168 ${y} q10 -9 18 0 t18 0`} color={C.bad} dash="3 3" />)}
          </> : <>
            <Arrow d="M50 142 H204" flow /><Arrow d="M50 166 H204" flow />
            <Hand x={294} y={164} r={180} />
          </>}
          <Vial x={214} y={126} />
        </> : <>
          <Box x={10} y={10} w={340} h={30} fill={C.airSoft} stroke={C.air} />
          <T x={180} y={30} t="HEPA filter" a="middle" w={600} fill={C.air} />
          {[40, 80, 280, 320].map((x) => <Arrow key={x} d={`M${x} 48 V204`} flow />)}
          {bad ? <>
            {[150, 175].map((x) => <Arrow key={x} d={`M${x} 48 V64`} flow />)}
            <Hand x={146} y={70} />
            {[150, 168, 186].map((x) => <Arrow key={x} d={`M${x} 109 q-7 4 0 8 t0 8`} color={C.bad} dash="3 3" />)}
          </> : <>
            {[150, 168, 186].map((x) => <Arrow key={x} d={`M${x} 48 V122`} flow />)}
            <Hand x={248} y={194} r={180} />
          </>}
          <Vial x={148} y={132} />
        </>}
        <line x1={h ? 44 : 12} x2="348" y1="207" y2="207" stroke={C.ink} strokeWidth="4" />
        <T x={180} y={246} t={bad ? "✕ First air is blocked" : "✓ First air reaches the vial"} a="middle" size={15} w={700} fill={bad ? C.bad : C.ok} />
      </Svg>
    </Figure>
  );
}

export function Syringe() {
  return (
    <Figure title="Red means never touch" caption="Red parts meet the sterile fluid or lead to it. Green labels show where your gloved fingers can go.">
      <Svg h={350} label="Syringe and needle, vial and ampule with critical sites marked in red">
        <g strokeWidth="1.5" stroke={C.ink}>
          <path d="M16 88H92" stroke={C.bad} strokeWidth="4" />
          <path d="M92 78h16v20H92z" fill={C.badSoft} stroke={C.bad} strokeWidth="2.5" />
          <path d="M108 82h12v12h-12z" fill={C.bad} stroke={C.bad} />
          <rect x="120" y="68" width="124" height="40" rx="3" fill={C.paper2} />
          <rect x="186" y="70" width="8" height="36" fill={C.ink2} />
          {[140, 156, 172].map((x) => <path key={x} d={`M${x} 68v12`} />)}
          <path d="M244 58v60" strokeWidth="4" />
          <rect x="246" y="80" width="64" height="16" fill={C.badSoft} stroke={C.bad} strokeWidth="2.5" />
          <path d="M313 66v44" strokeWidth="6" />
        </g>
        <g stroke={C.ink2} strokeWidth="1">
          <path d="M50 82V46M100 74V28M114 98v36M182 112v44M278 76V44M313 114v20" />
        </g>
        <T x={14} y={40} t="Needle" w={600} fill={C.bad} />
        <T x={78} y={22} t="Hub" w={600} fill={C.bad} />
        <T x={84} y={148} t="Syringe tip" w={600} fill={C.bad} />
        <T x={182} y={172} t="Barrel: hold here" a="middle" w={600} fill={C.ok} />
        <T x={346} y={38} t="Plunger shaft" a="end" w={600} fill={C.bad} />
        <T x={350} y={148} t={["Flat end:", "push here"]} a="end" w={600} fill={C.ok} />
        <line x1="10" x2="350" y1="184" y2="184" stroke={C.rule} />
        <Vial x={50} y={222} s={1.3} />
        <path d="M58 224h36" stroke={C.bad} strokeWidth="6" />
        <T x={112} y={230} t={["Vial", "stopper"]} w={600} fill={C.bad} />
        <g stroke={C.ink} strokeWidth="1.5" fill={C.paper2}>
          <path d="M228 222q7-9 14 0v24q0 5-3 8 13 5 13 16v44q0 5-5 5h-24q-5 0-5-5v-44q0-11 13-16-3-3-3-8z" />
          <path d="M225 254h20" stroke={C.bad} strokeWidth="6" />
        </g>
        <T x={262} y={250} t={["Ampule neck", "and opening"]} w={600} fill={C.bad} />
      </Svg>
    </Figure>
  );
}

export function VialPressure() {
  const panel = (x, hd) => (
    <g transform={`translate(${x} 0)`}>
      <Box x={0} y={8} w={164} h={276} fill={hd ? C.hdSoft : C.airSoft} stroke={hd ? C.hd : C.air} />
      <T x={82} y={32} t={hd ? "Hazardous" : "Nonhazardous"} a="middle" w={700} size={14} />
      <g stroke={C.ink} strokeWidth="1.5">
        <path d="M46 56h72q6 0 6 6v44q0 10-22 18v10H62v-10q-22-8-22-18V62q0-6 6-6z" fill={C.paper} />
        <path d="M41 88h82v18q0 9-21 17H62q-21-8-21-17z" fill={hd ? C.hd : C.air} opacity=".35" stroke="none" />
        <rect x="58" y="130" width="48" height="12" rx="2" fill={C.ink2} />
        <path d="M82 118v50" strokeWidth="2.5" />
        <rect x="68" y="168" width="28" height="42" fill={C.paper} />
      </g>
      <T x={82} y={77} t={hd ? "Low pressure" : "Balanced"} a="middle" size={12} w={600} />
      <T x={82} y={234} t={hd ? ["Add much less air.", "Never build pressure,", "or it can spray."] : ["Add a little less air", "than the liquid you", "will withdraw."]} a="middle" size={13} />
    </g>
  );
  return (
    <Figure title="Air in, liquid out" caption="Hazardous vials stay slightly negative, or use a CSTD that equalizes pressure for you.">
      <Svg h={292} label="Nonhazardous vial with balanced pressure beside a hazardous vial kept at low pressure">{panel(10, false)}{panel(186, true)}</Svg>
    </Figure>
  );
}

function CoreArt({ good }) {
  return (
    <svg viewBox="0 0 200 116" aria-hidden="true" className="lv-svg">
      <rect x="40" y="74" width="120" height="28" rx="3" fill={C.ink2} />
      {/* The long side is the tip. Leaning right, the slanted opening faces up on the "do" side and down on the "don't" side. */}
      <g transform="rotate(45 100 74)">
        <path d={good ? "M94 2h12v72l-12-24z" : "M94 2h12v48l-12 24z"} fill={C.paper} stroke={C.ink} strokeWidth="1.5" />
        <path d={good ? "M106 74l-12-24" : "M106 50l-12 24"} stroke={good ? C.ok : C.bad} strokeWidth="4" strokeLinecap="round" />
      </g>
      {good
        ? <Arrow d="M140 20 Q122 2 100 8" color={C.ok} />
        : <rect x="98" y="82" width="12" height="12" fill={C.bad} />}
      <text x="100" y="114" fontSize="13" textAnchor="middle" fill={C.ink}>Stopper</text>
    </svg>
  );
}

export function Coring() {
  return (
    <Figure title="Enter the stopper with less coring">
      <DoDont
        good={{ art: <CoreArt good />, text: "Start at about 45 degrees with the bevel up, and finish upright. Follow your SOP on when to straighten. This may reduce coring." }}
        bad={{ art: <CoreArt />, text: "Bevel facing down. In one lab test this made far more cores. The heel of the bevel can scoop out rubber that can end up in the dose." }}
      />
    </Figure>
  );
}

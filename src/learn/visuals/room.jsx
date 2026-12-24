import { useState } from "react";
import { Arrow, Badge, Box, Figure, Svg, T, Toggle } from "./kit";
import { C } from "./palette";

const SUITE_CAPTION = {
  non: "Clean air is pushed outward, from the buffer room to the anteroom to the corridor. Signs show relative pressure only.",
  hd: "The buffer room pulls air in, so drug vapor cannot drift out. Its exhaust goes outside the building.",
  sca: "A marked area around a PEC, with no classified rooms. It supports Category 1 only.",
};

export function Suite() {
  const [mode, setMode] = useState("non");
  const hd = mode === "hd";
  return (
    <Figure title="Walk through the suite" caption={SUITE_CAPTION[mode]}>
      <Toggle label="Suite type" value={mode} onChange={setMode} options={[["non", "Nonhazardous"], ["hd", "Hazardous"], ["sca", "SCA"]]} />
      {mode === "sca" ? (
        <Svg h={410} label="Segregated compounding area: an ISO 5 PEC inside a marked perimeter in an unclassified room">
          <Box x={10} y={10} w={340} h={390} fill={C.paper2} />
          <T x={24} y={34} t="Unclassified room" w={700} />
          <Box x={50} y={60} w={260} h={230} fill={C.airSoft} stroke={C.air} dash="7 5" sw={2} />
          <T x={180} y={84} t="Marked SCA perimeter" a="middle" w={600} fill={C.air} />
          <Box x={105} y={105} w={150} h={82} />
          <T x={180} y={134} t="PEC" a="middle" size={17} w={700} />
          <T x={180} y={156} t="ISO 5 air inside" a="middle" />
          <T x={180} y={222} t={["Keep sinks, doors, windows and", "busy walkways away from this area"]} a="middle" />
          <T x={180} y={272} t="Category 1 only" a="middle" w={700} fill={C.bad} />
          <Box x={24} y={320} w={90} h={58} />
          <T x={69} y={354} t="Sink" a="middle" />
          <Box x={246} y={320} w={90} h={58} />
          <T x={291} y={354} t="Door" a="middle" />
        </Svg>
      ) : (
        <Svg h={430} label={hd ? "Hazardous suite: negative buffer room, positive anteroom, corridor. Air moves from the anteroom into the buffer room and into the corridor" : "Nonhazardous suite: air moves from the buffer room to the anteroom to the corridor"}>
          <Box x={10} y={34} w={340} h={176} fill={hd ? C.hdSoft : C.airSoft} stroke={hd ? C.hd : C.air} sw={2} />
          <T x={24} y={58} t={hd ? "HD buffer room (C-SEC)" : "Buffer room (SEC)"} w={700} size={14} />
          <T x={24} y={77} t="ISO 7 or cleaner" />
          <Badge x={326} y={58} t={hd ? "−" : "++"} color={hd ? C.hd : C.air} r={14} />
          <Box x={105} y={98} w={150} h={64} />
          <T x={180} y={124} t={hd ? "C-PEC" : "PEC"} a="middle" size={17} w={700} />
          <T x={180} y={146} t="ISO 5" a="middle" />
          {hd && <>
            <Arrow d="M270 130 H300 V10" color={C.hd} flow />
            <T x={290} y={22} t="Vented outside" a="end" w={600} fill={C.hd} />
          </>}

          <Box x={10} y={210} w={340} h={140} />
          <T x={24} y={246} t="Anteroom" w={700} size={14} />
          <T x={24} y={265} t={hd ? "ISO 7 or cleaner" : "ISO 8 or cleaner"} />
          <Badge x={326} y={246} t="+" color={C.air} r={14} />
          <line x1="10" x2="350" y1="304" y2="304" stroke={C.bad} strokeWidth="2" strokeDasharray="7 5" />
          <T x={24} y={297} t="Clean side" fill={C.ink2} />
          <T x={24} y={322} t="Line of demarcation" fill={C.bad} w={600} />
          <T x={24} y={341} t="Dirty side" fill={C.ink2} />

          <Box x={10} y={350} w={340} h={68} fill={C.paper2} />
          <T x={24} y={390} t="Corridor, unclassified" w={700} size={14} />
          <Badge x={326} y={386} t="0" color={C.ink2} r={14} />

          {/* doorways */}
          <rect x="196" y="206" width="54" height="8" fill={C.paper} />
          <rect x="196" y="346" width="54" height="8" fill={C.paper} />
          <Arrow d={hd ? "M223 242 V178" : "M223 178 V242"} sw={3.5} flow />
          <Arrow d="M223 324 V382" sw={3.5} flow />
        </Svg>
      )}
    </Figure>
  );
}

// Fixed scatter so the drawing never changes between renders.
function dots(n, y) {
  return Array.from({ length: n }, (_, i) => (
    <circle key={i} cx={150 + ((i * 73.7) % 186)} cy={y + 12 + ((i * 41.3 + (i % 5) * 7) % 56)} r="2.2" fill={C.ink2} />
  ));
}

export function Iso() {
  const rows = [
    ["ISO 5", "Inside the PEC", 2, C.airSoft],
    ["ISO 7", "Buffer room", 20, C.paper],
    ["ISO 8", "Anteroom", 70, C.paper2],
  ];
  return (
    <Figure title="Lower number, cleaner air" caption="Dots are for illustration and are not real particle counts.">
      <Svg h={300} label="ISO 5 has the fewest particles, ISO 7 has more, and ISO 8 has the most">
        {rows.map(([a, b, n, f], i) => (
          <g key={a}>
            <Box x={10} y={10 + i * 96} w={340} h={82} fill={f} />
            <T x={24} y={46 + i * 96} t={a} size={20} w={700} />
            <T x={24} y={68 + i * 96} t={b} />
            {dots(n, 10 + i * 96)}
          </g>
        ))}
      </Svg>
    </Figure>
  );
}

export function Pec() {
  const [mode, setMode] = useState("bsc");
  const bsc = mode === "bsc";
  return (
    <Figure title="Two hoods, seen from the side" caption={bsc ? "Class II biological safety cabinet. Clean air falls onto the work, while the front grille pulls room air away from both you and the product." : "Horizontal laminar airflow workbench. It protects the product but blows air at you, so it is never used for hazardous drugs."}>
      <Toggle label="Hood type" value={mode} onChange={setMode} options={[["bsc", "Vertical (BSC)"], ["lafw", "Horizontal (LAFW)"]]} />
      <Svg h={310} label={bsc ? "Side view of a biological safety cabinet with downward airflow and air drawn in at the front grille" : "Side view of a horizontal hood blowing air from the back toward the operator"}>
        {/* operator */}
        <circle cx="318" cy="112" r="19" fill={C.paper2} stroke={C.ink} strokeWidth="1.5" />
        <path d="M296 262 V168 Q296 138 318 138 Q342 138 342 168 V262" fill={C.paper2} stroke={C.ink} strokeWidth="1.5" />
        <T x={319} y={284} t="You" a="middle" w={600} />
        {bsc ? <>
          <Box x={30} y={50} w={220} h={214} />
          <Box x={30} y={50} w={220} h={34} fill={C.airSoft} stroke={C.air} />
          <T x={140} y={72} t="HEPA filter" a="middle" w={600} fill={C.air} />
          <rect x="246" y="150" width="8" height="82" fill={C.paper} />
          <line x1="250" y1="84" x2="250" y2="150" stroke={C.air} strokeWidth="4" />
          <T x={242} y={122} t="Sash" a="end" fill={C.ink2} />
          {[65, 105, 145, 185].map((x) => <Arrow key={x} d={`M${x} 92 V${x === 145 ? 176 : 208}`} flow />)}
          <line x1="38" y1="232" x2="222" y2="232" stroke={C.ink} strokeWidth="4" />
          <Box x={134} y={196} w={22} h={34} fill={C.paper2} />
          <Arrow d="M288 204 H262 Q240 206 236 244" color={C.hd} flow />
          <T x={140} y={286} t="Front grille draws air in" a="middle" w={600} fill={C.hd} />
          <Arrow d="M80 48 V12" color={C.hd} flow />
          <T x={92} y={26} t="Filtered exhaust (outside for HDs)" fill={C.hd} w={600} />
        </> : <>
          <Box x={30} y={50} w={220} h={214} />
          <rect x="246" y="70" width="8" height="160" fill={C.paper} />
          <Box x={30} y={50} w={34} h={214} fill={C.airSoft} stroke={C.air} />
          <text transform="translate(52 157) rotate(-90)" textAnchor="middle" fontSize="13" fontWeight="600" fill={C.air}>HEPA filter</text>
          {[92, 124, 156].map((y) => <Arrow key={y} d={`M72 ${y} H282`} flow />)}
          <Arrow d="M72 194 H128" flow />
          <line x1="70" y1="232" x2="250" y2="232" stroke={C.ink} strokeWidth="4" />
          <Box x={134} y={196} w={22} h={34} fill={C.paper2} />
          <T x={140} y={286} t="Air blows from product to person" a="middle" w={600} fill={C.bad} />
        </>}
      </Svg>
    </Figure>
  );
}

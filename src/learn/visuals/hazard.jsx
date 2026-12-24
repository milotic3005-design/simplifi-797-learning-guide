import { useState } from "react";
import { Arrow, Badge, Box, Figure, Svg, T, Toggle } from "./kit";
import { C } from "./palette";

export function Layers() {
  return (
    <Figure title="Layers of containment" caption="Each layer catches what the one inside it misses. PPE protects you when all the others fall short.">
      <Svg h={330} label="Nested layers: C-SEC room, C-PEC hood, CSTD, drug vial, with PPE on the person">
        <Box x={10} y={10} w={340} h={254} fill={C.hdSoft} stroke={C.hd} sw={2} />
        <T x={26} y={36} t="1. C-SEC: negative-pressure room" w={700} />
        <Box x={34} y={52} w={292} h={194} stroke={C.hd} sw={2} />
        <T x={50} y={78} t="2. C-PEC: vented hood" w={700} />
        <Box x={64} y={94} w={232} h={134} fill={C.airSoft} stroke={C.air} sw={2} />
        <T x={80} y={120} t="3. CSTD: sealed connection" w={700} />
        <Box x={122} y={138} w={116} h={70} fill={C.bad} stroke={C.bad} />
        <T x={180} y={168} t={["Hazardous", "drug"]} a="middle" w={700} fill={C.paper} />
        <Box x={10} y={280} w={340} h={40} fill={C.paper2} />
        <T x={180} y={305} t="4. PPE: your last layer, on you" a="middle" w={700} />
      </Svg>
    </Figure>
  );
}

export function Cstd() {
  const [m, setM] = useState("open");
  const open = m === "open";
  return (
    <Figure title="Open needle or closed system" caption={open ? "A needle leaves a track. If the vial is pressurized, droplets and vapor escape when it is pulled out." : "Two membranes seal against each other and a chamber balances the pressure, so that drug stays inside."}>
      <Toggle label="Transfer type" value={m} onChange={setM} options={[["open", "Needle and syringe"], ["closed", "CSTD"]]} />
      <Svg h={300} label={open ? "Needle in a vial with drug escaping at the stopper" : "Vial and syringe joined by a sealed CSTD with a balancing chamber"}>
        <g stroke={C.ink} strokeWidth="1.5">
          <path d="M152 206h56v10q22 6 22 20v48q0 6-6 6h-88q-6 0-6-6v-48q0-14 22-20z" fill={C.paper} />
          <path d="M131 246h98v38q0 5-5 5h-88q-5 0-5-5z" fill={C.hd} opacity=".4" stroke="none" />
          <rect x="146" y="192" width="68" height="14" rx="2" fill={C.ink2} />
          <rect x="158" y={open ? 54 : 34} width="44" height="78" rx="3" fill={C.paper2} />
          <path d={`M180 ${open ? 54 : 34}V${open ? 26 : 12}M164 ${open ? 24 : 10}h32`} strokeWidth="4" />
          <path d={open ? "M180 132v92" : "M180 112v112"} strokeWidth="2.5" />
        </g>
        {open ? <>
          {[["M150 184 Q124 176 122 148"], ["M210 184 Q236 176 238 148"], ["M164 182 Q148 168 148 150"], ["M196 182 Q212 168 212 150"]].map(([d]) => <Arrow key={d} d={d} color={C.bad} dash="4 3" />)}
          {[[112, 140], [128, 128], [248, 138], [234, 124], [104, 160], [256, 162]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill={C.bad} />)}
          <T x={14} y={110} t={["Vapor and", "droplets"]} w={700} fill={C.bad} />
          <T x={266} y={90} t="Syringe" />
        </> : <>
          <Box x={148} y={112} w={64} h={36} fill={C.airSoft} stroke={C.air} sw={2} />
          <Box x={148} y={152} w={64} h={40} fill={C.airSoft} stroke={C.air} sw={2} />
          <line x1="144" x2="216" y1="150" y2="150" stroke={C.ok} strokeWidth="5" />
          <path d="M212 172h26" stroke={C.air} strokeWidth="3" />
          <circle cx="266" cy="172" r="28" fill={C.airSoft} stroke={C.air} strokeWidth="2" strokeDasharray="5 3" />
          <T x={140} y={134} t="Syringe adaptor" a="end" />
          <T x={140} y={155} t="Sealed membranes" a="end" w={700} fill={C.ok} />
          <T x={140} y={178} t="Vial adaptor" a="end" />
          <T x={266} y={216} t={["Pressure", "balancer*"]} a="middle" />
          <T x={352} y={292} t="*Design varies" a="end" size={12} fill={C.ink2} />
        </>}
      </Svg>
    </Figure>
  );
}

export function Ddcd() {
  const s = [["Deactivate", "Makes the drug inactive", "Oxidizer such as peroxide or hypochlorite", [1, 1, 1], true], ["Decontaminate", "Lifts away drug residue", "Approved agent on a fresh wipe", [0, 1, 1]], ["Clean", "Removes soil and film", "Germicidal detergent", [0, 0, 1]], ["Disinfect", "Kills remaining microbes", "EPA-registered disinfectant or sterile 70% IPA", [0, 0, 0]]];
  const shapes = [[28, C.bad], [62, C.hd], [96, C.ok]];
  return (
    <Figure title="What is left after each step" caption="Squares are drug, triangles are soil, circles are microbes. A hollow square is inactivated drug. The drawing is simplified, because real products overlap.">
      <ol className="lv-ddcd">
        {s.map(([t, d, a, on, hollow], i) => (
          <li key={t}>
            <svg viewBox="0 0 124 48" aria-hidden="true">
              <rect x="4" y="36" width="116" height="7" rx="2" fill={C.ink2} />
              {on[0] ? <rect x={shapes[0][0] - 9} y="17" width="18" height="18" fill={hollow ? "none" : C.bad} stroke={C.bad} strokeWidth="2" /> : null}
              {on[1] ? <path d="M62 15l11 20H51z" fill={C.hd} /> : null}
              {on[2] ? <circle cx="96" cy="26" r="9" fill={C.ok} /> : null}
              {!on[2] && <path d="M62 6v16M54 14h16M88 14v12M82 20h12M36 14v12M30 20h12" stroke={C.air} strokeWidth="2" />}
            </svg>
            <div><strong>{i + 1}. {t}</strong><span>{d}</span><em>{a}</em></div>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

export function Spill() {
  const steps = ["Alert and help", "Isolate and sign", "Put on PPE", "Contain, edge first", "Clean toward center", "Dispose and document"];
  return (
    <Figure title="Work from the edge toward the center" caption="The center holds the most drug. Working inward keeps it from spreading across clean floor.">
      <Svg h={344} label="Spill seen from above with arrows pointing inward, a warning sign, and six ordered response steps">
        <rect x="24" y="12" width="312" height="196" fill={C.paper2} stroke={C.bad} strokeWidth="2.5" strokeDasharray="10 6" />
        <T x={38} y={36} t="Isolated area" w={700} fill={C.bad} />
        <path d="M110 118q-8-44 44-46 30-22 62 2 50 0 42 42 10 40-42 42-34 24-66 2-46 2-40-42z" fill={C.hdSoft} stroke={C.hd} strokeWidth="2" />
        <ellipse cx="184" cy="118" rx="36" ry="24" fill={C.hd} opacity=".55" />
        <T x={184} y={123} t="Most drug" a="middle" w={700} />
        {["M76 118H138", "M294 118H230", "M184 46V86", "M184 198V150"].map((d) => <Arrow key={d} d={d} sw={3.5} />)}
        <path d="M304 28l20 34h-40z" fill={C.hdSoft} stroke={C.hd} strokeWidth="2.5" strokeLinejoin="round" />
        <T x={304} y={57} t="!" a="middle" size={18} w={700} />
        {steps.map((t, i) => <g key={t}><Badge x={i < 3 ? 34 : 190} y={236 + (i % 3) * 38} t={i + 1} color={C.hd} /><T x={i < 3 ? 54 : 210} y={240.5 + (i % 3) * 38} t={t} w={600} /></g>)}
      </Svg>
    </Figure>
  );
}

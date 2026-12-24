import { useState } from "react";
import { Badge, DoDont, Figure, Svg, T, Toggle } from "./kit";
import { C } from "./palette";

function HandParts() {
  return (
    <>
      <rect x="54" y="20" width="110" height="20" rx="10" />
      <rect x="32" y="45" width="130" height="20" rx="10" />
      <rect x="26" y="70" width="130" height="20" rx="10" />
      <rect x="40" y="95" width="120" height="20" rx="10" />
      <rect x="124" y="18" width="88" height="100" rx="20" />
      <path d="M150 104 L100 144 A11 11 0 0 0 114 161 L186 116z" />
      <path d="M190 34 L228 42 H350 V98 H228 L190 108z" />
    </>
  );
}

export function Wash() {
  return (
    <Figure title="Six zones to wash, in order" caption="Work from the fingertips toward the elbow, and rinse the same way.">
      <Svg h={300} label="Hand and forearm with six numbered washing zones, from nails to elbow">
        {/* Drawn twice: a dark, thicker pass first, so the parts share one outline. */}
        <g fill={C.ink} stroke={C.ink} strokeWidth="3"><HandParts /></g>
        <g fill={C.airSoft}><HandParts /></g>
        <Badge x={38} y={80} t="1" color={C.air} />
        <Badge x={100} y={67.5} t="2" color={C.air} />
        <Badge x={168} y={67} t="3" color={C.air} />
        <Badge x={122} y={142} t="4" color={C.air} />
        <Badge x={226} y={70} t="5" color={C.air} />
        <Badge x={300} y={70} t="6" color={C.air} />
        {["Nails and fingertips", "Between the fingers", "Palm and back", "Thumb, all the way round", "Wrist", "Forearm, up to the elbow"].map((t, i) => (
          <g key={t}>
            <Badge x={i < 3 ? 22 : 186} y={196 + (i % 3) * 36} t={i + 1} color={C.air} r={10} />
            <T x={i < 3 ? 38 : 202} y={200.5 + (i % 3) * 36} t={t} size={12.5} />
          </g>
        ))}
      </Svg>
    </Figure>
  );
}

const ART = {
  jewel: <><circle cx="24" cy="28" r="11" /><path d="M18 14h12l-6 6z" /><path d="M8 8l32 32" className="lv-cut" /></>,
  shoe: <path d="M8 34V16h12l4 8 14 4q4 2 4 6z" />,
  head: <><circle cx="24" cy="26" r="13" /><path d="M10 22q0-15 14-15t14 15z" className="lv-fill" /><path d="M13 27h22v7q-11 9-22 0z" className="lv-fill" /></>,
  wash: <><path d="M24 6q11 14 11 21a11 11 0 0 1-22 0q0-7 11-21z" className="lv-fill" /><path d="M8 42h32" /></>,
  gown: <path d="M17 7h14l11 9-5 8-4-3v21H15V21l-4 3-5-8z" className="lv-fill" />,
  rub: <><rect x="14" y="19" width="20" height="23" rx="3" className="lv-fill" /><path d="M24 19V9h11v4" /></>,
  glove: <path d="M15 42V29l-6-8 4-3 5 5V9h4v11h1V6h4v14h1V8h4v13h1v-9h4v18q0 6-3 12z" className="lv-fill" />,
};

export function Sequence() {
  const steps = [
    ["jewel", "Remove outer layer, jewelry, cosmetics", "Dirty side"],
    ["shoe", "Shoe covers, stepping over the line", "At the line"],
    ["head", "Head cover, facial hair cover, mask", "Clean side"],
    ["wash", "Wash hands and forearms, then dry", "Clean side"],
    ["gown", "Low-lint gown, closed and snug", "Clean side"],
    ["rub", "Alcohol hand rub, let it dry", "Classified room or SCA"],
    ["glove", "Sterile gloves, then sterile 70% IPA", "Classified room or SCA"],
  ];
  return (
    <Figure title="Garbing step cards" caption="Example order for nonhazardous work. Your facility's SOP sets the real one.">
      <ol className="lv-steps">
        {steps.map(([a, t, z], i) => (
          <li key={a}>
            <svg viewBox="0 0 48 48" aria-hidden="true">{ART[a]}</svg>
            <div><span className="lv-zone">{i + 1} · {z}</span><strong>{t}</strong></div>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

export function Garb() {
  const [mode, setMode] = useState("hd");
  const hd = mode === "hd";
  const gown = hd ? C.hdSoft : C.airSoft, edge = hd ? C.hd : C.air;
  const list = hd
    ? ["Head and hair cover", "Eye and face protection when splashes are possible", "Mask, or a fit-tested respirator when drug could be inhaled", "HD-resistant gown that closes at the back", "Two pairs of ASTM D6978 chemotherapy gloves, outer pair sterile", "Two pairs of shoe covers, with the outer pair removed on leaving the C-SEC"]
    : ["Head and hair cover", "Eye protection if your SOP calls for it", "Face mask, plus a facial hair cover if needed", "Low-lint gown, snug at the wrists", "One pair of sterile, powder-free gloves", "One pair of shoe covers"];
  return (
    <Figure title="Compare the garb" caption="Switch between the two and look for what changes: gown, gloves, shoe covers and breathing protection.">
      <Toggle label="Garb type" value={mode} onChange={setMode} options={[["non", "Nonhazardous"], ["hd", "Hazardous"]]} />
      <div className="lv-garb">
        <svg viewBox="0 0 200 350" role="img" aria-label={`${hd ? "Hazardous" : "Nonhazardous"} garb on a figure, with six numbered items`}>
          <g stroke={C.ink} strokeWidth="1.5" strokeLinejoin="round">
            <circle cx="100" cy="54" r="27" fill={C.paper} />
            <path d="M72 48q0-32 28-32t28 32z" fill={gown} />
            <path d="M80 62h40v12q-20 16-40 0z" fill={gown} />
            {hd && <rect x="79" y="49" width="42" height="11" rx="5" fill={C.paper2} />}
            <path d="M82 88h36l30 16 18 84-20 5-16-54 6 150H64l6-150-16 54-20-5 18-84z" fill={gown} />
            <path d="M34 187l20 5-4 24q-6 9-15 4t-7-13z" fill={edge} />
            <path d="M166 187l-20 5 4 24q6 9 15 4t7-13z" fill={edge} />
            {hd && <><path d="M32 196l20 5M168 196l-20 5" stroke={C.paper} strokeWidth="2.5" /></>}
            <path d="M74 289h20v24H60q0-13 14-15zM126 289h-20v24h34q0-13-14-15z" fill={edge} />
            {hd && <path d="M58 318h38M104 318h38" stroke={C.hd} strokeWidth="5" />}
          </g>
          {[[142, 26, 1], [142, 54, 2], [142, 80, 3], [100, 168, 4], [22, 226, 5], [160, 306, 6]].map(([x, y, n]) => <Badge key={n} x={x} y={y} t={n} color={C.ink} r={11} />)}
        </svg>
        <ol>{list.map((t) => <li key={t}>{t}</li>)}</ol>
      </div>
    </Figure>
  );
}

function CuffArt({ good }) {
  return (
    <svg viewBox="0 0 200 90" aria-hidden="true" className="lv-svg">
      <path d={good ? "M0 26H98V64H0z" : "M0 26H78V64H0z"} fill={C.airSoft} stroke={C.ink} strokeWidth="1.5" />
      {!good && <rect x="78" y="30" width="28" height="30" fill={C.badSoft} stroke={C.bad} strokeWidth="1.5" />}
      <path d={`M${good ? 72 : 106} 22H140l40 4q8 2 8 8t-8 7h-20 20q8 2 8 8t-8 7l-40 12H${good ? 72 : 106}z`} fill={C.air} stroke={C.ink} strokeWidth="1.5" />
      <text x="8" y="50" fontSize="14" fill={C.ink}>Sleeve</text>
      {!good && <text x="92" y="82" fontSize="14" fontWeight="600" textAnchor="middle" fill={C.bad}>Bare skin</text>}
    </svg>
  );
}

export function Cuff() {
  return (
    <Figure title="Where the sterile glove cuff goes">
      <DoDont
        good={{ art: <CuffArt good />, text: "Pull the sterile cuff over the sleeve so that nothing opens up when you reach. With HD double gloves, the inner pair sits under the sleeve and the outer pair over it." }}
        bad={{ art: <CuffArt />, text: "Leave a gap. Skin sheds into the hood, and hazardous drug can reach your wrist." }}
      />
    </Figure>
  );
}

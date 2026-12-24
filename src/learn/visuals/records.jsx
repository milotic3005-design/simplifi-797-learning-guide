import { Arrow, Badge, Box, Figure, Svg, T } from "./kit";
import { C } from "./palette";

export function BudPath() {
  const q = (y, t) => <><Box x={14} y={y} w={176} h={58} fill={C.paper2} /><T x={102} y={y + 25} t={t} a="middle" w={600} /></>;
  const end = (y, a, b, f, s) => <><Box x={238} y={y} w={112} h={58} fill={f} stroke={s} sw={2} /><T x={294} y={y + 25} t={a} a="middle" w={700} /><T x={294} y={y + 43} t={b} a="middle" size={12} /></>;
  return (
    <Figure title="Which category is it?" caption="A simplified path for learning. The chapter lists the full conditions for every category.">
      <Svg h={440} label="Decision path: immediate-use conditions, then location, then Category 3 requirements, leading to immediate use or Category 1, 2 or 3">
        {q(12, ["Meets every", "immediate-use condition?"])}
        {end(12, "Immediate use", "Own time limit", C.paper, C.ink2)}
        {q(130, ["Made in a full", "cleanroom suite?"])}
        {end(130, "Category 1", "Shortest BUDs", C.airSoft, C.air)}
        {q(248, ["Meets all Category 3", "requirements?"])}
        {end(248, "Category 3", "Longest possible", C.hdSoft, C.hd)}
        <Box x={14} y={366} w={176} h={62} fill={C.okSoft} stroke={C.ok} sw={2} />
        <T x={102} y={393} t="Category 2" a="middle" w={700} />
        <T x={102} y={412} t="Longer BUDs" a="middle" size={12} />
        {[[41, "Yes"], [159, "No"], [277, "Yes"]].map(([y, t]) => <g key={y}><Arrow d={`M190 ${y} H234`} color={C.ink} /><T x={210} y={y - 8} t={t} a="middle" w={600} /></g>)}
        {[[70, "No"], [188, "Yes"], [306, "No"]].map(([y, t]) => <g key={y}><Arrow d={`M102 ${y} V${y + 56}`} color={C.ink} /><T x={112} y={y + 34} t={t} w={600} /></g>)}
      </Svg>
    </Figure>
  );
}

export function Shortest() {
  const rows = [["Sterility limit (category table)", 300], ["Drug stability in this container", 176], ["Earliest component date", 240]];
  return (
    <Figure title="Line up the limits and stop at the first" caption="Bar lengths are only an example. In this case, stability runs out first, so stability sets the BUD.">
      <Svg h={250} label="Three bars of different lengths. The shortest, drug stability, sets the BUD">
        {rows.map(([t, w], i) => (
          <g key={t}>
            <T x={14} y={26 + i * 58} t={t} w={i === 1 ? 700 : 400} />
            <rect x="14" y={34 + i * 58} width={w} height="18" rx="2" fill={i === 1 ? C.air : C.rule} />
          </g>
        ))}
        <line x1="190" x2="190" y1="86" y2="204" stroke={C.bad} strokeWidth="2.5" strokeDasharray="6 4" />
        <T x={190} y={224} t="Your BUD" a="middle" w={700} size={15} fill={C.bad} />
        <Arrow d="M14 238 H346" color={C.ink2} sw={1.5} />
        <T x={14} y={228} t="Start" size={12} fill={C.ink2} />
      </Svg>
    </Figure>
  );
}

export function Records() {
  return (
    <Figure title="Recipe or receipt?" caption="Typical contents. The chapter and your state decide the full list.">
      <div className="lv-cols">
        <div className="lv-card" style={{ borderColor: C.air }}>
          <h4>Master formulation record</h4>
          <em>The recipe: how it should be made</em>
          <ul><li>Name, strength and dosage form</li><li>Ingredients and amounts</li><li>Container and equipment</li><li>Full instructions</li><li>Expected appearance</li><li>BUD, storage and references</li><li>Quality checks</li></ul>
        </div>
        <div className="lv-card" style={{ borderColor: C.ok }}>
          <h4>Compounding record</h4>
          <em>The receipt: how this one was made</em>
          <ul><li>Date and time of preparation</li><li>Internal ID number</li><li>Lot and expiration of each component</li><li>Amounts actually used</li><li>Who made it and who checked it</li><li>Assigned BUD and storage</li><li>Results of quality checks</li></ul>
        </div>
      </div>
    </Figure>
  );
}

export function Label() {
  const lines = [["Drug, strength, total volume", 700], ["Route: IV infusion", 400], ["Store: refrigerate", 400], ["Use by: date and time", 700], ["Internal ID: sample", 400], ["CAUTION: hazardous drug", 700]];
  const keys = ["Active ingredient, amount and strength", "Route of administration", "Storage condition", "BUD", "Batch or prescription identifier", "Special handling, when it applies"];
  return (
    <Figure title="Read a CSP label" caption="A teaching example with no real drug or date.">
      <Svg h={400} label="Sample label with six numbered elements and a key">
        <Box x={24} y={12} w={312} h={204} sw={2} r={8} />
        <rect x="24" y="180" width="312" height="36" fill={C.hdSoft} />
        <rect x="24" y="12" width="312" height="204" rx="8" fill="none" stroke={C.ink} strokeWidth="2" />
        {lines.map(([t, w], i) => <g key={t}><Badge x={46} y={34 + i * 33} t={i + 1} r={10} /><T x={66} y={39 + i * 33} t={t} w={w} size={14} /></g>)}
        {keys.map((t, i) => <g key={t}><T x={28} y={246 + i * 27} t={`${i + 1}`} w={700} /><T x={46} y={246 + i * 27} t={t} /></g>)}
      </Svg>
    </Figure>
  );
}

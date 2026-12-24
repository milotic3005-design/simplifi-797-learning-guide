// One step-through animation per module. The drawing for a step is always complete;
// CSS transitions (.mv in art.css) carry the parts from the previous step to it, so nothing depends on motion.
import { useEffect, useState } from "react";
import { Bag, Card, Disc, Dots, Germ, Ground, Hand, Hood, Person, Plate, Put, Sheet, Sign, Vial, Way, Wipe, Words, Drop } from "./things";

/** A part that moves when its numbers change. */
const Mv = ({ x = 0, y = 0, r = 0, s = 1, o = 1, wait = 0, children }) => (
  <g className="mv" style={{ transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`, opacity: o, transitionDelay: `${wait}ms` }}>{children}</g>
);
const show = (on) => (on ? 1 : 0);

function Rooms({ i }) {
  const dress = i > 0;
  return <>
    <Card x={10} y={16} w={400} h={200} r={14} f="sand-floor" /><Card x={104} y={30} w={294} h={172} r={12} f="blue-rim" /><Card x={204} y={42} w={184} h={148} r={10} f="blue-floor" />
    <Words x={56} y={42} t="Corridor" /><Words x={154} y={54} t="Anteroom" /><Words x={250} y={62} t="Buffer room" />
    <Hood x={278} y={72} w={102} h={92}><Way from={[32, 34]} to={[56, 34]} /><Mv o={show(i === 3)} wait={500}><Vial x={70} y={56} s={0.7} /></Mv></Hood><Words x={329} y={182} t="Hood" />
    <Dots at={[[28, 66, 4], [84, 78], [30, 110, 5], [82, 126], [24, 160], [80, 186, 4], [40, 196], [122, 80], [190, 96], [120, 180], [218, 176, 2.4]]} />
    <Mv x={[56, 152, 240, 254][i]} y={82}><Person x={0} y={0} s={0.72} hideHair={dress} /><Mv o={show(dress)} wait={dress ? 700 : 0}><Person x={0} y={0} s={0.72} cap mask gown gloves="blue" shoes /></Mv></Mv>
  </>;
}

function Garbing({ i }) {
  const item = [{ shoes: 1 }, { shoes: 1, cap: 1, mask: 1 }, { shoes: 1, cap: 1, mask: 1 }, { shoes: 1, cap: 1, mask: 1, gown: 1 }, { shoes: 1, cap: 1, mask: 1, gown: 1 }, { shoes: 1, cap: 1, mask: 1, gown: 1, gloves: "blue" }];
  const names = ["Shoe covers", "Head cover, mask", "Wash", "Gown", "Sanitizer, dry", "Sterile gloves"];
  return <>
    <Ground y={206} /><Dots at={[[150, 40], [270, 62], [146, 104, 4], [274, 128], [160, 168], [262, 178, 4]].slice(i)} />
    {item.map((p, k) => <Mv key={k} o={show(k <= i)}><Person x={210} y={14} s={1.36} {...p} /></Mv>)}
    <Mv o={show(i === 2)}><Drop x={166} y={128} /><Drop x={254} y={128} /><Drop x={160} y={156} s={0.8} /><Drop x={262} y={154} s={0.8} /></Mv>
    <Mv o={show(i === 4)}><Drop x={168} y={156} s={0.8} f="green" /><Drop x={252} y={156} s={0.8} f="green" /></Mv>
    {names.map((t, k) => <Mv key={t} x={k < 3 ? 8 : 284} y={22 + (k % 3) * 62} o={k <= i ? 1 : 0.45}><Card x={0} y={0} w={128} h={48} r={8} f={k === i ? "blue-deep" : "piece"} /><Words x={64} y={21} t={`${k + 1}`} size={15} f={k === i ? "piece" : "blue-deep"} /><Words x={64} y={39} t={t} f={k === i ? "piece" : "ink"} /></Mv>)}
  </>;
}

/** Syringe pointing down whose plunger can move: `pull` runs from 0 to 1. */
function Draw({ pull, liquid }) {
  return <>
    <Mv y={-46 * pull}><Sheet d="M-3-58H3V18H-3z" f="sand-floor" e="ink-2" lift={0} /><Card x={-13} y={-64} w={26} h={7} r={2} f="sand-floor" e="ink-2" /></Mv>
    <Card x={-12} y={-34} w={24} h={60} r={4} e="ink-2" />
    <clipPath id="sc-barrel"><path d="M-10-32H10V24H-10z" /></clipPath>
    <g clipPath="url(#sc-barrel)"><Mv y={-46 * pull}><path d="M-3-60H3V18H-3z" fill="var(--a-sand-bits)" /><path d="M-10 18H10V24H-10z" fill="var(--a-ink-2)" /></Mv>
      <Mv y={-46 * pull} o={show(liquid)}><path d="M-10 24H10V80H-10z" fill="var(--a-blue-bits)" /></Mv></g>
    <Card x={-18} y={-38} w={36} h={6} r={2} f="sand-floor" e="ink-2" lift={0} /><path d="M0 26V62" stroke="var(--a-ink-2)" strokeWidth="2.6" strokeLinecap="round" />
  </>;
}
function Withdraw({ i }) {
  const upside = i === 3 || i === 4;
  return <>
    <Card x={14} y={12} w={32} h={208} r={5} f="blue-bits" e="blue-deep" /><path d={Array.from({ length: 16 }, (_, k) => `M21 ${24 + k * 12}h18`).join("")} stroke="var(--a-piece)" strokeWidth="2" />
    <Words x={92} y={30} t="First air" f="blue-deep" />{[54, 116, 178].map((y) => <Way key={y} from={[58, y]} to={[126, y]} />)}
    <Mv x={210} y={118} r={upside ? 180 : 0}>
      <Put x={0} y={54}><Sheet d="M-9-20H9V-15Q24-12 24-2V34Q24 40 18 40H-18Q-24 40-24 34V-2Q-24-12-9-15z" e="ink-2" />
        <Mv o={show(!upside)}><path d={`M-22 ${i > 4 ? 18 : 2}H22V34Q22 38 18 38H-18Q-22 38-22 34z`} fill="var(--a-blue-bits)" /></Mv>
        <Mv o={show(upside)}><path d={`M-8-18H8V-13Q22-10 22-2V${i > 3 ? 12 : 24}H-22V-2Q-22-10-8-13z`} fill="var(--a-blue-bits)" /></Mv>
        <Card x={-11} y={-27} w={22} h={8} r={2} f="sand-bits" e="ink-2" lift={0} /></Put>
      <Mv y={[-90, -62, -22, -22, -22, -62][i]} o={show(i > 0)}><Draw pull={[0, 0.8, 0.05, 0.05, 0.9, 0.9][i]} liquid={i > 3} /></Mv>
    </Mv>
    <Mv x={i === 0 ? 210 : 330} y={i === 0 ? 136 : 90} r={i === 0 ? -6 : 10} o={show(i === 0)}><Wipe x={0} y={0} s={1.1} /></Mv>
    <Mv o={show(i === 0)} wait={300}><Words x={304} y={140} t="Rub, then dry" /></Mv>
    <Mv o={show(i === 1)}><Words x={300} y={74} t="Slightly less air" /></Mv>
    <Mv o={show(i === 2)}><Way from={[256, 98]} to={[232, 126]} /><Words x={306} y={92} t="Air goes in" /></Mv>
    <Mv o={show(upside)}><Hand x={300} y={i > 2 ? 72 : 90} s={0.95} turn={-90} /><Words x={320} y={124} t="Hand to the side" /></Mv>
    <Mv o={show(i === 4)}><Way from={[262, 160]} to={[262, 196]} f="green-deep" /><Words x={330} y={184} t="Liquid out" f="green-deep" /></Mv>
    <Mv o={show(i === 5)}><Sign x={300} y={56} s={1.3} kind="ok" /><Words x={326} y={98} t="Inspect it" /></Mv>
  </>;
}

function Earliest({ i }) {
  const rows = [["Sterility limit", 300, "blue-floor"], ["Drug stability", 176, "green"], ["Ingredient dates", 236, "sand-floor"]];
  return <>
    <path d="M24 194H396" stroke="var(--a-ink-2)" strokeWidth="2.5" /><Words x={24} y={214} t="Compounding starts" a="start" /><Words x={396} y={214} t="Later" a="end" />
    {rows.map(([t, w, f], k) => <Mv key={t} x={k <= i ? 24 : -340} y={26 + k * 54} o={i > 2 && k !== 1 ? 0.55 : 1}><Card x={0} y={0} w={w} h={40} r={6} f={f} /><Words x={14} y={25} t={t} a="start" size={15} /></Mv>)}
    <Mv x={i > 2 ? 200 : 390} o={show(i > 2)}><path d="M0 14V194" stroke="var(--a-red-deep)" strokeWidth="3.5" strokeDasharray="7 5" /><Sheet d="M0 6H112L100 17 112 28H0z" f="red-deep" e="red-deep" /><Words x={50} y={22} t="Earliest" f="piece" /></Mv>
    <Mv x={i > 3 ? 352 : 470} y={126}><Bag x={0} y={0} s={1.35} label={false}><Card x={-19} y={-8} w={38} h={30} r={2} /><Words x={0} y={13} t="BUD" f="red-deep" /></Bag></Mv>
  </>;
}

const COLONIES = [[-12, -8], [10, 4], [2, 16]], MORE = [[8, -12], [-10, 10]];
function Fingertips({ i }) {
  const over = i > 2;
  const plate = (x, dots, t, press, mirror) => <>
    <Mv x={x} y={138}><Plate x={0} y={0} s={1.25} /><Mv o={show(i > 3)} s={i > 3 ? 1.25 : 0.1} wait={i > 3 ? 300 : 0}><Dots at={dots} r={4} /></Mv>
      <Mv o={over && i < 4 ? 1 : 0} y={over ? 0 : -60}><Disc r={47} f="blue-rim" e="ink-2" /><Words x={0} y={5} t="Upside down" /></Mv></Mv>
    <Words x={x} y={212} t={t} />
    <Mv x={x} y={press ? 116 : 46} o={show(!over)} r={180}><Hand x={0} y={0} s={1.1} mirror={mirror} /></Mv>
  </>;
  return <>
    <Mv o={show(i < 4)}><Words x={350} y={40} t={i === 3 ? "Incubate" : "No alcohol now"} f={i === 3 ? "ink" : "red-deep"} /></Mv>
    {plate(80, COLONIES, "Left hand", i === 1, false)}{plate(206, MORE, "Right hand", i === 2, true)}
    <Mv o={show(i > 3)} wait={600}><Words x={143} y={148} t="+" size={26} /><Words x={272} y={148} t="=" size={26} /><Card x={296} y={84} w={104} h={104} r={10} e="red-deep" sw={2} /><Words x={348} y={108} t="Total" /><Dots r={6} at={[[322, 132], [348, 132], [374, 132], [334, 160], [362, 160]]} /></Mv>
  </>;
}

function FourWipes({ i }) {
  const f = ["hd", "sand-rim", "blue-floor", "green"][i - 1] || "piece";
  const dirt = [[96, 150], [142, 176], [226, 148], [280, 178], [330, 154], [186, 182]];
  return <>
    <Card x={14} y={118} w={392} h={92} r={10} f="line-2" e="ink-2" /><Card x={22} y={124} w={376} h={78} r={7} f="sand-rim" lift={0} />
    <Mv o={i < 2 ? 1 : 0}><Sheet d="M70 160Q76 138 126 146T220 140Q310 134 342 156T270 184Q190 194 130 184T70 160z" f="hd" e="hd-deep" lift={1} /></Mv>
    <Mv o={i === 1 ? 1 : 0}><Sheet d="M70 160Q76 138 126 146T220 140Q310 134 342 156T270 184Q190 194 130 184T70 160z" f="sand-bits" e="sand-edge" lift={1} /></Mv>
    <Mv o={show(i < 3)}>{dirt.map(([x, y], k) => <Sheet key={k} d={`M${x} ${y}l7-5 8 4-3 7-9 1z`} f="ink-2" e="ink" lift={0} />)}</Mv>
    <Mv o={show(i < 4)}><Germ x={116} y={170} s={0.8} /><Germ x={246} y={168} s={0.9} /><Germ x={310} y={166} s={0.7} /></Mv>
    <Mv x={i === 0 ? -60 : 344} y={i % 2 ? 150 : 174} o={show(i > 0)}><Wipe x={0} y={0} s={1.7} turn={-8} f={f} /></Mv>
    {["Deactivate", "Decontaminate", "Clean", "Disinfect"].map((t, k) => <Mv key={t} x={14 + [0, 98, 218, 302][k]} y={34} o={k < i ? 1 : 0.5}><Card x={0} y={0} w={[90, 112, 76, 90][k]} h={52} r={8} f={k === i - 1 ? "blue-deep" : "piece"} /><Words x={[45, 56, 38, 45][k]} y={22} t={`${k + 1}`} size={16} f={k === i - 1 ? "piece" : "blue-deep"} /><Words x={[45, 56, 38, 45][k]} y={41} t={t} f={k === i - 1 ? "piece" : "ink"} /></Mv>)}
  </>;
}

const SCENES = {
  1: { title: "Walk toward the clean air", Art: Rooms, steps: ["People are the main source of germs and particles. In the corridor they are everywhere.", "In the anteroom you wash and garb.", "You work in the buffer room, where the air is cleaner again.", "The sterile product is only ever exposed inside the hood, the cleanest space of all."] },
  2: { title: "Garb up, one piece at a time", Art: Garbing, note: "This is one common example. Follow the order in your SOP.", steps: ["Shoe covers go on one at a time as each foot crosses the line of demarcation.", "Head cover and face mask next, with all hair tucked in.", "Clean under the nails, then wash hands and forearms up to the elbows and dry completely.", "Put on a low-lint gown that closes fully and fits snugly at the wrists.", "Rub in alcohol-based hand sanitizer and let it dry fully.", "Sterile gloves go on last. Pull each cuff over the gown sleeve."] },
  3: { title: "Withdraw from a vial (nonhazardous)", Art: Withdraw, note: "Do not add pressure to a hazardous drug vial.", steps: ["Wipe the stopper with sterile 70% IPA using friction, then let it dry.", "Draw in slightly less air than the volume you want to withdraw.", "Enter the stopper bevel up, bring the needle upright, and exchange air in small amounts.", "Invert the vial. Keep your fingers out of the first air around the needle and stopper.", "Exchange air and liquid in small amounts until you have your volume.", "Withdraw the needle and inspect the liquid for cores or particles."] },
  4: { title: "Line up the limits", Art: Earliest, note: "The strip lengths are only an example, not real day limits.", steps: ["Start with the sterility limit for the category, read from the chapter's BUD table.", "Add the stability evidence for that drug, strength, diluent and container.", "Add the expiration date or BUD of every ingredient.", "The earliest limit wins, even when the category allows longer.", "Put that date, the time and the storage condition on the label."] },
  5: { title: "Take a gloved fingertip sample", Art: Fingertips, note: "The number of dots is only an example. Read the action level in the chapter.", steps: ["Garb fully, including sterile gloves. Do not apply sterile IPA just before sampling.", "Gently press each fingertip and the thumb pad of one hand onto the agar.", "Repeat with the other hand on the second plate.", "Close the plates and incubate them upside down.", "Count both plates, add them together, and compare the total with the action level."] },
  6: { title: "Four wipes, one order", Art: FourWipes, note: "Products and contact times come from the label and your SOP.", steps: ["After HD work a surface can hold drug residue, soil and germs.", "Deactivate: the drug is made inactive, but its residue is still there.", "Decontaminate: a fresh wipe lifts the residue away.", "Clean: a germicidal detergent removes the soil.", "Disinfect last, because disinfectants work poorly on dirty surfaces."] },
};

export default function Scene({ n }) {
  const { title, Art, steps, note } = SCENES[n];
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = steps.length - 1;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      setI(i + 1);
      if (i + 1 >= last) setPlaying(false);
    }, i === 0 ? 1200 : 3600);
    return () => clearTimeout(t);
  }, [playing, i, last]);

  const go = (k) => { setPlaying(false); setI(Math.min(last, Math.max(0, k))); };
  const play = () => { if (i === last) setI(0); setPlaying(!playing); };
  return (
    <section className="pc sc" aria-label={title}>
      <div className="sc-stage"><svg viewBox="0 0 420 224" role="img" aria-label={`${title}, step ${i + 1}: ${steps[i]}`}><Art i={i} /></svg></div>
      <div className="sc-foot">
        <h3 className="sc-title">{title}</h3>
        <div aria-live="polite"><span className="sc-count">Step {i + 1} of {steps.length}</span><p className="sc-line">{steps[i]}</p></div>
        <div className="sc-ctl">
          <button type="button" className="is-play" onClick={play}>{playing ? "Pause" : i === last ? "Replay" : "Play"}</button>
          <button type="button" aria-disabled={i === 0} onClick={() => go(i - 1)}>Previous</button>
          <button type="button" aria-disabled={i === last} onClick={() => go(i + 1)}>Next</button>
        </div>
        {note && <p className="sc-note" style={{ margin: "12px 0 0" }}>{note}</p>}
      </div>
    </section>
  );
}

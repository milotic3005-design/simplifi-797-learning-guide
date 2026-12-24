// One cut-paper picture for every idea and every common mistake in the lessons.
// Ids: "m3-e1" is module 3, explanation 2; "m3-x0" is module 3, mistake 1 (both counted from 0, in content.js order).
// A picture is 320 by 180. Each entry is [description for screen readers, drawing].
import { Ampule, Bag, Bin, Bottle, Calendar, Card, Clock, Disc, Dots, Drop, Gauge, Germ, Ground, Hand, Hood, Lens, Page, Person, Plate, Put, Seal, Sheet, Sign, Syringe, Union, Vial, Wavy, Way, Wipe, Words } from "./things";
import REF_PICS from "./refPics";

const Stroke = ({ d, f = "ink-2", sw = 2.4, dash }) => <path d={d} fill="none" stroke={`var(--a-${f})`} strokeWidth={sw} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round" />;
const Door = ({ x, y }) => <Put x={x} y={y}><Card x={0} y={0} w={54} h={112} r={3} f="ink-2" e="ink" /><Sheet d="M4 4L-30 14V118L4 108z" f="blue-floor" e="blue-deep" /><circle cx="-23" cy="66" r="3" fill="var(--a-blue-deep)" /></Put>;
const Carton = ({ x, y, s, t }) => <Put x={x} y={y} s={s}><Card x={-24} y={-18} w={48} h={36} r={2} f="sand-bits" e="sand-edge" /><Stroke d="M-24-6H24M0-18V-6" f="sand-edge" />{t && <Words x={0} y={12} t={t} />}</Put>;
const Residue = ({ x, y, s }) => <Put x={x} y={y} s={s}><Sheet d="M-34 0Q-30-11-12-8T14-9Q34-9 34 1T10 9Q-8 13-20 8T-34 0z" f="hd" e="hd-deep" lift={1} /></Put>;
const Cabinet = (p) => <Hood kind="v" {...p} />;
const Hot = ({ d }) => <Stroke d={d} f="red-deep" sw={3} />;

const PICS = {
  // Module 1
  "m1-e0": ["Three sheets of paper nested inside each other: corridor, anteroom and buffer room, with a hood and a vial at the center. Fewer particles reach each inner sheet.", <>
    <Card x={14} y={12} w={292} h={156} r={14} f="sand-floor" /><Card x={74} y={24} w={222} h={132} r={12} f="blue-rim" /><Card x={142} y={36} w={144} h={108} r={10} f="blue-floor" />
    <Hood x={182} y={52} w={92} h={76}><Vial x={58} y={42} s={0.62} /></Hood>
    <Dots at={[[28, 30, 4], [46, 52], [30, 74, 5], [56, 32, 3], [26, 104], [52, 140, 4], [30, 150, 3], [60, 78, 3], [94, 44, 3], [122, 60], [96, 134, 3], [156, 60, 2.4]]} />
    <Person x={104} y={58} s={0.6} /></>],
  "m1-e1": ["Three round samples of air labeled ISO 8, ISO 7 and ISO 5. The dots get fewer from left to right.", <>
    {[[62, "ISO 8", [[-20, -14], [-8, 12], [10, -20], [18, 4], [-24, 8], [4, -4], [0, 26], [20, 20], [-10, -26], [26, -10], [-14, 24]]], [160, "ISO 7", [[-14, -10], [12, 8], [4, -20], [-10, 18]]], [258, "ISO 5", [[10, -8]]]].map(([x, t, d], i) => (
      <Put key={t} x={x} y={76}><Disc r={40} f={["sand-rim", "blue-rim", "piece"][i]} e="blue-deep" sw={2} /><Dots at={d} r={3.4} /><Words x={0} y={66} t={t} size={16} /></Put>))}
    <Way from={[106, 76]} to={[118, 76]} /><Way from={[204, 76]} to={[216, 76]} /></>],
  "m1-e2": ["Two rooms. The nonhazardous room is at positive pressure and air pushes out. The hazardous room is at negative pressure and air is pulled in.", <>
    <Card x={34} y={34} w={96} h={92} r={8} f="blue-floor" e="blue-deep" sw={2} /><Words x={82} y={98} t="+" size={54} w={700} f="blue-deep" />
    <Way from={[110, 62]} to={[150, 62]} /><Way from={[54, 62]} to={[10, 62]} /><Way from={[82, 52]} to={[82, 14]} />
    <Card x={192} y={34} w={96} h={92} r={8} f="hd" e="hd-deep" sw={2} /><Words x={240} y={98} t="−" size={54} w={700} f="hd-deep" />
    <Way from={[308, 62]} to={[268, 62]} f="hd-deep" /><Way from={[172, 62]} to={[214, 62]} f="hd-deep" /><Way from={[240, 12]} to={[240, 52]} f="hd-deep" />
    <Words x={82} y={156} t="Clean air out" /><Words x={240} y={156} t="Drug held in" /></>],
  "m1-e3": ["A hood standing inside a room. The hood is labeled PEC and the room is labeled SEC.", <>
    <Card x={24} y={14} w={272} h={152} r={10} f="blue-floor" e="blue-deep" sw={2} /><Words x={74} y={42} t="SEC: room" />
    <Person x={78} y={56} s={0.68} cap mask gown gloves="blue" />
    <Hood x={128} y={48} w={152} h={102}><Way from={[34, 40]} to={[78, 40]} /><Way from={[34, 66]} to={[78, 66]} /><Vial x={102} y={58} s={0.8} /></Hood><Words x={214} y={40} t="PEC: hood" /></>],
  "m1-x0": ["A carton holds a cleanroom door open and used air streams in.", <>
    <Ground /><Door x={164} y={34} /><Carton x={122} y={140} s={0.9} /><Wavy x={36} y={62} s={1.5} /><Wavy x={24} y={96} s={1.5} /><Dots at={[[40, 40], [98, 78], [70, 118], [206, 70], [232, 98, 4], [214, 126]]} /><Sign x={276} y={52} s={1.4} kind="no" /></>],
  "m1-x1": ["In a horizontal flow hood, air crosses a hazardous drug vial and carries drug to the worker's face.", <>
    <Ground /><Hood x={20} y={26} w={168} h={122}><Way from={[36, 42]} to={[80, 42]} /><Way from={[36, 70]} to={[80, 70]} /><Vial x={108} y={74} tone="hd" /></Hood>
    <Wavy x={162} y={58} s={1.3} f="hd-deep" /><Wavy x={162} y={82} s={1.3} f="hd-deep" /><Dots at={[[182, 46], [204, 70], [222, 44], [218, 92]]} f="hd-deep" /><Person x={268} y={34} s={1.05} /></>],
  "m1-x2": ["A log page full of ticks next to a gauge whose needle is outside the green range.", <>
    <Page x={44} y={28} w={104} h={126} rows={5} clip ticks={[1, 1, 1, 1, 1]} /><Gauge x={224} y={84} s={1.8} needle={62} /><Sign x={280} y={36} s={1.2} kind="stop" /></>],
  "m1-x3": ["Cartons cover the front grille of a safety cabinet, and the air curtain is broken.", <>
    <Ground /><Cabinet x={60} y={16} w={176} h={132} grille><Way from={[40, 34]} to={[40, 98]} /><Way from={[70, 34]} to={[70, 98]} /><Wavy x={122} y={50} turn={-20} /><Wavy x={118} y={76} turn={12} /></Cabinet><Carton x={214} y={122} s={0.9} /><Carton x={222} y={92} s={0.7} /><Sign x={282} y={48} s={1.4} kind="no" /></>],

  // Module 2
  "m2-e0": ["A person in street clothes sheds dots all around. The same person in full garb keeps them in.", <>
    <Ground /><Person x={90} y={18} s={0.95} /><Dots at={[[42, 34], [54, 68, 4], [38, 98], [136, 38, 4], [132, 74], [146, 106], [48, 130, 2.6], [128, 128, 4], [116, 20], [62, 20, 2.6]]} />
    <Way from={[146, 78]} to={[180, 78]} /><Person x={234} y={18} s={0.95} cap mask gown gloves="blue" shoes /></>],
  "m2-e1": ["Garb items on numbered cards above an SOP page: the facility decides the order.", <>
    {[0, 1, 2, 3].map((i) => <Put key={i} x={28 + i * 48} y={44 + (i % 2) * 10}><Card x={0} y={0} w={42} h={56} r={5} /><Words x={21} y={36} t={["1", "2", "3", "?"][i]} size={22} f="blue-deep" /></Put>)}
    <Stroke d="M38 124Q110 144 196 122" dash="2 8" sw={4} f="blue-bits" /><Page x={226} y={30} w={72} h={112} rows={4} title="SOP" ticks={[1, 1, 1, 1]} /></>],
  "m2-e2": ["Left: a garbed worker with an arrow blocked on its way to the vial. Right: hazardous drug garb also blocks the drug on its way to the worker.", <>
    <Ground /><Person x={48} y={34} s={0.82} cap mask gown gloves="blue" /><Vial x={128} y={112} s={0.9} /><Way from={[80, 70]} to={[104, 88]} f="red-deep" dash /><Stroke d="M104 66V104" f="blue-deep" sw={5} />
    <Stroke d="M160 24V150" f="line-2" sw={2} dash="4 6" /><Person x={206} y={34} s={0.82} cap mask gown="hd" gloves="hd" shoes shield /><Vial x={290} y={112} s={0.9} tone="hd" /><Way from={[270, 94]} to={[246, 78]} f="hd-deep" dash /><Stroke d="M248 60V100" f="hd-deep" sw={5} /></>],
  "m2-x0": ["A hand still wet with sanitizer about to go into a glove.", <>
    <Hand x={92} y={92} s={1.35} tone="skin" turn={6} /><Drop x={62} y={84} /><Drop x={102} y={104} /><Drop x={90} y={62} s={0.8} /><Drop x={124} y={84} s={0.8} /><Drop x={74} y={140} /><Way from={[142, 92]} to={[184, 92]} f="red-deep" /><Hand x={234} y={92} s={1.35} turn={-4} /><Sign x={290} y={36} s={1.2} kind="no" /></>],
  "m2-x1": ["A gap of bare skin between a glove cuff and a gown sleeve.", <>
    <Card x={-20} y={62} w={122} h={62} r={8} /><Card x={86} y={58} w={20} h={70} r={5} f="sand-rim" /><Card x={104} y={70} w={60} h={46} r={4} f="skin" e="skin-line" />
    <Hand x={204} y={93} s={1.5} turn={90} /><Dots at={[[118, 52], [138, 40, 4], [150, 56], [126, 140, 4], [146, 132]]} /><Hot d="M106 146H160M106 140V152M160 140V152" /><Words x={133} y={172} t="Bare skin" f="red-deep" /></>],
  "m2-x2": ["A worker in hazardous drug garb walks toward a keyboard and phone, dropping residue along the way.", <>
    <Ground /><Person x={66} y={20} s={0.94} cap mask gown="hd" gloves="hd" shoes /><Dots at={[[104, 96], [118, 128, 4], [138, 112], [152, 142, 4], [170, 122]]} f="hd-deep" /><Way from={[112, 70]} to={[164, 70]} f="red-deep" />
    <Card x={186} y={104} w={82} h={30} r={5} /><Stroke d="M196 114H258M196 123H258" f="line-2" sw={5} dash="4 6" /><Card x={278} y={92} w={26} h={44} r={5} f="ink-2" e="ink" /><path d="M282 98h18v28h-18z" fill="var(--a-blue-floor)" /><Dots at={[[214, 108], [242, 126], [292, 112]]} f="hd-deep" /><Sign x={240} y={50} s={1.4} kind="no" /></>],
  "m2-x3": ["Sanitizer leaves drug on a hand. Soap and water wash it away.", <>
    <Bottle x={42} y={98} s={0.95} t="gel" /><Hand x={106} y={92} tone="skin" s={1.05} /><Dots at={[[98, 76], [112, 96], [104, 112], [118, 70]]} f="hd-deep" r={3.6} /><Sign x={132} y={34} kind="no" />
    <Stroke d="M160 22V160" f="line-2" sw={2} dash="4 6" /><Union f="line-2" e="ink-2" lines={[["M184 66V44Q184 32 198 32H214V44", 10]]} /><Stroke d="M208 56V84M215 56V90M222 56V84" f="blue-bits" sw={4} /><Hand x={218} y={122} tone="skin" s={1.05} cuff={false} /><Dots at={[[250, 150], [264, 162], [240, 164]]} f="hd-deep" /><Sign x={286} y={34} kind="ok" /></>],
  "m2-x4": ["A stiff brush scrubs a hand and loosens flakes of skin.", <>
    <Hand x={112} y={96} s={1.4} tone="skin" /><Put x={186} y={78} turn={-24}><Stroke d="M-34 10V28M-24 10V28M-14 10V28M-4 10V28M6 10V28M16 10V28M26 10V28M34 10V28" f="ink-2" sw={3} /><Card x={-42} y={-10} w={84} h={22} r={9} f="sand-bits" e="sand-edge" /></Put>
    <Dots at={[[160, 118], [174, 134, 4], [152, 142], [190, 124], [202, 146, 4], [70, 40]]} /><Sign x={276} y={44} s={1.4} kind="no" /></>],

  // Module 3
  "m3-e0": ["Air leaves a filter and reaches the vial untouched. Below, a hand stands in the stream and the air past it is no longer first air.", <>
    <Card x={14} y={14} w={30} h={152} r={5} f="blue-bits" e="blue-deep" /><Stroke d="M22 26H36M22 38H36M22 50H36M22 62H36M22 74H36M22 86H36M22 98H36M22 110H36M22 122H36M22 134H36M22 146H36" f="piece" />
    <Way from={[54, 38]} to={[222, 38]} /><Way from={[54, 58]} to={[222, 58]} /><Vial x={254} y={50} /><Sign x={300} y={26} s={0.9} kind="ok" />
    <Way from={[54, 118]} to={[100, 118]} /><Way from={[54, 140]} to={[100, 140]} /><Hand x={142} y={136} s={0.86} /><Wavy x={178} y={120} /><Wavy x={178} y={142} /><Vial x={254} y={130} /><Sign x={300} y={106} s={0.9} kind="no" /></>],
  "m3-e1": ["A syringe whose needle, tip and plunger shaft are marked in red as critical, beside a vial with its stopper marked.", <>
    <Syringe x={128} y={72} s={1.15} fill={0.6} hot /><Hot d="M170 100V112M206 100V112M170 106H206" /><Words x={188} y={134} t="Tip and needle" f="red-deep" /><Hot d="M22 100V112M82 100V112M22 106H82" /><Words x={56} y={134} t="Shaft" f="red-deep" />
    <Vial x={274} y={84} s={1.1} cap={false} /><Hot d="M260 54H288" /><Words x={274} y={38} t="Stopper" f="red-deep" /></>],
  "m3-e2": ["A sealed vial with a needle in it. Arrows show equal exchange: a little air in, liquid out.", <>
    <Vial x={112} y={108} s={1.7} cap={false} level={0.65} /><Syringe x={112} y={-6} s={0.9} turn={90} fill={0.2} />
    <Way from={[84, 22]} to={[84, 62]} /><Words x={74} y={46} t="Air in" a="end" /><Way from={[142, 62]} to={[142, 22]} f="green-deep" /><Words x={154} y={46} t="Liquid out" a="start" /><Gauge x={248} y={112} s={1.35} needle={-14} /></>],
  "m3-x0": ["A gloved hand passes above an open vial in a vertical flow hood and particles fall onto the stopper.", <>
    <Cabinet x={46} y={8} w={196} h={160}><Way from={[36, 34]} to={[36, 124]} /><Way from={[62, 34]} to={[62, 124]} /><Vial x={104} y={114} cap={false} /></Cabinet><Hand x={176} y={64} turn={-90} s={0.95} /><Dots at={[[140, 86], [152, 92, 2.4], [160, 84], [148, 78, 2.4]]} /><Sign x={282} y={40} s={1.4} kind="no" /></>],
  "m3-x1": ["A needle pushes into a stopper still covered in drops of alcohol.", <>
    <Vial x={142} y={122} s={1.5} cap={false} /><Syringe x={142} y={-4} s={0.95} turn={90} fill={0.3} /><Drop x={116} y={78} /><Drop x={168} y={76} /><Drop x={106} y={96} s={0.8} /><Drop x={180} y={98} s={0.8} /><Clock x={246} y={84} s={1.3} /><Words x={246} y={136} t="Let it dry" /><Sign x={56} y={46} s={1.4} kind="no" /></>],
  "m3-x2": ["Fingers grip the plunger shaft, and germs slide into the barrel with it.", <>
    <Syringe x={186} y={104} s={1.25} fill={0.95} hot /><Hand x={88} y={54} turn={180} s={0.95} /><Germ x={122} y={128} s={0.8} /><Germ x={62} y={134} s={0.7} /><Way from={[100, 150]} to={[150, 150]} f="red-deep" /><Sign x={284} y={44} s={1.3} kind="no" /></>],
  "m3-x3": ["Glass caught on a filter needle is flushed out into the bag.", <>
    <Ampule x={34} y={110} /><Way from={[54, 96]} to={[78, 88]} f="ink-2" /><Syringe x={136} y={84} s={0.86} fill={0.5} /><Card x={166} y={72} w={18} h={24} r={3} f="sand-bits" e="ink-2" lift={0} />
    {[[208, 100], [222, 82], [216, 118], [232, 104]].map(([x, y], i) => <Sheet key={i} d={`M${x} ${y}l7 3-5 7z`} f="blue-floor" e="red-deep" lift={0} />)}<Bag x={272} y={98} s={1.15} /><Words x={174} y={56} t="Filter" /><Words x={214} y={148} t="Glass" f="red-deep" /></>],
  "m3-x4": ["Forced air makes a hazardous drug vial spray as the needle leaves.", <>
    <Vial x={118} y={124} s={1.5} tone="hd" cap={false} /><Syringe x={118} y={-22} s={0.9} turn={90} fill={0.1} /><Stroke d="M104 72L74 48M132 72L164 46M108 66L94 34M128 66L144 32" f="hd-deep" sw={3} dash="2 7" />
    <Dots at={[[66, 38, 4], [90, 24], [172, 38, 4], [150, 22], [56, 58], [180, 60]]} f="hd-deep" /><Gauge x={244} y={104} s={1.4} needle={66} /><Sign x={286} y={36} s={1.2} kind="no" /></>],

  // Module 4
  "m4-e0": ["A sealed carton from the manufacturer with an expiration date, and a compounded bag with a beyond-use date.", <>
    <Carton x={82} y={80} s={1.8} /><Words x={82} y={150} t="Expiration date" /><Stroke d="M160 24V160" f="line-2" sw={2} dash="4 6" /><Bag x={220} y={72} s={1.2} /><Clock x={276} y={56} s={0.95} /><Words x={238} y={156} t="Beyond-use date" /></>],
  "m4-e1": ["Category 1 with a hood alone, category 2 with a hood in a suite, category 3 with a suite and a sterility test.", <>
    {[62, 160, 258].map((x, i) => <Put key={x} x={x} y={0}>{i > 0 && <Card x={-44} y={26} w={88} h={104} r={8} f="blue-floor" e="blue-deep" />}<Hood x={-32} y={42} w={64} h={52} /><Words x={0} y={158} t={`Category ${i + 1}`} /></Put>)}<Plate x={258} y={112} s={0.42} /></>],
  "m4-e2": ["Three paper strips of different lengths. A flag marks the end of the shortest one.", <>
    {[["Sterility", 224, "blue-floor"], ["Stability", 132, "green"], ["Ingredients", 184, "sand-floor"]].map(([t, w, f], i) => <Put key={t} x={24} y={28 + i * 44}><Card x={0} y={0} w={w} h={32} r={5} f={f} /><Words x={12} y={21} t={t} a="start" /></Put>)}
    <Stroke d="M156 14V164" f="red-deep" sw={3} dash="6 5" /><Sheet d="M156 3H190L183 12 190 21H156z" f="red-deep" e="red-deep" lift={0} /><Words x={164} y={172} t="Use the earliest" a="start" f="red-deep" /></>],
  "m4-e3": ["Three documents: a master formulation record, a compounding record and a labeled bag.", <>
    <Page x={24} y={28} w={78} h={104} title="MFR" rows={4} /><Way from={[108, 80]} to={[128, 80]} f="ink-2" /><Page x={132} y={28} w={78} h={104} title="CR" rows={4} ticks={[1, 1, 1, 1]} /><Way from={[216, 80]} to={[236, 80]} f="ink-2" /><Bag x={274} y={80} s={1.2} />
    <Words x={63} y={160} t="The recipe" /><Words x={171} y={160} t="The proof" /><Words x={274} y={160} t="The label" /></>],
  "m4-x0": ["The strip for the category limit is long. The drug's stability strip has crumbled away much earlier.", <>
    <Card x={24} y={40} w={262} h={36} r={5} f="blue-floor" /><Words x={36} y={63} t="Category maximum" a="start" /><Sheet d="M24 96H150L158 104 148 110 160 118 146 124 154 132H24z" f="green" /><Words x={36} y={119} t="Drug stability" a="start" />
    <Dots at={[[172, 106], [186, 122, 4], [200, 110], [218, 126]]} f="green-deep" /><Way from={[276, 24]} to={[276, 38]} f="red-deep" /><Sign x={276} y={118} s={1.3} kind="no" /></>],
  "m4-x1": ["A lone hood with no cleanroom around it, and a long calendar crossed out.", <>
    <Ground /><Hood x={26} y={48} w={122} h={98}><Vial x={74} y={56} s={0.8} /></Hood><Words x={88} y={34} t="SCA, no suite" /><Calendar x={184} y={42} cols={6} rows={4} on={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]} /><Sign x={284} y={128} s={1.5} kind="no" /></>],
  "m4-x2": ["A bag spends time on a warm bench under a running clock, then moves to a refrigerator.", <>
    <Ground /><Bag x={58} y={104} s={1.05} /><Clock x={104} y={40} s={1.1} hour={110} min={40} /><Way from={[100, 104]} to={[176, 104]} f="ink-2" /><Words x={138} y={92} t="later" />
    <Card x={196} y={18} w={88} h={134} r={8} f="blue-rim" e="blue-deep" /><Stroke d="M196 60H284" f="blue-deep" /><Stroke d="M206 32V48M206 72V96" f="blue-deep" sw={4} /><Put x={246} y={106}><Stroke d="M0-20V20M-17-10L17 10M17-10L-17 10" f="blue-deep" sw={3} /></Put><Sign x={296} y={24} kind="no" /></>],
  "m4-x3": ["A checklist of conditions for immediate use with one box left empty.", <>
    <Page x={44} y={22} w={128} h={136} rows={5} clip ticks={[1, 1, 1, null, 1]} /><Syringe x={236} y={64} s={0.72} fill={0.5} /><Clock x={210} y={122} /><Sign x={268} y={122} s={1.3} kind="stop" /></>],
  "m4-x4": ["An empty compounding record at night, with question marks where the facts should be.", <>
    <Card x={14} y={14} w={292} h={152} r={12} f="blue-deep" lift={0} /><Page x={52} y={34} w={94} h={114} rows={4} title="CR" ticks={[null, null, null, null]} /><Sheet d="M262 42A26 26 0 1 0 274 84 22 22 0 0 1 262 42z" f="hd" e="hd-deep" /><Sign x={190} y={64} s={1.1} kind="ask" /><Sign x={188} y={118} s={1.4} kind="ask" /><Clock x={250} y={126} hour={-40} min={0} /></>],

  // Module 5
  "m5-e0": ["A clear bag looks clean, but a magnifying glass shows germs in it.", <><Ground /><Bag x={96} y={92} s={1.6} /><Lens x={214} y={74} r={44}><Germ x={-14} y={-8} /><Germ x={14} y={14} s={0.9} /><Germ x={14} y={-20} s={0.6} /></Lens></>],
  "m5-e1": ["Two containers after incubation: a clear one passes and a cloudy one fails.", <>
    <Ground /><Vial x={90} y={88} s={1.7} level={0.8} /><Sign x={138} y={48} s={1.1} kind="ok" /><Words x={90} y={170} t="Clear" /><Vial x={220} y={88} s={1.7} tone="cloudy" level={0.8} /><Dots at={[[206, 100], [230, 112, 4], [218, 124], [234, 94], [204, 118, 4]]} f="sand-edge" /><Sign x={268} y={48} s={1.1} kind="no" /><Words x={220} y={170} t="Cloudy" /></>],
  "m5-e2": ["A worker compounds at the hood while an air plate samples beside them.", <>
    <Ground /><Hood x={20} y={30} w={150} h={116}><Way from={[34, 44]} to={[70, 44]} /><Vial x={88} y={74} s={0.8} /><Plate x={124} y={92} s={0.38} /></Hood><Person x={212} y={24} s={0.92} cap mask gown gloves="blue" shoes /><Card x={256} y={84} w={44} h={62} r={6} f="green" e="green-deep" /><Plate x={278} y={78} s={0.55} dots={[[8, -4], [-10, 8]]} /></>],
  "m5-e3": ["A rising line of results crosses the action level, and a magnifying glass looks for the cause.", <>
    <Card x={22} y={20} w={176} h={138} r={8} /><Stroke d="M40 36V140H184" /><Stroke d="M40 70H184" f="red-deep" dash="7 6" /><Stroke d="M52 126L84 118 112 104 140 88 168 50" f="blue-deep" sw={4} /><Dots at={[[52, 126], [84, 118], [112, 104], [140, 88]]} f="blue-deep" r={5} /><Dots at={[[168, 50]]} r={7} /><Words x={50} y={62} t="Action level" a="start" f="red-deep" /><Lens x={246} y={78} r={34}><Words x={0} y={10} t="?" size={34} w={700} f="blue-deep" /></Lens></>],
  "m5-x0": ["Alcohol is sprayed onto a glove just before it touches the test plate.", <><Bottle x={52} y={100} s={1.2} spray t="IPA" /><Stroke d="M76 56L112 44M78 62H116M76 68L112 82" f="blue-bits" sw={3} dash="2 7" /><Hand x={156} y={92} s={1.2} mirror /><Way from={[196, 92]} to={[218, 92]} f="ink-2" /><Plate x={264} y={98} /><Sign x={216} y={38} s={1.3} kind="no" /></>],
  "m5-x1": ["One vial for the test, but many vials, syringes and bags in the real work.", <>
    <Vial x={56} y={86} s={1.1} /><Words x={56} y={152} t="Tested" /><Words x={132} y={94} t="≠" size={38} f="red-deep" /><Vial x={190} y={56} s={0.8} /><Vial x={226} y={56} s={0.8} tone="hd" /><Bag x={276} y={76} s={0.9} /><Syringe x={216} y={112} s={0.7} /><Words x={232} y={152} t="Real work" /></>],
  "m5-x2": ["A wipe has just cleaned the bench, and the plate that follows shows nothing.", <><Ground y={118} /><Stroke d="M30 134H156" f="piece" sw={18} /><Wipe x={150} y={126} s={1.3} turn={-8} /><Bottle x={52} y={66} s={0.95} spray /><Way from={[188, 100]} to={[212, 86]} f="ink-2" /><Plate x={254} y={76} s={1.1} t="0 ?" /><Sign x={124} y={44} s={1.3} kind="no" /></>],
  "m5-x3": ["Failed tests circle around to the next test with no investigation in the middle.", <><Stroke d="M104 62Q160 2 212 52M216 120Q160 178 108 128" f="ink-2" sw={4} /><path d="M0 0L-13-7V7z" fill="var(--a-ink-2)" transform="translate(218 58) rotate(45)" /><path d="M0 0L-13-7V7z" fill="var(--a-ink-2)" transform="translate(102 122) rotate(225)" /><Plate x={92} y={90} s={0.6} dots={[[-8, 0], [10, 10], [4, -14]]} /><Plate x={228} y={90} s={0.6} dots={[[-12, 6], [10, -8], [6, 14]]} /><Sign x={160} y={90} s={1.7} kind="ask" /></>],
  "m5-x4": ["A left plate and a right plate are added together and compared with one level.", <><Plate x={56} y={74} dots={[[-10, -8], [12, 10]]} /><Words x={56} y={136} t="Left" /><Words x={108} y={84} t="+" size={30} /><Plate x={160} y={74} dots={[[8, -12], [-12, 8]]} /><Words x={160} y={136} t="Right" /><Words x={212} y={84} t="=" size={30} /><Card x={234} y={38} w={68} h={72} r={8} f="red" e="red-deep" /><Dots at={[[254, 60], [282, 60], [254, 88], [282, 88]]} r={6} /><Words x={268} y={136} t="Total" /></>],

  // Module 6
  "m6-e0": ["A hazardous drug vial inside a sealed device, inside a vented hood, inside a negative-pressure room.", <>
    <Card x={20} y={12} w={280} h={156} r={12} f="hd" e="hd-deep" /><Words x={62} y={36} t="C-SEC" /><Card x={92} y={26} w={176} h={128} r={12} f="blue-floor" e="blue-deep" /><Words x={130} y={48} t="C-PEC" /><Card x={148} y={56} w={96} h={86} r={20} f="green" e="green-deep" /><Vial x={176} y={102} s={0.95} tone="hd" /><Words x={218} y={104} t="CSTD" /><Person x={56} y={52} s={0.68} cap mask gown="hd" gloves="hd" shoes /></>],
  "m6-e1": ["A vial, a closed device and a syringe joined with no gap. Vapor stays in and germs stay out.", <>
    <Vial x={71} y={84} s={1.3} turn={90} tone="hd" cap={false} /><Seal x={132} y={84} s={1.2} /><g transform="translate(234 84) scale(-0.95 0.95)"><Syringe x={0} y={0} fill={0.4} tone="hd" needle={false} /></g><Stroke d="M160 84H192" sw={8} f="line-2" />
    <Germ x={118} y={26} s={0.8} /><Germ x={148} y={32} s={0.7} /><Stroke d="M100 50H166" f="green-deep" sw={4} /><Words x={134} y={142} t="Sealed" f="green-deep" /></>],
  "m6-e2": ["Four numbered wipes in order: deactivate, decontaminate, clean, disinfect.", <>
    {[["1", "hd", "Inactivate"], ["2", "sand-floor", "Lift off"], ["3", "blue-floor", "Clean"], ["4", "green", "Disinfect"]].map(([n, f, t], i) => <Put key={n} x={42 + i * 79} y={0}><Wipe x={0} y={86 + (i % 2) * 8} s={1.25} turn={i % 2 ? 6 : -6} f={f} /><Disc y={44} r={15} f="blue-deep" e="piece" /><Words x={0} y={49.5} t={n} size={16} f="piece" /><Words x={0} y={140} t={t} /></Put>)}
    <Stroke d="M60 44H102M139 44H181M218 44H260" f="blue-bits" dash="2 7" sw={4} /></>],
  "m6-e3": ["A spill on the floor behind a warning sign, and a worker putting on protection before going near.", <>
    <Ground y={122} /><Residue x={212} y={148} s={1.5} /><Vial x={222} y={128} s={0.7} turn={78} tone="hd" cap={false} level={0.2} /><Person x={62} y={14} s={0.96} cap mask gown="hd" gloves="hd" shoes shield /><Sign x={138} y={104} s={2} kind="stop" /><Stroke d="M138 134V160" sw={5} /></>],
  "m6-x0": ["A vial and closed device used on the open bench, outside the empty hood.", <><Ground /><Hood x={18} y={30} w={132} h={118} kind="v" tone="hd" /><Words x={84} y={92} t="Empty" /><Vial x={206} y={104} s={1.1} tone="hd" cap={false} /><Seal x={206} y={56} s={0.9} turn={90} /><Stroke d="M206 36V18" sw={6} f="line-2" /><Wavy x={232} y={72} turn={-24} f="hd-deep" /><Sign x={286} y={112} s={1.4} kind="no" /></>],
  "m6-x1": ["Alcohol wiped over drug residue only spreads it into a wider smear.", <><Ground y={112} /><Bottle x={52} y={76} s={1.15} t="IPA" /><path d="M96 138Q150 122 210 136T300 132V146Q230 152 170 148T96 148z" fill="var(--a-hd)" opacity=".7" /><Residue x={126} y={142} /><Wipe x={224} y={130} s={1.35} turn={-6} f="hd" /><Way from={[144, 108]} to={[196, 108]} f="red-deep" /><Sign x={280} y={50} s={1.4} kind="no" /></>],
  "m6-x2": ["Spray hits the residue directly and throws drug droplets into the air.", <><Ground y={130} /><Bottle x={262} y={76} s={1.2} spray /><Stroke d="M236 34L176 104M232 40L186 116M238 46L200 120" f="blue-bits" sw={3} dash="2 8" /><Residue x={150} y={142} s={1.2} /><Dots at={[[116, 104, 4], [96, 76, 5], [132, 80], [78, 110, 4], [150, 98], [110, 48], [70, 54, 4], [138, 52]]} f="hd-deep" /><Sign x={34} y={36} s={1.3} kind="no" /></>],
  "m6-x3": ["Arrows run from the center of a spill outward across clean floor. The right way runs from the edge inward.", <>
    {[[84, "no"], [236, "ok"]].map(([x, k]) => <Put key={k} x={x} y={84}><Disc r={58} f="sand-rim" lift={1} /><Disc r={24} f="hd" e="hd-deep" lift={0} />{[0, 90, 180, 270].map((q) => <g key={q} transform={`rotate(${q})`}>{k === "no" ? <Way from={[16, 0]} to={[52, 0]} f="red-deep" /> : <Way from={[54, 0]} to={[20, 0]} f="green-deep" />}</g>)}<Sign x={50} y={-46} kind={k} /></Put>)}<Words x={84} y={168} t="Spreads it" /><Words x={236} y={168} t="Edge to center" /></>],
  "m6-x4": ["Hazardous waste goes in the marked hazardous waste bin, not in the regular trash.", <><Ground /><Bin x={92} y={110} s={1.25} t="Trash" /><Sign x={142} y={54} s={1.2} kind="no" /><Hand x={92} y={36} s={0.6} turn={180} tone="hd" /><Bin x={226} y={110} s={1.25} t="HD" f="hd" /><Sign x={276} y={54} s={1.2} kind="ok" /><Vial x={226} y={42} s={0.6} turn={20} tone="hd" /></>],
};

export default function Picture({ id, decorative }) {
  const [label, art] = PICS[id] || REF_PICS[id];
  return (
    <svg className="pc-pic" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid meet" {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": label })}>
      {art}
    </svg>
  );
}

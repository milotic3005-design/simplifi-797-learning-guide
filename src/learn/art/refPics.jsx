/* eslint-disable react-refresh/only-export-components -- this file is a list of drawings, not a page part */
// Cut-paper pictures for the reference pages. Same rules as Picture.jsx: 320 by 180, [description, drawing].
import { Bag, Bin, Bottle, Calendar, Card, Clock, Disc, Dots, Drop, Germ, Ground, Hand, Hood, Lens, Page, Person, Plate, Put, Sheet, Sign, Syringe, Vial, Wavy, Way, Wipe, Words } from "./things";

const Line = ({ d, f = "ink-2", sw = 3, dash }) => <path d={d} fill="none" stroke={`var(--a-${f})`} strokeWidth={sw} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round" />;
const Suite = ({ children }) => <><Card x={16} y={16} w={288} h={148} r={12} f="sand-floor" e="sand-edge" /><Card x={104} y={28} w={188} h={124} r={10} f="blue-floor" e="blue-deep" />{children}</>;
const Cold = ({ x, y, f = "blue-floor", t, s }) => <Put x={x} y={y} s={s}><Card x={-26} y={-44} w={52} h={88} r={6} f={f} e="blue-deep" /><Line d="M-26-14H26M17-34V-24M17-4V12" f="blue-deep" />{t && <Words x={-4} y={26} t={t} />}</Put>;

export default {
  // ISO classes
  "r-iso5": ["Inside a hood, clean air washes over a vial. Almost no particles.", <>
    <Ground /><Hood x={46} y={22} w={228} h={126}><Way from={[40, 40]} to={[96, 40]} /><Way from={[40, 68]} to={[96, 68]} /><Way from={[40, 96]} to={[96, 96]} /><Vial x={122} y={80} s={0.95} /><Syringe x={176} y={76} s={0.44} turn={180} fill={0.2} /></Hood><Dots at={[[250, 48, 2.6]]} /></>],
  "r-iso7": ["A buffer room with a hood in it, a garbed worker and a few particles in the air.", <>
    <Card x={16} y={14} w={288} h={152} r={12} f="blue-floor" e="blue-deep" sw={2} /><Hood x={148} y={46} w={136} h={92}><Way from={[34, 38]} to={[70, 38]} /><Vial x={92} y={52} s={0.7} /></Hood><Person x={84} y={36} s={0.78} cap mask gown gloves="blue" shoes /><Dots at={[[36, 40], [134, 34], [128, 90, 2.6], [40, 112, 2.6]]} /></>],
  "r-iso8": ["An anteroom with a sink line on the floor, a person putting on garb and more particles in the air.", <>
    <Card x={16} y={14} w={288} h={152} r={12} f="sand-floor" e="sand-edge" sw={2} /><Line d="M160 20V160" f="red-deep" dash="7 7" /><Person x={78} y={34} s={0.8} /><Way from={[116, 92]} to={[146, 92]} /><Person x={222} y={34} s={0.8} cap mask shoes /><Dots at={[[34, 36], [48, 70, 4], [120, 40], [34, 118], [118, 130, 4], [136, 64], [180, 44], [270, 60], [264, 116], [188, 128, 2.6]]} /></>],
  "r-sca": ["A single hood in an ordinary room, with a short clock.", <>
    <Card x={20} y={16} w={280} h={148} r={12} f="sand-floor" e="sand-edge" /><Hood x={42} y={50} w={136} h={92}><Way from={[34, 38]} to={[70, 38]} /><Vial x={96} y={52} s={0.7} /></Hood><Clock x={238} y={88} s={1.7} hour={150} /><Dots at={[[40, 34], [110, 36, 4], [196, 40], [282, 40], [200, 140], [286, 136, 4], [190, 88]]} /></>],
  "r-suite": ["A hood inside a buffer room inside a cleanroom suite, with an anteroom beside it.", <>
    <Suite><Hood x={150} y={50} w={126} h={84}><Way from={[34, 34]} to={[66, 34]} /><Vial x={88} y={46} s={0.66} /></Hood><Person x={60} y={46} s={0.68} cap mask gown shoes /><Way from={[126, 90]} to={[92, 90]} /></Suite></>],

  // BUD categories
  "r-bud0": ["A syringe, a vial and a clock on an ordinary counter: the clock is already running.", <>
    <Ground y={132} /><Vial x={44} y={106} s={1.05} /><Syringe x={122} y={104} s={0.74} turn={180} fill={0.4} /><Clock x={250} y={80} s={2} hour={120} /></>],
  "r-bud1": ["One hood in an ordinary room, a bag, and a clock instead of a calendar.", <>
    <Ground /><Hood x={22} y={34} w={136} h={114}><Way from={[34, 48]} to={[70, 48]} /><Vial x={96} y={64} s={0.8} /></Hood><Bag x={196} y={102} s={0.92} /><Clock x={262} y={70} s={1.5} hour={180} /></>],
  "r-bud2": ["A hood inside a cleanroom suite, and a short calendar.", <>
    <Card x={16} y={22} w={186} h={136} r={12} f="blue-floor" e="blue-deep" sw={2} /><Hood x={38} y={46} w={142} h={92}><Way from={[34, 38]} to={[72, 38]} /><Vial x={100} y={52} s={0.7} /></Hood><Calendar x={220} y={56} cols={5} rows={3} on={[0, 1, 2, 3]} /></>],
  "r-bud2t": ["A clear test container passes, and the calendar gets longer.", <>
    <Ground /><Vial x={62} y={98} s={1.35} /><Sign x={96} y={52} s={1.2} kind="ok" /><Way from={[112, 98]} to={[152, 98]} /><Calendar x={172} y={42} cols={8} rows={4} on={Array.from({ length: 24 }, (_, i) => i)} tone="green-deep" /></>],
  "r-bud3": ["A longer calendar beside a page where every requirement is ticked.", <>
    <Page x={26} y={22} w={104} h={136} rows={6} clip ticks={[1, 1, 1, 1, 1, 1]} /><Calendar x={152} y={26} cols={9} rows={6} on={Array.from({ length: 48 }, (_, i) => i)} tone="green-deep" /></>],

  // Modules
  "r-mod1": ["Three documents: a master formulation record, a compounding record and a labeled bag.", <>
    <Page x={28} y={28} w={82} h={118} rows={5} title="MFR" /><Way from={[116, 88]} to={[134, 88]} /><Page x={140} y={28} w={82} h={118} rows={5} title="CR" ticks={[1, 1, 1, 1, 1]} /><Way from={[228, 88]} to={[246, 88]} /><Bag x={278} y={88} s={1.05} /></>],
  "r-mod2": ["A hood standing in a buffer room, with air pushing out to the anteroom.", <>
    <Suite><Hood x={142} y={48} w={138} h={88} kind="v"><Way from={[40, 32]} to={[40, 68]} /><Way from={[96, 32]} to={[96, 68]} /><Vial x={68} y={52} s={0.6} /></Hood><Way from={[128, 70]} to={[84, 70]} /><Way from={[128, 112]} to={[84, 112]} /><Words x={56} y={96} t="ISO 8" /></Suite></>],
  "r-mod3": ["Two gloved hands above two growth plates.", <>
    <Ground y={134} /><Plate x={84} y={132} s={0.8} /><Plate x={236} y={132} s={0.8} /><Hand x={84} y={62} s={1.05} turn={180} /><Hand x={236} y={62} s={1.05} turn={180} mirror /></>],
  "r-mod4": ["An air sampler stands in the cleanroom and a magnifying glass counts colonies.", <>
    <Ground /><Card x={54} y={78} w={44} h={72} r={6} f="sand-bits" e="sand-edge" /><Plate x={76} y={68} s={0.8} /><Way from={[76, 10]} to={[76, 36]} /><Way from={[42, 18]} to={[56, 40]} /><Way from={[110, 18]} to={[96, 40]} /><Lens x={206} y={74} r={44}><circle r="38" fill="var(--a-agar)" /><Dots at={[[-14, -12], [12, 6], [-6, 18], [20, -16]]} r={5} /></Lens></>],
  "r-mod5": ["A bottle, a folded wipe moving over a hood surface, and the clean track it leaves.", <>
    <Ground y={118} f="blue-floor" /><path d="M96 138Q160 128 236 136V156Q160 148 96 158z" fill="var(--a-piece)" opacity=".8" /><Bottle x={52} y={88} s={1.2} /><Wipe x={232} y={142} s={1.5} turn={-4} /><Hand x={236} y={92} s={1} turn={180} /><Way from={[118, 104]} to={[182, 104]} /></>],
  "r-mod6": ["Gloved hands join a syringe and a vial in clean air, with nothing between the filter and the vial.", <>
    <Hood x={18} y={16} w={284} h={150}><Way from={[38, 38]} to={[98, 38]} /><Way from={[38, 70]} to={[98, 70]} /><Way from={[38, 102]} to={[98, 102]} /><Vial x={134} y={70} s={1.05} turn={90} /><Syringe x={210} y={70} s={0.74} turn={180} /><Hand x={244} y={112} s={0.72} /></Hood></>],
  "r-mod7": ["Germs above a filter, clean liquid below, and an autoclave with steam.", <>
    <Ground /><Card x={34} y={30} w={96} h={50} r={6} f="cloud" e="sand-edge" /><Germ x={58} y={54} s={0.8} /><Germ x={86} y={48} s={0.7} /><Germ x={110} y={60} s={0.7} /><Card x={26} y={78} w={112} h={12} r={3} f="piece" e="ink-2" /><Line d="M32 84H132" dash="2 6" /><Card x={34} y={92} w={96} h={56} r={6} f="blue-floor" e="blue-deep" /><Drop x={62} y={114} /><Drop x={98} y={122} />
    <Card x={182} y={48} w={108} h={100} r={14} f="sand-bits" e="sand-edge" /><Disc x={236} y={98} r={34} f="piece" e="ink-2" sw={3} /><Vial x={236} y={98} s={0.7} /><Wavy x={208} y={36} turn={-90} s={0.7} /><Wavy x={236} y={36} turn={-90} s={0.7} /><Wavy x={264} y={36} turn={-90} s={0.7} /></>],
  "r-mod8": ["A worker in hazardous drug garb, a vented cabinet and a marked waste bin.", <>
    <Ground /><Person x={52} y={16} s={0.96} cap mask gown="hd" gloves="hd" shoes shield /><Hood x={104} y={38} w={130} h={110} kind="v" tone="hd" grille><Way from={[36, 32]} to={[36, 84]} f="hd-deep" /><Vial x={76} y={66} s={0.85} tone="hd" /></Hood><Way from={[168, 34]} to={[168, 8]} f="hd-deep" /><Bin x={274} y={114} s={0.98} f="hd" t="HD" /></>],

  // Lessons that had no fitting picture
  "r-history": ["A small vial, and a chapter book that grew out of it.", <>
    <Ground /><Vial x={70} y={102} s={1.2} tone="cloudy" /><Germ x={102} y={56} s={0.9} /><Way from={[118, 98]} to={[164, 98]} /><Sheet d="M186 44Q214 34 240 48Q266 34 294 44V138Q266 128 240 142Q214 128 186 138z" e="ink-2" /><Line d="M240 48V142" /><Words x={213} y={94} t="797" size={18} f="blue-deep" /><Words x={267} y={94} t="800" size={18} f="hd-deep" /></>],
  "r-release": ["A bag and its label under a magnifying glass, beside a checklist with every line ticked.", <>
    <Ground /><Bag x={78} y={92} s={1.35} /><Lens x={110} y={82} r={28}><Line d="M-15-7H15M-15 2H11M-15 11H13" f="line-2" sw={4} /></Lens><Page x={206} y={24} w={88} h={122} rows={5} clip ticks={[1, 1, 1, 1, 1]} /></>],
  "r-sop": ["A procedure page and a calendar that brings it back for review.", <>
    <Page x={40} y={24} w={98} h={132} rows={5} title="SOP" /><path d="M150 60Q190 24 216 52" fill="none" stroke="var(--a-blue-deep)" strokeWidth="3" /><path d="M150 124Q184 160 214 136" fill="none" stroke="var(--a-blue-deep)" strokeWidth="3" /><path d="M224 60L211 55 219 45z" fill="var(--a-blue-deep)" /><path d="M142 116L155 118 147 129z" fill="var(--a-blue-deep)" /><Calendar x={208} y={64} cols={5} rows={3} on={[14]} /></>],
  "r-transport": ["A labeled bag goes from a refrigerator into a closed box and on to a patient's bedside.", <>
    <Ground /><Cold x={56} y={100} /><Way from={[92, 100]} to={[116, 100]} /><Sheet d="M124 84H190V146H124z" f="blue-bits" e="blue-deep" /><Card x={119} y={74} w={76} h={14} r={4} f="blue-floor" e="blue-deep" /><Way from={[202, 100]} to={[226, 100]} /><Line d="M252 30V146M252 34H272" sw={4} /><Bag x={278} y={74} s={0.84} /></>],
  "r-supply": ["A vial under a magnifying glass, with a crack to find, and an intact one beside it.", <>
    <Ground /><Lens x={112} y={78} r={52}><Vial x={0} y={2} s={1.25} /><Line d="M8-8L14 2 6 10 14 20" f="red-deep" /></Lens><Vial x={246} y={98} s={1.35} /><Sign x={284} y={48} s={1.2} kind="ok" /></>],
  "r-carton": ["Shipping cartons stay outside. Vials are wiped on the way into the clean area.", <>
    <Ground /><Card x={26} y={86} w={66} h={62} r={3} f="sand-bits" e="sand-edge" /><Line d="M26 106H92M59 86V106" f="sand-edge" /><Line d="M116 20V160" f="red-deep" dash="7 7" sw={3.5} /><Way from={[100, 62]} to={[146, 62]} /><Vial x={178} y={98} s={1.05} /><Wipe x={196} y={66} s={1.1} turn={-18} /><Vial x={262} y={98} s={1.05} /></>],
  "r-quality": ["Four cards in a circle with a magnifying glass in the middle: plan, do, check, act.", <>
    {[["Plan", 160, 8], ["Do", 234, 72], ["Check", 160, 136], ["Act", 86, 72]].map(([t, x, y]) => <Put key={t} x={x} y={y}><Card x={-32} y={0} w={64} h={34} r={8} f="blue-floor" e="blue-deep" /><Words x={0} y={22} t={t} size={15} /></Put>)}
    <Way from={[200, 34]} to={[224, 62]} /><Way from={[224, 116]} to={[200, 144]} /><Way from={[120, 144]} to={[96, 116]} /><Way from={[96, 62]} to={[120, 34]} /></>],
  "r-heat": ["An autoclave with steam for sterilizing, and an oven for removing endotoxin from glass.", <>
    <Ground /><Card x={34} y={46} w={106} h={102} r={14} f="blue-floor" e="blue-deep" /><Disc x={87} y={97} r={33} f="piece" e="ink-2" sw={3} /><Vial x={87} y={97} s={0.7} /><Wavy x={70} y={34} turn={-90} s={0.7} /><Wavy x={98} y={34} turn={-90} s={0.7} />
    <Card x={180} y={46} w={106} h={102} r={6} f="red" e="red-deep" /><Card x={194} y={64} w={78} h={60} r={4} f="piece" e="ink-2" /><Vial x={218} y={94} s={0.66} level={0} cap={false} /><Vial x={250} y={94} s={0.66} level={0} cap={false} /><Line d="M198 136H268" f="red-deep" sw={5} /></>],
  "r-filter": ["A filter stops the germs, but small endotoxin pieces pass through.", <>
    <Card x={92} y={14} w={136} h={66} r={8} f="cloud" e="sand-edge" /><Germ x={122} y={50} /><Germ x={160} y={42} /><Germ x={198} y={54} /><Card x={80} y={80} w={160} h={14} r={3} e="ink-2" /><Line d="M88 87H232" dash="2 6" /><Card x={92} y={96} w={136} h={70} r={8} f="blue-floor" e="blue-deep" /><Dots at={[[116, 28], [146, 66], [182, 24], [128, 118], [160, 140], [196, 116], [180, 152]]} f="hd-deep" r={3.6} /><Sign x={266} y={50} s={1.2} kind="ok" /><Sign x={266} y={132} s={1.5} kind="stop" /></>],
  "r-endotoxin": ["Dead germs leave fragments behind, and a tube shows a clot.", <>
    <Ground /><Germ x={62} y={74} s={1.7} /><Dots at={[[100, 46, 4], [112, 74, 5], [98, 104, 4], [126, 56, 3.4], [130, 96, 4], [148, 78, 3.4]]} f="hd-deep" /><Way from={[160, 78]} to={[196, 78]} /><Sheet d="M218 30H262V126Q262 148 240 148T218 126z" e="ink-2" /><path d="M222 78H258V126Q258 144 240 144T222 126z" fill="var(--a-hd)" /><path d="M228 98q12-10 24 2t-6 24-18-6z" fill="var(--a-cloud)" stroke="var(--a-hd-deep)" /></>],
  "r-receive": ["A gloved hand checks a sealed hazardous drug box for damage.", <>
    <Ground /><Card x={120} y={56} w={126} h={92} r={4} f="hd" e="hd-deep" /><Line d="M120 82H246M183 56V82" f="hd-deep" /><Words x={183} y={122} t="HD" size={26} f="hd-deep" /><Hand x={76} y={100} s={1.1} turn={70} tone="hd" /><Sign x={276} y={48} s={1.3} kind="ask" /></>],

  // Other pages
  "r-study": ["Three paper hills, each higher than the last, with a path and a flag at the top.", <>
    <Sheet d="M-4 150Q50 104 116 146V190H-4z" f="blue-floor" e="blue-deep" /><Sheet d="M80 156Q148 66 214 142V190H80z" f="green" e="green-deep" /><Sheet d="M170 168Q248 20 326 116V190H170z" f="sand-bits" e="sand-edge" /><Line d="M40 158Q84 116 118 148T182 110T252 72" f="ink-2" dash="2 9" sw={4} /><Line d="M252 72V30" sw={4} /><Sheet d="M253 30L286 41 253 52z" f="red" e="red-deep" /></>],
  "r-exam": ["An answer page with ticks and one question left, beside a clock.", <>
    <Ground /><Page x={64} y={20} w={112} h={130} rows={5} clip ticks={[1, 1, 1, 1, null]} /><Clock x={240} y={74} s={1.6} hour={60} /><Sign x={168} y={136} s={1.5} kind="ask" /></>],
  "r-tjc": ["An inspector's clipboard and a magnifying glass over a cleanroom.", <>
    <Card x={16} y={24} w={176} h={132} r={12} f="blue-floor" e="blue-deep" /><Hood x={36} y={48} w={134} h={88}><Way from={[34, 38]} to={[70, 38]} /><Vial x={96} y={50} s={0.66} /></Hood><Page x={206} y={20} w={92} h={130} rows={5} clip ticks={[1, 1, 1, 0, null]} /></>],
};

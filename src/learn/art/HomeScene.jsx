// The home page's layered drawing. Decoration only: hidden from screen readers.
import { useParallax } from "./motion";
import { Bag, Dots, Germ, Hand, Plate, Sheet, Syringe, Vial, Way } from "./things";

const Layer = ({ name, box = "0 0 560 420", children, ...rest }) => <svg className={`hs-l hs-${name}`} viewBox={box} focusable="false" {...rest}>{children}</svg>;

export default function HomeScene() {
  const ref = useParallax();
  return (
    <div ref={ref} className="hs" aria-hidden="true">
      <Layer name="far" box="0 0 1000 700" preserveAspectRatio="xMidYMid slice">
        <g opacity=".5"><Dots f="blue-bits" at={[[520, 90, 12], [470, 250, 7], [600, 420, 16], [880, 560, 20], [420, 520, 9], [960, 80, 14], [330, 60, 6], [700, 620, 8], [60, 560, 10]]} /></g>
      </Layer>
      <Layer name="hood">
        <Sheet d="M34 10H526Q546 10 546 30V390Q546 410 526 410H34Q14 410 14 390V30Q14 10 34 10z" f="blue-rim" e="blue-deep" lift={9} sw={1.6} />
        <Sheet d="M46 36H514Q522 36 522 44V350H38V44Q38 36 46 36z" f="blue-floor" lift={0} />
        <Sheet d="M58 48H502V340H58z" f="blue-rim" lift={0} />
        <Sheet d="M440 48H510V340H440z" f="blue-bits" e="blue-deep" lift={4} />
        <path d={Array.from({ length: 17 }, (_, i) => `M450 ${64 + i * 16}H500`).join("")} stroke="var(--a-piece)" strokeWidth="4" />
        <Sheet d="M22 338H538V368H22z" f="sand-floor" e="sand-edge" lift={6} />
      </Layer>
      <Layer name="air">{[92, 142, 192, 242, 292].map((y, i) => <Way key={y} from={[424 - (i % 2) * 14, y]} to={[92 + (i % 3) * 34, y]} f="blue-bits" sw={5} />)}</Layer>
      <Layer name="kit">
        <Bag x={150} y={262} s={1.75} />
        <Vial x={268} y={282} s={1.7} /><Vial x={350} y={290} s={1.45} tone="hd" />
        <Syringe x={258} y={176} s={1.5} turn={14} fill={0.6} />
      </Layer>
      <Layer name="front" box="0 0 270 250">
        <Plate x={84} y={172} s={1.7} dots={[[-10, -8], [12, 6], [4, 18], [-14, 14]]} />
        <Hand x={188} y={96} s={1.8} turn={14} /><Germ x={40} y={62} s={1.5} />
      </Layer>
    </div>
  );
}

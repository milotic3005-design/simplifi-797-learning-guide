import { Verify } from "./Rich";

export function DisclaimerStrip() {
  return (
    <p className="lv-strip">
      <strong>Study aid only.</strong> Official USP chapters, state board rules and your facility's SOPs take precedence.
    </p>
  );
}

export function DisclaimerFooter() {
  return (
    <div className="lv-disclaimer">
      <h2>Disclaimer</h2>
      <p>
        First Air is an educational study aid. It is not legal, regulatory or clinical advice, and it is not affiliated with or endorsed by USP.
        Rules are paraphrased for teaching. <strong>The official USP chapters, state board of pharmacy rules and your facility's SOPs always take precedence.</strong>
      </p>
      <p>Where you see <Verify />, look up the current official text before you act on it. Finishing a lesson or quiz here does not replace hands-on competency assessment.</p>
    </div>
  );
}

// Shown above the older reference pages, which do contain specific numbers.
export function ReferenceNotice() {
  return (
    <aside className="lv-notice" role="note">
      <strong>Check every number on this page before you use it.</strong> The reference section lists specific limits, such as BUDs, CFU levels, pressures and intervals, that have not been checked against the official chapter text for this release. <Verify />
    </aside>
  );
}

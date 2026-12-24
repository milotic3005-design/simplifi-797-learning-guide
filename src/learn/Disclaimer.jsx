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

// Shown above every reference page. These pages contain specific numbers, so they say how those were checked.
export function ReferenceNotice() {
  return (
    <aside className="lv-notice" role="note">
      <strong>Look up a number in the official chapter before you use it at work.</strong> We checked these pages in December 2026 against public documents that quote USP, not against the chapters themselves. <Verify />
      <details>
        <summary>What we checked against</summary>
        <ul>
          <li>Washington State Pharmacy Commission self-inspection worksheets for USP &lt;797&gt; and &lt;800&gt;, January 2026</li>
          <li>NABP Universal Inspection Form for sterile compounding, February 2026</li>
          <li>USP &lt;797&gt; Frequently Asked Questions, December 2023, and the USP beyond-use date fact sheet</li>
          <li>Joint Commission National Performance Goals, January 2026</li>
        </ul>
        <p>Your state decides which USP edition it enforces. In Washington, look in chapter 246-945 WAC.</p>
      </details>
    </aside>
  );
}

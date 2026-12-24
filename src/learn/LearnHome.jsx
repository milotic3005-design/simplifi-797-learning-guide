import { MODULES } from "./content";
import { learnKey } from "./progress";
import HomeScene from "./art/HomeScene";
import Picture from "./art/Picture";
import { tilt, useRise } from "./art/motion";
import "./art/art.css";

// The picture on each module's card
const COVER = { 1: "m1-e0", 2: "m2-e0", 3: "m3-e0", 4: "m4-e2", 5: "m5-e0", 6: "m6-e0" };

function ModuleCard({ m, saved }) {
  const ref = useRise();
  return (
    <li ref={ref}>
      <a className="pc" href={`#/learn/${m.n}`} {...tilt}>
        <Picture id={COVER[m.n]} decorative />
        <span className="pc-words">
          <span className="lv-list-n">{m.n}</span>
          <span className="lv-list-t"><strong>{m.title}</strong><span>{m.topic}</span></span>
          <span className="lv-list-s">{saved?.done ? `✓ Quiz ${saved.best} of ${m.quiz.length}` : "Open"}</span>
        </span>
      </a>
    </li>
  );
}

export default function LearnHome({ lessonState }) {
  const done = MODULES.filter((m) => lessonState[learnKey(m.n)]?.done).length;
  const next = MODULES.find((m) => !lessonState[learnKey(m.n)]?.done) || MODULES[0];
  return (
    <article className="editorial lv lv-page lv-home">
      <header className="lv-hero">
        <HomeScene />
        <h1>Learn sterile compounding, <i>one bench skill at a time.</i></h1>
        <p>Six lessons on USP &lt;797&gt; and &lt;800&gt; for students, technicians and pharmacists. Each one has diagrams, a numbered procedure, common mistakes and a short quiz.</p>
        <a className="lv-btn" href={`#/learn/${next.n}`}>{done === 0 ? "Start module 1" : done === MODULES.length ? "Review from module 1" : `Continue with module ${next.n}`}</a>
        <p className="lv-progress" role="status">{done} of {MODULES.length} modules finished</p>
      </header>
      <ol className="lv-cards">
        {MODULES.map((m) => <ModuleCard key={m.n} m={m} saved={lessonState[learnKey(m.n)]} />)}
      </ol>
      <section className="lv-how">
        <h2>How to read the rules</h2>
        <div className="lv-cols">
          <div className="lv-rule is-must"><h3>Required by USP</h3><p>A chapter requirement, in plain language. Follow it as your state has adopted it.</p></div>
          <div className="lv-rule is-best"><h3>Best practice</h3><p>A recommendation or a good habit. Your SOP may turn it into a rule at your site.</p></div>
        </div>
      </section>
    </article>
  );
}

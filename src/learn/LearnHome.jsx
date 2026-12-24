import { MODULES } from "./content";
import { learnKey } from "./progress";

export default function LearnHome({ lessonState }) {
  const done = MODULES.filter((m) => lessonState[learnKey(m.n)]?.done).length;
  const next = MODULES.find((m) => !lessonState[learnKey(m.n)]?.done) || MODULES[0];
  return (
    <article className="editorial lv lv-page">
      <header className="lv-hero">
        <h1>Learn sterile compounding, <i>one bench skill at a time.</i></h1>
        <p>Six lessons on USP &lt;797&gt; and &lt;800&gt; for students, technicians and pharmacists. Each one has diagrams, a numbered procedure, common mistakes and a short quiz.</p>
        <a className="lv-btn" href={`#/learn/${next.n}`}>{done === 0 ? "Start module 1" : done === MODULES.length ? "Review from module 1" : `Continue with module ${next.n}`}</a>
        <p className="lv-progress" role="status">{done} of {MODULES.length} modules finished</p>
      </header>
      <ol className="lv-list">
        {MODULES.map((m) => {
          const s = lessonState[learnKey(m.n)];
          return (
            <li key={m.n}>
              <a href={`#/learn/${m.n}`}>
                <span className="lv-list-n">{m.n}</span>
                <span className="lv-list-t"><strong>{m.title}</strong><span>{m.topic}</span></span>
                <span className="lv-list-s">{s?.done ? `✓ Quiz ${s.best} of ${m.quiz.length}` : "Open"}</span>
              </a>
            </li>
          );
        })}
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

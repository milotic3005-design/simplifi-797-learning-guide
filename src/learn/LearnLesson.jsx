import { useEffect, useRef } from "react";
import { MODULES } from "./content";
import { learnKey } from "./progress";
import { VISUALS } from "./visuals";
import Rich from "./Rich";
import Quiz from "./Quiz";
import Picture from "./art/Picture";
import Scene from "./art/Scene";
import "./art/art.css";

const SECTIONS = [["goals", "Objectives"], ["explain", "Explanation"], ["how", "How-to steps"], ["mistakes", "Common mistakes"], ["rules", "Rules"], ["quiz", "Quiz"]];

function Visual({ id }) {
  const V = VISUALS[id];
  return <V />;
}

export default function LearnLesson({ module: m, lessonState, updateLesson }) {
  const saved = lessonState[learnKey(m.n)];
  const prev = MODULES[m.n - 2], next = MODULES[m.n];
  const top = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    top.current?.focus({ preventScroll: true });
  }, [m.n]);

  const jump = (id) => {
    const el = document.getElementById(`lv-${id}`);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el?.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    el?.focus({ preventScroll: true });
  };

  return (
    <article className="editorial lv lv-page">
      <a className="lv-back" href="#/learn">← All modules</a>
      <header className="lv-head">
        <p className="lv-kicker">Module {m.n} of {MODULES.length}, {m.chapters}</p>
        <h1 ref={top} tabIndex={-1}>{m.title}</h1>
        <p>{m.topic}</p>
      </header>

      <div className="lv-body">
        <nav className="lv-nav" aria-label="Sections in this lesson">
          {SECTIONS.map(([id, t]) => <button key={id} type="button" onClick={() => jump(id)}>{t}</button>)}
        </nav>

        <div className="lv-main">
          <section id="lv-goals" tabIndex={-1}>
            <h2>Learning objectives</h2>
            <p>By the end of this lesson you can:</p>
            <ul className="lv-goals">{m.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
          </section>

          <section id="lv-explain" tabIndex={-1}>
            <h2>The plain-language explanation</h2>
            <Scene key={m.n} n={m.n} />
            {m.explain.map((e, i) => (
              <div key={e.h} className="lv-topic">
                <div className="pc pc-idea">
                  <Picture id={`m${m.n}-e${i}`} />
                  <div className="pc-words">
                    <h3>{e.h}</h3>
                    {e.p.map((p) => <p key={p}><Rich>{p}</Rich></p>)}
                  </div>
                </div>
                {e.visuals.map((v) => <Visual key={v} id={v} />)}
              </div>
            ))}
            <dl className="lv-roles">
              {Object.entries(m.roles).map(([r, t]) => <div key={r}><dt>{r}</dt><dd>{t}</dd></div>)}
            </dl>
          </section>

          <section id="lv-how" tabIndex={-1}>
            <h2>How-to steps</h2>
            {m.procedures.map((p) => (
              <div key={p.h} className="lv-topic">
                <h3>{p.h}</h3>
                {p.note && <p className="lv-proc-note">{p.note}</p>}
                <ol className="lv-proc">{p.steps.map((s) => <li key={s}><div><Rich>{s}</Rich></div></li>)}</ol>
              </div>
            ))}
          </section>

          <section id="lv-mistakes" tabIndex={-1}>
            <h2>Common mistakes and why they matter</h2>
            <ul className="lv-mistakes pc-grid">
              {m.mistakes.map((x, i) => (
                <li key={x.m} className="pc">
                  <Picture id={`m${m.n}-x${i}`} />
                  <div className="pc-words">
                  <h3>{x.m}</h3>
                  <p><strong>Why it matters:</strong> {x.why}</p>
                  <p><strong>Instead:</strong> <Rich>{x.fix}</Rich></p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section id="lv-rules" tabIndex={-1}>
            <h2>Required, or best practice?</h2>
            <div className="lv-rule is-must">
              <h3>Required by USP</h3>
              <p className="lv-small">Paraphrased for teaching. The official chapter wording controls.</p>
              <ul>{m.rules.must.map((r) => <li key={r}><Rich>{r}</Rich></li>)}</ul>
            </div>
            <div className="lv-rule is-best">
              <h3>Best practice</h3>
              <p className="lv-small">Recommendations and good habits, unless your state or SOP requires them.</p>
              <ul>{m.rules.best.map((r) => <li key={r}><Rich>{r}</Rich></li>)}</ul>
            </div>
          </section>

          <section id="lv-quiz" tabIndex={-1}>
            <h2>Check yourself</h2>
            <p>{m.quiz.length} questions. Pick an answer to see why it is right or wrong.</p>
            <Quiz key={m.n} questions={m.quiz} best={saved?.best} onFinish={(score) => updateLesson(learnKey(m.n), { done: true, best: Math.max(score, saved?.best ?? 0) })} />
          </section>

          <nav className="lv-pager" aria-label="Modules">
            {prev ? <a href={`#/learn/${prev.n}`}><span>Previous</span>{prev.title}</a> : <span />}
            {next ? <a href={`#/learn/${next.n}`}><span>Next</span>{next.title}</a> : <a href="#/learn"><span>Finished</span>Back to all modules</a>}
          </nav>
        </div>
      </div>
    </article>
  );
}

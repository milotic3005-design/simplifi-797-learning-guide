import { useState } from "react";
import Rich from "./Rich";

export default function Quiz({ questions, best, onFinish }) {
  const [picked, setPicked] = useState({});
  const answered = Object.keys(picked).length;
  const score = questions.filter((q, i) => picked[i] === q.c).length;
  const done = answered === questions.length;

  function pick(i, j) {
    if (picked[i] !== undefined) return;
    const next = { ...picked, [i]: j };
    setPicked(next);
    if (Object.keys(next).length === questions.length) {
      onFinish(questions.filter((q, k) => next[k] === q.c).length);
    }
  }

  return (
    <div className="lv-quiz">
      {questions.map((q, i) => {
        const p = picked[i];
        const locked = p !== undefined;
        return (
          <fieldset key={i}>
            <legend><span>{i + 1}.</span> {q.q}</legend>
            {q.a.map((text, j) => {
              const state = !locked ? "" : j === q.c ? "is-right" : j === p ? "is-wrong" : "is-off";
              return (
                <button key={j} type="button" className={state} aria-disabled={locked} aria-pressed={p === j} onClick={() => pick(i, j)}>
                  <span className="lv-letter" aria-hidden="true">{state === "is-right" ? "✓" : state === "is-wrong" ? "✕" : "ABCD"[j]}</span>
                  <span>{text}{state === "is-right" && <span className="lv-sr"> (correct answer)</span>}{state === "is-wrong" && <span className="lv-sr"> (your answer, incorrect)</span>}</span>
                </button>
              );
            })}
            <div aria-live="polite">
              {locked && (
                <p className="lv-why"><strong>{p === q.c ? "Correct." : `Not quite. The answer is ${"ABCD"[q.c]}.`}</strong> <Rich>{q.r}</Rich></p>
              )}
            </div>
          </fieldset>
        );
      })}
      <div className="lv-score" aria-live="polite">
        <strong>{done ? `You scored ${score} of ${questions.length}` : `${answered} of ${questions.length} answered`}</strong>
        {best !== undefined && <span>Best score: {best} of {questions.length}</span>}
        {answered > 0 && <button type="button" className="lv-btn-2" onClick={() => setPicked({})}>Try again</button>}
      </div>
    </div>
  );
}

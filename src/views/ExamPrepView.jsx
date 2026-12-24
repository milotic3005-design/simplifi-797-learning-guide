import data from "../data/study-path-and-exam-prep.json";
import { RefCard, RefPage } from "./RefKit";

const TONES = ["info", "success", "warning", "danger", "neutral", "info"];

export default function ExamPrepView() {
  const { examPrep, mnemonics, commonSurveyorFindings } = data;
  return (
    <RefPage title={examPrep.title} pic="r-exam" lead="The topics that come up most in competency tests and surveys. Open a topic to see the details.">
      <section className="rf-grid" style={{ alignItems: "start" }}>
        {examPrep.categories.map((c, i) => (
          <details key={c.category} className="pc rf-topic" open={i < 2}>
            <summary>{c.category.replace("High-yield — ", "")}</summary>
            <div data-tone={c.priority === "critical" ? "danger" : "info"}>
              <p><span className="rf-tag">{c.priority === "critical" ? "Learn first" : "Learn next"}</span></p>
              <ol className="rf-list" style={{ marginTop: 10 }}>{c.items.map((t) => <li key={t}>{t}</li>)}</ol>
            </div>
          </details>
        ))}
      </section>
      <section className="rf-sec">
        <h2>Memory aids</h2>
        <div className="rf-grid of-3">
          {mnemonics.map((m, i) => (
            <RefCard key={m.topic} tone={TONES[i % TONES.length]}>
              <p><span className="rf-tag">{m.topic}</span></p>
              <h3>{m.mnemonic}</h3>
              <p className="rf-muted">{m.detail}</p>
            </RefCard>
          ))}
        </div>
      </section>
      <section className="rf-sec">
        <h2>Gaps worth checking before a survey</h2>
        <ol className="rf-numbers">{commonSurveyorFindings.map((f, i) => <li key={f}><b aria-hidden="true">{i + 1}</b><span>{f}</span></li>)}</ol>
      </section>
    </RefPage>
  );
}

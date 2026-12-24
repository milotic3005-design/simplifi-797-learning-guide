import data from "../data/study-path-and-exam-prep.json";
import { RefCard, RefPage } from "./RefKit";

const PICS = ["r-mod2", "r-mod6", "r-mod7"];

export default function StudyPathView() {
  const sp = data.studyPath;
  return (
    <RefPage title={sp.title} pic="r-study" lead={`${sp.description}.`}>
      <section className="rf-grid of-3">
        {sp.phases.map((p, i) => (
          <RefCard key={p.phase} pic={PICS[i]} tone={p.theme}>
            <p><span className="rf-tag">Phase {p.phase} · {p.courseCount} lessons · {p.estimatedHours}</span></p>
            <h2>{p.label}</h2>
            <ul className="rf-list">{p.moduleNames.map((n, j) => <li key={n}>Module {p.modules[j]}: {n}</li>)}</ul>
            <p className="rf-muted">{p.rationale}</p>
          </RefCard>
        ))}
      </section>
      <section className="rf-sec pc rf-topline">
        <div className="rf-words"><h2>Study tip</h2></div>
        <div className="rf-words"><p style={{ fontSize: 19 }}>{sp.studyTip}</p></div>
      </section>
    </RefPage>
  );
}

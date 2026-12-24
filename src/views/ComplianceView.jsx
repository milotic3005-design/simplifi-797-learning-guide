import { useEffect, useState } from "react";
import data from "../data/compliance-matrix.json";
import Picture from "../learn/art/Picture";
import { Facts, RefPage } from "./RefKit";

const KEY = "simplifi797.compliance.v1";
const PICS = { "facility-design": "r-suite", "personnel-competency": "r-mod3", "cleaning-disinfecting": "r-mod5", "hazardous-drug-handling": "r-mod8", "compounding-bud-labeling": "r-mod1" };
const CHOICES = [["pass", "Pass", "success"], ["review", "Review", "warning"], ["gap", "Gap", "danger"]];
const LEVELS = { usp: ["USP requirement", "info"], mixed: ["USP requirement, plus good practice", "neutral"], practice: ["Good practice, policy or other law", "success"] };

function useStatuses() {
  const [state, setState] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  });
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode: keep it in memory */ }
  }, [state]);
  return [state, setState];
}

const count = (list, state) => Object.fromEntries(CHOICES.map(([v]) => [v, list.filter((c) => state[c.id] === v).length]));

function Checkpoint({ cp, status, onStatus }) {
  const [level, tone] = LEVELS[cp.level];
  return (
    <div className="rf-check">
      <div className="rf-row">
        <span className="rf-tag" data-tone={tone}>{level}</span>
        <span className="rf-code">{cp.id} · Joint Commission {cp.tjcFocus}</span>
      </div>
      <h4>{cp.objective}</h4>
      <p>{cp.criterion}</p>
      <details>
        <summary>What to show an inspector</summary>
        <ul className="rf-list">{cp.evidence.map((e) => <li key={e}>{e}</li>)}</ul>
      </details>
      <div className="rf-row" role="group" aria-label={`Your status for ${cp.id}`}>
        {CHOICES.map(([v, label, t]) => (
          <button key={v} type="button" className="rf-btn" data-tone={t} aria-pressed={status === v} onClick={() => onStatus(status === v ? null : v)}>{label}</button>
        ))}
      </div>
    </div>
  );
}

export default function ComplianceView() {
  const [state, setState] = useStatuses();
  const { meta, modules, tjcCrossReference } = data;
  const all = modules.flatMap((m) => m.checkpoints);
  const n = count(all, state);

  return (
    <RefPage title={meta.title} pic="r-tjc" lead={`${meta.subtitle}. Mark each item as you check it in your own pharmacy. Marks stay on this device.`}>
      <section className="pc rf-score" aria-label="Your progress">
        <strong>{n.pass} of {all.length}</strong><span>items marked Pass</span>
        <span className="rf-muted">{n.review} to review · {n.gap} gaps · {all.length - n.pass - n.review - n.gap} not marked</span>
        <button type="button" className="rf-btn" style={{ marginLeft: "auto" }} onClick={() => { if (confirm("Clear all your marks?")) setState({}); }}>Clear marks</button>
      </section>
      <p className="rf-muted" style={{ marginTop: 18 }}>{meta.validationNote}</p>

      {modules.map((m) => {
        const c = count(m.checkpoints, state);
        return (
          <section key={m.id} className="rf-sec pc" data-tone={m.theme}>
            <div className="rf-topline">
              <Picture id={PICS[m.id]} decorative />
              <div className="rf-words">
                <h2 style={{ fontSize: 28 }}>{m.title}</h2>
                <p className="rf-muted">{m.tag}</p>
                <p><strong>{c.pass} of {m.checkpoints.length}</strong> marked Pass</p>
                <p className="rf-code">{m.primaryRefs.join(" · ")}</p>
              </div>
            </div>
            <div className="rf-words">
              <details>
                <summary>Key numbers and rules ({m.keyMetrics.length})</summary>
                <Facts rows={m.keyMetrics.map((k) => [k.label, k.value])} />
              </details>
              {m.checkpoints.map((cp) => <Checkpoint key={cp.id} cp={cp} status={state[cp.id]} onStatus={(v) => setState((s) => ({ ...s, [cp.id]: v }))} />)}
            </div>
          </section>
        );
      })}

      <section className="rf-sec">
        <h2>Joint Commission codes used here</h2>
        <Facts rows={tjcCrossReference.map((r) => [r.code, r.topic])} />
      </section>
      <section className="rf-sec">
        <h2>Sources</h2>
        <ul className="rf-list">{meta.primarySources.map((s) => <li key={s}>{s}</li>)}</ul>
      </section>
    </RefPage>
  );
}

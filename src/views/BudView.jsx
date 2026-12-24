import data from "../data/bud-and-iso.json";
import { RefCard, RefPage } from "./RefKit";

const PICS = { "immediate-use": "r-bud0", "category-1": "r-bud1", "category-2-no-test": "r-bud2", "category-2-sterility-tested": "r-bud2t", "category-3": "r-bud3" };

// A category has one set of limits, or one set for each preparation method.
const rowsOf = (bud) => (bud.roomTemp ? [bud] : Object.values(bud));

function Limits({ row, name }) {
  return (
    <table className="rf-bud">
      <caption className={row.label ? undefined : "lv-sr"}>{row.label || `${name} limits`}</caption>
      <thead><tr><th scope="col">Room temp</th><th scope="col">Refrigerated</th><th scope="col">Frozen</th></tr></thead>
      <tbody><tr>{[row.roomTemp, row.refrigerated, row.frozen].map((v, i) => <td key={i} className={/^\d/.test(v) ? undefined : "is-words"}>{v}</td>)}</tr></tbody>
    </table>
  );
}

export default function BudView() {
  const b = data.budReference;
  return (
    <RefPage title={b.title} pic="m4-e2" lead={b.note}>
      <section className="rf-grid">
        {b.categories.map((c) => (
          <RefCard key={c.id} pic={PICS[c.id]} tone={c.color} wide={c.id === "category-3"}>
            <h2>{c.label}</h2>
            {rowsOf(c.bud).map((row, i) => <Limits key={i} row={row} name={c.label} />)}
            {c.environmentRequired && <p className="rf-muted"><strong>Where:</strong> {c.environmentRequired}</p>}
            {c.requirements && <ul className="rf-list">{c.requirements.map((r) => <li key={r}>{r}</li>)}</ul>}
            {c.note && <p className="rf-muted">{c.note}</p>}
          </RefCard>
        ))}
      </section>
      <section className="rf-sec">
        <h2>Easy to mix up</h2>
        <ol className="rf-numbers">{b.criticalDistinctions.map((d, i) => <li key={d}><b aria-hidden="true">{i + 1}</b><span>{d}</span></li>)}</ol>
      </section>
    </RefPage>
  );
}

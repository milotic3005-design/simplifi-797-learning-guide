// Shared pieces for the reference pages, in the same cut-paper style as the lessons.
import Picture from "../learn/art/Picture";
import "../learn/art/art.css";
import "./reference.css";

export function RefPage({ title, pic, children, lead }) {
  return (
    <div className="editorial rf">
      <header className="rf-head">
        <div>
          <h1>{title}</h1>
          {lead && <p>{lead}</p>}
        </div>
        <div className="pc"><Picture id={pic} decorative /></div>
      </header>
      {children}
    </div>
  );
}

export function RefCard({ pic, tone, wide, children }) {
  return (
    <article className={`pc rf-card${wide ? " is-wide" : ""}`} data-tone={tone}>
      {pic && <Picture id={pic} decorative />}
      <div className="rf-words">{children}</div>
    </article>
  );
}

export const Facts = ({ rows }) => (
  <dl className="rf-facts">
    {rows.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
  </dl>
);

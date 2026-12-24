import data from "../data/bud-and-iso.json";
import { Facts, RefCard, RefPage } from "./RefKit";

export default function IsoView() {
  const { title, classes, scaVsCleanroom: cmp } = data.isoClassification;
  return (
    <RefPage title={title} pic="m1-e1" lead="Three ISO classes describe how clean the air must be. The lower the number, the fewer the particles. The room you compound in decides which BUDs you can use.">
      <section className="rf-grid of-3">
        {classes.map((k) => (
          <RefCard key={k.isoLevel} pic={`r-iso${k.isoLevel}`} tone={k.color}>
            <h2>ISO Class {k.isoLevel}</h2>
            <p><span className="rf-tag">{k.commonName}</span></p>
            <p>{k.role}</p>
            <Facts rows={[["Particle limit", k.particleLimit], ["Air", k.hvac], ["Certified", k.certificationFrequency], ["Examples", k.examples.join(", ")]]} />
          </RefCard>
        ))}
      </section>
      <section className="rf-sec">
        <h2>{cmp.title}</h2>
        <div className="rf-grid">
          {[[cmp.sca, "r-sca", "warning"], [cmp.cleanroom, "r-suite", "success"]].map(([c, pic, tone]) => (
            <RefCard key={c.label} pic={pic} tone={tone}>
              <h3>{c.label}</h3>
              <p>{c.description}</p>
              <Facts rows={[["Longest BUD", c.maxBUD], ["Certified", c.certificationRequired]]} />
              {c.commonMistake && <p className="rf-warn"><strong>Common mistake.</strong> {c.commonMistake}</p>}
            </RefCard>
          ))}
        </div>
      </section>
    </RefPage>
  );
}

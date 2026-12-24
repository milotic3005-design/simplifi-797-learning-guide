import courses from "../data/courses.json";
import Picture from "../learn/art/Picture";
import "../learn/art/art.css";
import "./reference.css";

/* =============================================================
   Editorial Table of Contents
   Picture cards for the eight modules, grouped by study phase.
   ============================================================= */

const THEME_FOR_MODULE = { 1: "info", 2: "info", 3: "neutral", 4: "success", 5: "success", 6: "success", 7: "warning", 8: "danger" };

const PHASES = [
  { num: "I",   label: "Foundations", modules: [1, 2, 3] },
  { num: "II",  label: "Practice",    modules: [4, 5, 6] },
  { num: "III", label: "Advanced",    modules: [7, 8] },
];

function Stat({ label, value, accent }) {
  return (
    <div style={{ textAlign: "right" }}>
      <div
        className="ed-numeral ed-serif ed-num"
        style={{ fontSize: 36, fontWeight: 500, lineHeight: 1, color: accent ? "var(--ed-accent)" : "var(--ed-ink)" }}
      >
        {value}
      </div>
      <div className="ed-eyebrow" style={{ fontSize: 10, marginTop: 4 }}>{label}</div>
    </div>
  );
}

export default function ModulesView({
  completed,
  reset,
  onOpenModule,
  user,
  onOpenAuth,
}) {
  const totalCourses = courses.modules.reduce((n, m) => n + m.courses.length, 0);
  const completedCount = courses.modules.reduce(
    (n, m) => n + m.courses.filter((c) => completed[c.id]).length,
    0
  );

  return (
    <div className="editorial" style={{ background: "var(--paper)", minHeight: "calc(100vh - 140px)", margin: "-24px -16px 0", padding: "48px 64px 96px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* ── Masthead ── */}
        <header style={{ marginBottom: 56 }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 18, flexWrap: "wrap", gap: 12 }}>
            <div className="ed-eyebrow-accent" style={{ color: "var(--ed-accent)" }}>
              First Air · USP 797 (2023 Revised)
            </div>
            <div className="ed-eyebrow ed-num" style={{ fontSize: 11 }}>
              Vol. 01 · Edition 2023
            </div>
          </div>
          <div style={{ borderTop: "2px solid var(--ed-ink)", borderBottom: "1px solid var(--ed-ink)", padding: "14px 0" }}>
            <h1
              className="ed-serif"
              style={{
                fontSize: "clamp(48px, 8vw, 96px)",
                lineHeight: 0.95,
                fontWeight: 500,
                letterSpacing: "-0.04em",
                margin: 0,
                color: "var(--ed-ink)",
                textWrap: "balance",
              }}
            >
              Sterile compounding,<br />
              <em style={{ fontStyle: "italic", color: "var(--ed-accent)" }}>
                from first air to final release.
              </em>
            </h1>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 14, gap: 24, flexWrap: "wrap" }}>
            <p
              className="ed-serif"
              style={{ fontSize: 18, lineHeight: 1.5, color: "var(--ed-ink-2)", margin: 0, maxWidth: 540 }}
            >
              Eight modules. Twenty-eight lessons. A reference for pharmacists, technicians and students.
            </p>
            <div style={{ display: "flex", gap: 32 }}>
              <Stat label="Lessons" value={totalCourses} />
              <Stat label="Done" value={completedCount} accent />
              <Stat label="Modules" value={courses.meta.totalModules} />
            </div>
          </div>
        </header>

        {/* ── Sign-in nudge (guests) ── */}
        {!user && (
          <div
            style={{
              borderLeft: "2px solid var(--ed-accent)",
              padding: "12px 0 12px 18px",
              marginBottom: 48,
              display: "flex", alignItems: "center", justifyContent: "space-between",
              gap: 16, flexWrap: "wrap",
            }}
          >
            <div>
              <div className="ed-eyebrow-accent" style={{ color: "var(--ed-accent)", marginBottom: 4 }}>
                ¶ Reader's note
              </div>
              <p className="ed-serif" style={{ fontSize: 14.5, lineHeight: 1.5, color: "var(--ed-ink-2)", margin: 0, maxWidth: 600 }}>
                Sign in to keep your progress in sync across devices, or read on as a guest — your checkmarks save to this device.
              </p>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={onOpenAuth} className="ed-btn">Sign in</button>
              <button onClick={() => { if (confirm("Clear all progress?")) reset(); }} className="ed-btn-ghost">Reset</button>
            </div>
          </div>
        )}

        {/* ── Table of contents ── */}
        <div style={{ marginBottom: 40 }}>
          <div>
            {PHASES.map((phase) => (
              <section key={phase.num} style={{ marginBottom: 48 }}>
                <div
                  style={{
                    display: "flex", alignItems: "baseline", gap: 16,
                    marginBottom: 18, paddingBottom: 10,
                    borderBottom: "1px solid var(--ed-ink)",
                  }}
                >
                  <span
                    className="ed-numeral ed-serif"
                    style={{ fontSize: 32, fontWeight: 500, color: "var(--ed-accent)" }}
                  >
                    {phase.num}
                  </span>
                  <h2
                    className="ed-serif"
                    style={{ fontSize: 28, fontWeight: 500, letterSpacing: "-0.015em", margin: 0, color: "var(--ed-ink)" }}
                  >
                    Phase {phase.num} · {phase.label}
                  </h2>
                  <span className="ed-eyebrow ed-num" style={{ marginLeft: "auto", fontSize: 11 }}>
                    {phase.modules.length} modules
                  </span>
                </div>

                <div className="rf-mods">
                  {phase.modules.map((mid) => {
                    const m = courses.modules.find((x) => x.id === mid);
                    const done = m.courses.filter((c) => completed[c.id]).length;
                    return (
                      <button key={mid} type="button" className="pc rf-card rf-mod" data-tone={THEME_FOR_MODULE[mid]} onClick={() => onOpenModule(mid)}>
                        <Picture id={`r-mod${mid}`} decorative />
                        <span className="rf-words">
                          <span className="rf-tag">Module {mid}</span>
                          <span className="rf-title">{m.title}</span>
                          <span className="rf-meter" aria-hidden="true"><i style={{ width: `${(done / m.courses.length) * 100}%` }} /></span>
                          <span className="rf-muted">{done} of {m.courses.length} lessons done</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>

        <footer
          style={{
            marginTop: 80, paddingTop: 24,
            borderTop: "2px solid var(--ed-ink)",
            display: "flex", justifyContent: "space-between", alignItems: "baseline",
            color: "var(--ed-ink-3)", fontSize: 11, fontFamily: "var(--ed-sans)",
          }}
        >
          <span className="ed-smallcaps">First Air · A study companion</span>
          <span className="ed-num">Edition {courses.meta.version}</span>
        </footer>
      </div>
    </div>
  );
}

import { useState } from "react";
import { T, mono } from "../theme";
import { plugins } from "../data";
import { Reveal, SectionLabel, Btn } from "../components/ui";

const GROUPS = [
  { key: "local", title: "Local plugins", desc: "Site-wide extensions — dashboards, enrolment tooling, cron jobs, reports and APIs." },
  { key: "blocks", title: "Block plugins", desc: "Dashboard blocks — analytics, progress visualizations and learner widgets." },
  { key: "mods", title: "Activity modules", desc: "Course activities — custom learning and payment-gated modules." },
  { key: "themes", title: "Themes", desc: "Custom child themes with branded layouts and templates." },
];

function PluginRow({ p }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: T.card, border: `1px solid ${hov ? "rgba(32,197,171,0.25)" : T.border}`, borderRadius: 12, padding: "1rem 1.25rem", transition: "border-color 0.2s, transform 0.2s", transform: hov ? "translateY(-2px)" : "translateY(0)" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: "0.6rem", flexWrap: "wrap", marginBottom: "0.3rem" }}>
        <code style={{ fontFamily: mono, fontSize: "0.8rem", color: T.tealL }}>{p.c}</code>
        {p.verified && (
          <span title="Carries an @author tag in the source" style={{ fontSize: "0.68rem", fontWeight: 700, color: T.teal, background: "rgba(32,197,171,0.1)", border: "1px solid rgba(32,197,171,0.25)", borderRadius: 100, padding: "0.1rem 0.55rem" }}>
            author-verified
          </span>
        )}
      </div>
      <div style={{ color: T.text, fontSize: "0.9rem", fontWeight: 600, marginBottom: "0.25rem" }}>{p.t}</div>
      <div style={{ color: T.muted, fontSize: "0.82rem", lineHeight: 1.6 }}>{p.d}</div>
      {p.ctx && <div style={{ color: T.muted, fontSize: "0.72rem", fontFamily: mono, marginTop: "0.45rem" }}>{p.ctx}</div>}
    </div>
  );
}

export default function PluginsPage() {
  const counts = GROUPS.map((g) => plugins[g.key].length);
  const total = counts.reduce((a, b) => a + b, 0);

  return (
    <section style={{ padding: "4rem 8vw 6rem", maxWidth: 1100, margin: "0 auto" }}>
      <SectionLabel>Plugins</SectionLabel>
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(2rem,4vw,3rem)", color: T.white, letterSpacing: "-0.02em", marginBottom: "0.75rem", fontWeight: 600 }}>
        Custom Moodle plugins I've built
      </h1>
      <p style={{ color: T.muted, fontSize: "0.95rem", marginBottom: "1.5rem", maxWidth: 720, lineHeight: 1.75 }}>
        {total} custom components developed and maintained across live client Moodle and Iomad instances — local plugins, blocks, activity modules and themes. Client code stays confidential; names and summaries describe the actual delivered work.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginBottom: "3rem" }}>
        {GROUPS.map((g, i) => (
          <span key={g.key} style={{ background: "rgba(32,197,171,0.07)", border: "1px solid rgba(32,197,171,0.2)", borderRadius: 100, padding: "0.32rem 0.9rem", fontSize: "0.78rem", color: T.tealL, fontWeight: 600 }}>
            {counts[i]} {g.title}
          </span>
        ))}
      </div>

      {GROUPS.map((g) => (
        <div key={g.key} style={{ marginBottom: "3rem" }}>
          <h2 style={{ fontFamily: "Georgia, serif", color: T.white, fontSize: "1.5rem", fontWeight: 600, marginBottom: "0.4rem" }}>{g.title}</h2>
          <p style={{ color: T.muted, fontSize: "0.86rem", marginBottom: "1.25rem" }}>{g.desc}</p>
          <Reveal>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "0.9rem" }}>
              {plugins[g.key].map((p) => <PluginRow key={p.c} p={p} />)}
            </div>
          </Reveal>
        </div>
      ))}

      <div style={{ background: `linear-gradient(135deg, rgba(32,197,171,0.07) 0%, ${T.card} 55%)`, border: "1px solid rgba(32,197,171,0.2)", borderRadius: 16, padding: "2.25rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1.5rem", flexWrap: "wrap" }}>
        <div>
          <h2 style={{ fontFamily: "Georgia, serif", color: T.white, fontSize: "1.45rem", margin: "0 0 0.4rem", fontWeight: 600 }}>Need a plugin like these?</h2>
          <p style={{ color: T.muted, fontSize: "0.88rem", margin: 0 }}>I build custom Moodle plugins to your exact requirements.</p>
        </div>
        <Btn to="/contact/" primary>Enquire Now →</Btn>
      </div>
    </section>
  );
}

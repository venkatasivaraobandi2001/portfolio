import { T } from "../theme";
import { projects } from "../data";
import { Reveal, SectionLabel, Btn, ProjectCard } from "../components/ui";

export default function ProjectsPage() {
  return (
    <section style={{ padding: "4rem 8vw 6rem", maxWidth: 1100, margin: "0 auto" }}>
      <SectionLabel>Portfolio</SectionLabel>
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(2rem,4vw,3rem)", color: T.white, letterSpacing: "-0.02em", marginBottom: "0.75rem", fontWeight: 600 }}>
        Moodle & LMS projects
      </h1>
      <p style={{ color: T.muted, fontSize: "0.95rem", marginBottom: "2.5rem", maxWidth: 680, lineHeight: 1.75 }}>
        Production work delivered for real clients — custom Moodle plugins, REST API integrations, multi-tenant Iomad deployments, SCORM/xAPI reporting and zero-data-loss version upgrades. Client code and credentials are kept confidential; these summaries describe the actual work performed.
      </p>
      <div style={{ display: "grid", gap: "1.5rem" }}>
        {[...projects].reverse().map((p, i) => (
          <Reveal key={p.name} delay={i * 0.05}><ProjectCard project={p} /></Reveal>
        ))}
      </div>
      <div style={{ marginTop: "3.5rem", background: T.card, border: `1px solid ${T.border}`, borderRadius: 16, padding: "2.5rem", textAlign: "center" }}>
        <h2 style={{ fontFamily: "Georgia, serif", color: T.white, fontSize: "1.6rem", margin: "0 0 0.75rem", fontWeight: 600 }}>Need something similar built?</h2>
        <p style={{ color: T.muted, fontSize: "0.9rem", margin: "0 auto 1.75rem", maxWidth: 460 }}>
          I take on freelance Moodle and Iomad projects — plugins, integrations, upgrades and ongoing maintenance.
        </p>
        <Btn to="/contact/" primary>Enquire About Your Project</Btn>
      </div>
    </section>
  );
}

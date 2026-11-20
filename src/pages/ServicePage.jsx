import { Link, useParams } from "react-router-dom";
import { T, mono } from "../theme";
import { Reveal, SectionLabel, Btn, Tag } from "../components/ui";
import NotFound from "./NotFound";

const SERVICE_PAGES = {
  "moodle-development": {
    h1: "Moodle development & customization",
    intro: [
      "I build, customize and maintain Moodle sites end to end — from fresh installations on your server to deep customization of courses, quizzes, themes and user workflows.",
      "My day job is Moodle development at Moodle India, and I've delivered production customization work across Moodle 3.11, 4.x and 5.0 for training companies, banks and corporate L&D teams.",
    ],
    deliverables: [
      "Moodle installation & server configuration (Linux, Apache/Nginx, PHP-FPM)",
      "Theme customization and branding — Boost child themes, Edma theme work",
      "Quiz and course workflow customization (completion rules, redirection, feedback flows)",
      "Role-based dashboards for admins, teachers and learners",
      "Version upgrades — 3.x → 4.x → 5.0 with zero data loss",
      "Cron jobs, scheduled tasks and automated email notifications",
    ],
    tech: ["Moodle 4.x / 5.0", "PHP", "MySQL", "MariaDB", "PostgreSQL", "Bootstrap", "Linux", "Apache / Nginx"],
    related: ["Corecard LMS", "Wordludo LMS", "Siddhanth LMS"],
  },
  "moodle-plugin-development": {
    h1: "Custom Moodle plugin development",
    intro: [
      "When stock Moodle can't do what you need, a plugin can. I develop local, block, report and module plugins — plus scheduled tasks — that plug cleanly into Moodle's architecture and survive version upgrades.",
      "Recent plugin work includes SCORM/xAPI capture, tenant-specific report generators, bulk enrolment tooling, feedback completion handlers and time-spent analytics.",
    ],
    deliverables: [
      "Local plugins for business-logic extensions and admin tooling",
      "Block plugins — dashboards, course dedication, custom widgets",
      "Report plugins — SQL-backed admin and trainer reporting",
      "Scheduled tasks — nightly aggregation, reminders, automated reports",
      "Plugin maintenance, upgrades and compatibility fixes",
      "Code review and hardening of existing third-party plugins",
    ],
    tech: ["Moodle Plugin APIs", "PHP", "JavaScript / AMD", "jQuery", "MySQL", "PostgreSQL", "XMLDB"],
    related: ["Winwork LMS", "Galgano LMS – Time Spent Reporting", "Bank of Uganda – LMS"],
  },
  "iomad-development": {
    h1: "Iomad LMS development",
    intro: [
      "Iomad extends Moodle into a multi-tenant LMS — perfect when you train multiple companies, departments or clients from one installation. I've deployed and customized IOMAD for multi-tenant B2B setups, including work for an international banking client.",
      "I handle the parts that make Iomad tricky: company-based data separation, per-tenant branding, manager hierarchies and tenant-scoped reporting.",
    ],
    deliverables: [
      "Iomad installation and multi-tenant company setup",
      "Company/department hierarchy and manager role configuration",
      "Tenant-specific dashboards and report generation",
      "Per-company branding, themes and course catalogues",
      "Automated enrolment reminders and cron-based reporting",
      "Migration of existing Moodle sites to an Iomad architecture",
    ],
    tech: ["IOMAD", "Moodle", "PHP", "MariaDB", "MySQL", "Cron / Scheduled Tasks"],
    related: ["Bank of Uganda – LMS"],
  },
  "lms-integration": {
    h1: "Moodle API & LMS integrations",
    intro: [
      "Moodle rarely lives alone. I build the integrations that connect your LMS to the rest of your stack — custom REST web services, SSO, payment gateways, conferencing, billing and external applications.",
      "I've built Moodle web service APIs consumed by a React frontend, integrated WHMCS billing into a PHP hosting portal, and wired up xAPI/SCORM tracking for compliance reporting.",
    ],
    deliverables: [
      "Custom Moodle REST web services for external apps and frontends",
      "Token-based authentication and role-based API access control",
      "SSO integrations — SAML, OAuth and external identity providers",
      "Zoom, payment gateway and WHMCS API integrations",
      "xAPI (Tin Can) statement capture and SCORM customizations",
      "Third-party plugin integration and troubleshooting",
    ],
    tech: ["Moodle Web Services", "REST APIs", "OAuth / SAML", "xAPI", "SCORM", "WHMCS API", "PHP", "React"],
    related: ["Mazenet LMS", "Eyhost – Hosting Management Portal", "Galgano LMS – Time Spent Reporting"],
  },
};

export default function ServicePage() {
  const { slug } = useParams();
  const page = SERVICE_PAGES[slug];
  if (!page) return <NotFound />;

  const otherServices = Object.keys(SERVICE_PAGES).filter((s) => s !== slug);

  return (
    <section style={{ padding: "4rem 8vw 6rem", maxWidth: 900, margin: "0 auto" }}>
      <SectionLabel>Service</SectionLabel>
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(2rem,4.5vw,3.2rem)", color: T.white, letterSpacing: "-0.02em", marginBottom: "1.5rem", fontWeight: 600, textTransform: "capitalize" }}>
        {page.h1}
      </h1>

      {page.intro.map((p, i) => (
        <p key={i} style={{ color: T.muted, fontSize: "1.02rem", lineHeight: 1.85, marginBottom: "1.1rem", maxWidth: 720 }}>{p}</p>
      ))}

      <Reveal>
        <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 16, padding: "2rem 2.25rem", margin: "2.25rem 0" }}>
          <h2 style={{ color: T.text, fontSize: "1.15rem", marginTop: 0, marginBottom: "1.1rem", fontWeight: 700 }}>What's included</h2>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.65rem" }}>
            {page.deliverables.map((d) => (
              <li key={d} style={{ display: "flex", gap: "0.7rem", color: T.muted, fontSize: "0.92rem", lineHeight: 1.65 }}>
                <span style={{ color: T.teal, flexShrink: 0 }} aria-hidden="true">✓</span>{d}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2.25rem" }}>
        {page.tech.map((t) => <Tag key={t}>{t}</Tag>)}
      </div>

      <p style={{ color: T.muted, fontSize: "0.9rem", marginBottom: "2.5rem" }}>
        Related project work:{" "}
        <Link to="/projects/" style={{ color: T.tealL }}>{page.related.join(", ")} →</Link>
        {"  ·  "}
        <Link to="/plugins/" style={{ color: T.tealL }}>See the plugins I've built →</Link>
      </p>

      <div style={{ background: `linear-gradient(135deg, rgba(32,197,171,0.07) 0%, ${T.card} 55%)`, border: "1px solid rgba(32,197,171,0.2)", borderRadius: 16, padding: "2.25rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1.5rem", flexWrap: "wrap", marginBottom: "3rem" }}>
        <div>
          <h2 style={{ fontFamily: "Georgia, serif", color: T.white, fontSize: "1.45rem", margin: "0 0 0.4rem", fontWeight: 600 }}>Ready to discuss your project?</h2>
          <p style={{ color: T.muted, fontSize: "0.88rem", margin: 0 }}>Share a few details — I respond within 24 hours.</p>
        </div>
        <Btn to="/contact/" primary>Enquire Now →</Btn>
      </div>

      <nav aria-label="Other services" style={{ borderTop: `1px solid ${T.border}`, paddingTop: "2rem" }}>
        <div style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: T.muted, marginBottom: "1rem" }}>Other services</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
          {otherServices.map((s) => (
            <Link key={s} to={`/services/${s}/`} style={{ color: T.tealL, textDecoration: "none", fontSize: "0.9rem", fontFamily: mono }}>
              {SERVICE_PAGES[s].h1} →
            </Link>
          ))}
        </div>
      </nav>
    </section>
  );
}

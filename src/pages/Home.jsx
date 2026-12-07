import { Link } from "react-router-dom";
import { T, serif, mono } from "../theme";
import { CONTACT, skills, projects, experience, services, plugins } from "../data";
import { Reveal, SectionLabel, Btn, Tag, ResumeDownloadBtn, ContactChip, ProjectCard, SkillCard, ExperienceCard, HashLink } from "../components/ui";
import ServiceCards from "../components/ServiceCards";
import EnquiryForm from "../components/EnquiryForm";
import HeroAvatar from "../components/HeroAvatar";
import { RotatingText, CountUp, Marquee, Magnetic, Spot } from "../components/effects";

const MARQUEE_ITEMS = [
  "Moodle 5.0", "IOMAD", "PHP", "MySQL", "Custom Plugins", "REST APIs",
  "xAPI / SCORM", "Edma Theme", "Role Dashboards", "Cron Automation",
  "PostgreSQL", "SSO / SAML", "Linux Servers", "WHMCS API", "React",
];

const section = { padding: "6rem 8vw", maxWidth: 1100, margin: "0 auto" };
const h2 = { fontFamily: serif, fontSize: "clamp(2rem,4vw,3rem)", color: T.white, letterSpacing: "-0.02em", marginBottom: "0.75rem", fontWeight: 600 };

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section style={{ minHeight: "88vh", display: "flex", alignItems: "center", padding: "5rem 8vw 4rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `linear-gradient(rgba(32,197,171,0.028) 1px, transparent 1px), linear-gradient(90deg, rgba(32,197,171,0.028) 1px, transparent 1px)`, backgroundSize: "58px 58px", pointerEvents: "none" }} aria-hidden="true" />
        <div style={{ position: "absolute", top: "-40%", right: "-20%", width: "70vw", height: "70vw", background: "radial-gradient(circle, rgba(32,197,171,0.06) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-30%", left: "-15%", width: "50vw", height: "50vw", background: "radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 65%)", pointerEvents: "none" }} />

        <div className="hero-container" style={{ position: "relative", zIndex: 1, width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "3rem", flexWrap: "wrap" }}>
          <div style={{ maxWidth: 640, flex: "1 1 340px" }}>
            <div className="hero-badge" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(32,197,171,0.08)", border: "1px solid rgba(32,197,171,0.2)", borderRadius: 100, padding: "0.35rem 1rem", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: T.tealL, marginBottom: "1.5rem", animation: "fadeUp 0.6s ease both" }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: T.teal, animation: "pulse 2s infinite" }} />
              Moodle Developer · Open for Freelance Projects
            </div>
            <h1 style={{ fontFamily: serif, fontSize: "clamp(2.6rem, 6vw, 4.6rem)", lineHeight: 1.08, letterSpacing: "-0.03em", color: T.white, margin: "0 0 1rem" }}>
              Venkata Siva Rao{" "}
              <span style={{ background: `linear-gradient(120deg, ${T.teal}, ${T.blue})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontStyle: "italic" }}>Bandi</span>
            </h1>
            <div style={{ fontFamily: mono, fontSize: "clamp(0.85rem, 1.4vw, 0.95rem)", color: T.tealL, letterSpacing: "0.06em", marginBottom: "1.25rem", minHeight: "1.4em" }}>
              <RotatingText words={["Moodle Developer", "Iomad Specialist", "Plugin Developer", "LMS Integrator"]} />
            </div>
            <p style={{ fontSize: "clamp(1rem, 2vw, 1.15rem)", color: T.muted, maxWidth: 560, lineHeight: 1.75, marginBottom: "0.6rem", fontWeight: 600 }}>
              Building Smarter Learning Experiences with Moodle & Iomad.
            </p>
            <p style={{ fontSize: "0.95rem", color: T.muted, maxWidth: 560, lineHeight: 1.75, marginBottom: "2.25rem" }}>
              I help businesses, educational institutions and eLearning companies build, customize and maintain powerful Learning Management Systems.
            </p>
            <div className="hero-buttons" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
              <Magnetic><Btn to="/contact/" primary>Hire Me</Btn></Magnetic>
              <HashLink id="projects" style={{ display: "inline-flex", alignItems: "center", padding: "0.85rem 2rem", borderRadius: 10, fontSize: "0.9rem", fontWeight: 600, textDecoration: "none", color: T.text, border: `1.5px solid ${T.border}` }}>View My Projects ↓</HashLink>
            </div>
            <div className="hero-links" style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center", marginBottom: "2.5rem" }}>
              <ContactChip href={CONTACT.linkedin} label="LinkedIn ↗" external />
              <ContactChip href={CONTACT.github} label="GitHub ↗" external />
              <ContactChip href={`mailto:${CONTACT.email}`} label="Email" />
              <ResumeDownloadBtn />
            </div>
            <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", animation: "fadeUp 0.6s 0.4s ease both" }}>
              {[["3", "+", "Years"], ["8", "", "Projects"], ["5.0", "", "Moodle"], ["0", "", "Data Loss"]].map(([n, suf, l]) => (
                <div key={l} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: serif, fontSize: "1.75rem", fontWeight: 700, background: `linear-gradient(135deg, ${T.teal}, ${T.tealL})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1 }}>
                    <CountUp value={parseFloat(n)} suffix={suf} decimals={n.includes(".") ? 1 : 0} />
                  </div>
                  <div style={{ fontSize: "0.7rem", color: T.muted, marginTop: "0.25rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex: "0 0 auto", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
            <HeroAvatar />
          </div>
        </div>
      </section>

      {/* ── TECH MARQUEE ── */}
      <Marquee items={MARQUEE_ITEMS} />

      {/* ── ABOUT ── */}
      <section id="about" style={section} aria-labelledby="about-h">
        <SectionLabel>About me</SectionLabel>
        <Reveal>
          <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
            <div>
              <h2 id="about-h" style={{ ...h2, marginBottom: "1.5rem" }}>Building the future<br />of digital learning</h2>
              <p style={{ color: T.muted, fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "1.2rem" }}>
                I'm a Moodle specialist based in <strong style={{ color: T.text }}>Hyderabad, India</strong>, currently working at <strong style={{ color: T.tealL }}>Moodle India</strong> — the official Moodle partner. I handle Moodle installation and configuration, customization, plugin development and maintenance, course management and enrolments, database queries and troubleshooting, cron jobs and email automation — plus Iomad LMS customization and PHP/MySQL development.
              </p>
              <p style={{ color: T.muted, fontSize: "1.05rem", lineHeight: 1.8, marginBottom: "1.5rem" }}>
                From multi-tenant IOMAD deployments for international banks to xAPI-powered SCORM tracking and role-based dashboards, I work across the full Moodle stack — for clients in India and worldwide.
              </p>
              <Btn to="/contact/" primary>Work With Me</Btn>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: T.border, border: `1px solid ${T.border}`, borderRadius: 12, overflow: "hidden" }}>
              {[["3", "+", "Years Experience"], ["8", "", "Projects Delivered"], ["5.0", "", "Moodle Expert"], ["0", "", "Data Loss on Upgrades"]].map(([num, suf, label]) => (
                <div key={label} style={{ background: T.card, padding: "2rem 1.5rem", textAlign: "center" }}>
                  <div style={{ fontFamily: serif, fontSize: "2.5rem", color: T.teal, lineHeight: 1 }}>
                    <CountUp value={parseFloat(num)} suffix={suf} decimals={num.includes(".") ? 1 : 0} />
                  </div>
                  <div style={{ fontSize: "0.75rem", color: T.muted, marginTop: "0.4rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── SKILLS ── */}
      <div id="skills" style={{ background: T.bgAlt, borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}` }}>
        <section style={section} aria-labelledby="skills-h">
          <SectionLabel>Core skills</SectionLabel>
          <h2 id="skills-h" style={{ ...h2, marginBottom: "2.5rem" }}>What I work with</h2>
          <Reveal>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
              {skills.map((cat) => <SkillCard key={cat.title} cat={cat} />)}
            </div>
          </Reveal>
        </section>
      </div>

      {/* ── PROJECTS ── */}
      <section id="projects" style={section} aria-labelledby="projects-h">
        <SectionLabel>Key projects</SectionLabel>
        <h2 id="projects-h" style={h2}>Work I'm proud of</h2>
        <p style={{ color: T.muted, fontSize: "0.9rem", marginBottom: "2.5rem" }}>Sorted chronologically — newest to oldest</p>
        <div style={{ display: "grid", gap: "1.5rem" }}>
          {[...projects].reverse().map((p, i) => (
            <Reveal key={p.name} delay={i * 0.05}><ProjectCard project={p} /></Reveal>
          ))}
        </div>
      </section>

      {/* ── CUSTOM PLUGINS ── */}
      <section style={{ ...section, paddingTop: 0 }} aria-labelledby="plugins-h">
        <SectionLabel>Plugins I've built</SectionLabel>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem", marginBottom: "1.75rem" }}>
          <div>
            <h2 id="plugins-h" style={{ ...h2, marginBottom: "0.4rem" }}>Custom Moodle plugins</h2>
            <p style={{ color: T.muted, fontSize: "0.9rem", margin: 0 }}>
              {plugins.local.length + plugins.blocks.length + plugins.mods.length + plugins.themes.length} components built for real client instances
            </p>
          </div>
          <Link to="/plugins/" style={{ color: T.tealL, fontSize: "0.85rem", fontWeight: 700, textDecoration: "none", whiteSpace: "nowrap" }}>View all plugins →</Link>
        </div>
        <Reveal>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginBottom: "1.5rem" }}>
            {[[plugins.local.length, "Local plugins"], [plugins.blocks.length, "Blocks"], [plugins.mods.length, "Activity modules"], [plugins.themes.length, "Themes"]].map(([n, l]) => (
              <span key={l} style={{ background: "rgba(32,197,171,0.07)", border: "1px solid rgba(32,197,171,0.2)", borderRadius: 100, padding: "0.35rem 1rem", fontSize: "0.8rem", color: T.tealL, fontWeight: 600 }}>
                {n} {l}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {["local_bulk_enrol_student", "local_trainerdashboard", "local_custom_api", "local_report_timespent", "local_department_cron", "local_proct_enhance", "local_chatbot", "local_scom_custom"].map((c) => (
              <code key={c} style={{ fontFamily: mono, fontSize: "0.76rem", color: T.muted, background: "rgba(255,255,255,0.04)", border: `1px solid ${T.border}`, borderRadius: 6, padding: "0.3rem 0.7rem" }}>{c}</code>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" style={{ ...section, paddingTop: 0 }} aria-labelledby="exp-h">
        <SectionLabel>Experience</SectionLabel>
        <h2 id="exp-h" style={{ ...h2, marginBottom: "0.5rem" }}>Where I've worked</h2>
        <p style={{ color: T.muted, fontSize: "0.9rem", marginBottom: "2.5rem" }}>3+ years across 2 companies · Newest first</p>
        <div style={{ position: "relative", paddingLeft: "0.5rem" }}>
          <div style={{ position: "absolute", left: "0.4rem", top: "3rem", bottom: "2rem", width: 2, background: `linear-gradient(to bottom, ${T.teal}, #1e3a4a 80%)`, borderRadius: 2 }} />
          {experience.map((exp, i) => (
            <Reveal key={exp.role + exp.company} delay={i * 0.1}><ExperienceCard exp={exp} /></Reveal>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <div id="services" style={{ background: T.bgAlt, borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}` }}>
        <section style={section} aria-labelledby="services-h">
          <SectionLabel>Services</SectionLabel>
          <h2 id="services-h" style={h2}>Freelance Moodle services</h2>
          <p style={{ color: T.muted, fontSize: "0.95rem", marginBottom: "2.5rem", maxWidth: 640 }}>
            Available for freelance and consulting engagements — for educational institutions, eLearning companies and corporate training teams, in India and worldwide.
          </p>
          <Reveal><ServiceCards services={services} /></Reveal>
        </section>
      </div>

      {/* ── HOW I WORK ── */}
      <section style={section} aria-labelledby="process-h">
        <SectionLabel>How I work</SectionLabel>
        <h2 id="process-h" style={{ ...h2, marginBottom: "2.5rem" }}>A clear, predictable process</h2>
        <Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem" }}>
            {[
              ["01", "Discovery & Scoping", "A short call or message exchange to understand your LMS, users and what success looks like."],
              ["02", "Fixed Proposal", "A written scope with deliverables, timeline and a clear quote — no surprise billing."],
              ["03", "Iterative Delivery", "Development in small reviewable increments with regular progress updates."],
              ["04", "Deploy & Support", "Production deployment, handover notes, and post-delivery support for fixes and tweaks."],
            ].map(([n, title, desc]) => (
              <Spot key={n} style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 14, padding: "1.6rem", overflow: "hidden" }}>
                <div style={{ fontFamily: mono, color: T.teal, fontSize: "0.8rem", marginBottom: "0.7rem" }}>{n}</div>
                <h3 style={{ color: T.text, fontSize: "0.95rem", fontWeight: 700, margin: "0 0 0.5rem" }}>{title}</h3>
                <p style={{ color: T.muted, fontSize: "0.84rem", lineHeight: 1.65, margin: 0 }}>{desc}</p>
              </Spot>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ ...section, paddingTop: 0 }} aria-labelledby="contact-h">
        <SectionLabel>Contact</SectionLabel>
        <Reveal>
          <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 20, padding: "3rem", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${T.teal}, ${T.blue})` }} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "3rem" }}>
              <div>
                <h2 id="contact-h" style={{ ...h2, marginTop: 0 }}>
                  Let's build something<br /><span style={{ color: T.teal, fontStyle: "italic" }}>together</span>
                </h2>
                <p style={{ color: T.muted, fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "1.75rem" }}>
                  Open to freelance Moodle projects and consulting engagements worldwide. Share a few details and I'll respond within 24 hours.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <ContactChip href={`mailto:${CONTACT.email}`} label={CONTACT.email} />
                  <ContactChip href={CONTACT.phoneHref} label={CONTACT.phone} />
                  <ContactChip href={CONTACT.linkedin} label="LinkedIn ↗" external />
                  <ContactChip href={CONTACT.github} label="GitHub ↗" external />
                </div>
              </div>
              <EnquiryForm />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

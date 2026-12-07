import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { T, mono } from "../theme";
import { CONTACT } from "../data";
import { useInView, useSpotlight } from "../hooks";

export function Reveal({ children, delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} suppressHydrationWarning
      style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(28px)", transition: `opacity 0.6s ${delay}s ease, transform 0.6s ${delay}s ease` }}>
      {children}
    </div>
  );
}

// ── Section label ──────────────────────────────────────────────────────────
export function SectionLabel({ children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: T.teal, marginBottom: "0.75rem" }}>
      <span style={{ width: 26, height: 2, background: T.teal, borderRadius: 2 }} />
      {children}
    </div>
  );
}

// ── Hash-aware link (works from any route) ────────────────────────────────
export function HashLink({ id, children, style, onClick, className, ...rest }) {
  const { pathname } = useLocation();
  if (pathname === "/") {
    return <a href={`#${id}`} style={style} onClick={onClick} className={className} {...rest}>{children}</a>;
  }
  return <Link to={`/#${id}`} style={style} onClick={onClick} className={className} {...rest}>{children}</Link>;
}

// ── Nav link ───────────────────────────────────────────────────────────────
export function NavLink({ id, children, active }) {
  const [hov, setHov] = useState(false);
  return (
    <li>
      <HashLink id={id}
        style={{ display: "inline-block", color: active || hov ? T.teal : T.muted, background: active ? "rgba(32,197,171,0.1)" : "transparent", border: `1px solid ${active ? "rgba(32,197,171,0.4)" : "transparent"}`, borderRadius: 100, padding: "0.38rem 0.95rem", textDecoration: "none", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", transition: "all 0.25s" }}
        onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
        {children}
      </HashLink>
    </li>
  );
}

// ── Buttons ────────────────────────────────────────────────────────────────
export function Btn({ href, to, onClick, primary, children, style }) {
  const [hov, setHov] = useState(false);
  const s = {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "0.5rem",
    padding: "0.85rem 2rem", borderRadius: 10, fontSize: "0.9rem",
    fontWeight: primary ? 700 : 600, textDecoration: "none", transition: "all 0.2s",
    fontFamily: "inherit", cursor: "pointer",
    background: primary ? (hov ? T.tealL : T.teal) : "transparent",
    color: primary ? T.bg : T.text,
    border: primary ? "none" : `1.5px solid ${hov ? "rgba(32,197,171,0.45)" : T.border}`,
    transform: hov ? "translateY(-2px)" : "translateY(0)",
    boxShadow: hov && primary ? `0 8px 25px ${T.tealGlow}` : "none",
    ...style,
  };
  const handlers = { onMouseEnter: () => setHov(true), onMouseLeave: () => setHov(false) };
  if (to) return <Link to={to} style={s} {...handlers}>{children}</Link>;
  if (onClick) return <button onClick={onClick} style={s} {...handlers}>{children}</button>;
  return <a href={href} style={s} {...handlers}>{children}</a>;
}

// ── Tag chip ───────────────────────────────────────────────────────────────
export function Tag({ children }) {
  const [hov, setHov] = useState(false);
  return (
    <span style={{ background: hov ? "rgba(32,197,171,0.08)" : "rgba(255,255,255,0.05)", border: hov ? "1px solid rgba(32,197,171,0.25)" : `1px solid ${T.border}`, borderRadius: 6, padding: "0.3rem 0.75rem", fontFamily: mono, fontSize: "0.78rem", color: hov ? T.tealL : T.text, transition: "all 0.2s", cursor: "default" }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      {children}
    </span>
  );
}

// ── Contact chip ───────────────────────────────────────────────────────────
export function ContactChip({ href, label, external }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem", background: hov ? "rgba(32,197,171,0.06)" : "rgba(255,255,255,0.04)", border: `1px solid ${hov ? "rgba(32,197,171,0.3)" : T.border}`, borderRadius: 10, padding: "0.75rem 1.25rem", color: hov ? T.tealL : T.text, fontSize: "0.88rem", textDecoration: "none", fontFamily: mono, transition: "all 0.2s" }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      {label}
    </a>
  );
}

// ── Resume download (fetch → blob, with states) ────────────────────────────
export function ResumeDownloadBtn() {
  const [hov, setHov] = useState(false);
  const [status, setStatus] = useState("idle");

  const handleDownload = async () => {
    setStatus("loading");
    try {
      const res = await fetch(CONTACT.resume);
      if (!res.ok) throw new Error("Not found");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Venkata_Siva_Rao_Bandi_Resume_Moodle_Developer.pdf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setStatus("idle");
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3500);
    }
  };

  const isError = status === "error";
  const isLoading = status === "loading";

  return (
    <button onClick={handleDownload} disabled={isLoading}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ display: "inline-flex", justifyContent: "center", alignItems: "center", gap: "0.55rem", padding: "0.85rem 2rem", borderRadius: 10, fontSize: "0.9rem", fontWeight: 600, border: `1.5px solid ${isError ? T.danger : hov ? T.teal : "rgba(32,197,171,0.35)"}`, cursor: isLoading ? "wait" : "pointer", fontFamily: "inherit", transition: "all 0.2s", background: isError ? T.danger : hov ? T.teal : "rgba(32,197,171,0.1)", color: isError ? "#fff" : hov ? T.bg : T.tealL, transform: hov && !isLoading && !isError ? "translateY(-2px)" : "translateY(0)", opacity: isLoading ? 0.75 : 1 }}>
      {isLoading ? (
        <><span style={{ width: 14, height: 14, border: "2px solid currentColor", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.7s linear infinite", display: "inline-block", flexShrink: 0 }} />Downloading…</>
      ) : isError ? (
        <>⚠ PDF unavailable</>
      ) : (
        <><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>Download Resume</>
      )}
    </button>
  );
}

// ── Project card ───────────────────────────────────────────────────────────
export function ProjectCard({ project }) {
  const [hov, setHov] = useState(false);
  const [open, setOpen] = useState(false);
  const [spotRef, onSpot] = useSpotlight();
  return (
    <article ref={spotRef} className="project-card spot-card" style={{ background: T.card, border: `1px solid ${hov ? "rgba(32,197,171,0.22)" : T.border}`, borderRadius: 16, padding: "2rem", display: "grid", gridTemplateColumns: "1fr auto", gap: "1.5rem", transition: "all 0.25s", transform: hov ? "translateY(-3px)" : "translateY(0)", position: "relative", overflow: "hidden", boxShadow: hov ? "0 12px 40px rgba(0,0,0,0.35)" : "none" }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} onMouseMove={onSpot}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${T.teal}, ${T.blue})`, opacity: hov ? 1 : 0, transition: "opacity 0.25s" }} />
      <div>
        <div className="project-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem" }}>
          <div>
            <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.4rem", color: T.white, marginBottom: "0.5rem", fontWeight: 600 }}>{project.name}</h3>
            <div style={{ fontFamily: mono, fontSize: "0.74rem", color: T.tealL, marginBottom: "1rem", background: "rgba(32,197,171,0.07)", border: "1px solid rgba(32,197,171,0.18)", borderRadius: 6, display: "inline-block", padding: "0.2rem 0.6rem" }}>{project.period}</div>
          </div>
          <button type="button" className="project-toggle" aria-expanded={open} aria-label={`Toggle details for ${project.name}`} onClick={() => setOpen((o) => !o)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.25s" }}>
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>
        <div className={open ? "project-body open" : "project-body"}>
          <ul style={{ paddingLeft: "1.2rem", color: T.muted, fontSize: "0.92rem", lineHeight: 1.75, margin: 0 }}>
            {project.points.map((p, i) => <li key={i} style={{ marginBottom: "0.35rem" }}>{p}</li>)}
          </ul>
        </div>
      </div>
      <div className="project-stack" style={{ display: "flex", flexDirection: "column", gap: "0.4rem", minWidth: 130 }}>
        {project.stack.map((s) => (
          <span key={s} style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 6, padding: "0.3rem 0.75rem", fontFamily: mono, fontSize: "0.74rem", color: "#93c5fd", textAlign: "center", whiteSpace: "nowrap" }}>{s}</span>
        ))}
      </div>
    </article>
  );
}

// ── Skill card ─────────────────────────────────────────────────────────────
export function SkillCard({ cat }) {
  const [hov, setHov] = useState(false);
  const [spotRef, onSpot] = useSpotlight();
  return (
    <div ref={spotRef} className="spot-card" style={{ background: T.card, border: `1px solid ${hov ? "rgba(32,197,171,0.3)" : T.border}`, borderRadius: 12, padding: "1.75rem", transition: "border-color 0.2s, transform 0.2s", transform: hov ? "translateY(-3px)" : "translateY(0)", position: "relative" }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} onMouseMove={onSpot}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
        <div style={{ width: 3, height: 18, background: T.teal, borderRadius: 2 }} />
        <div style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: T.tealL }}>{cat.title}</div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>{cat.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
    </div>
  );
}

// ── Experience timeline card ───────────────────────────────────────────────
export function ExperienceCard({ exp }) {
  const [hov, setHov] = useState(false);
  const [spotRef, onSpot] = useSpotlight();
  const isCurrent = exp.period.includes("Present");
  return (
    <div style={{ position: "relative", paddingLeft: "2rem" }}>
      <div style={{ position: "absolute", left: 0, top: "2.6rem", width: 14, height: 14, borderRadius: "50%", background: isCurrent ? T.teal : "#1e3a4a", border: `2px solid ${isCurrent ? T.teal : "#334155"}`, boxShadow: isCurrent ? `0 0 12px rgba(32,197,171,0.5)` : "none", zIndex: 1 }} />
      <article ref={spotRef} className="spot-card" style={{ background: isCurrent ? "linear-gradient(135deg, rgba(32,197,171,0.07) 0%, #111F32 100%)" : T.card, border: `1px solid ${isCurrent ? "rgba(32,197,171,0.3)" : hov ? "rgba(32,197,171,0.15)" : T.border}`, borderRadius: 16, padding: "2rem 2.5rem", position: "relative", overflow: "hidden", marginBottom: "1.5rem", transition: "border-color 0.25s" }}
        onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} onMouseMove={onSpot}>
        {isCurrent && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${T.teal}, ${T.blue})` }} />}
        <div className="exp-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", marginBottom: "0.3rem" }}>
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.45rem", color: T.white, margin: 0, fontWeight: 600 }}>{exp.company}</h3>
              {isCurrent && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", background: "rgba(32,197,171,0.12)", border: "1px solid rgba(32,197,171,0.3)", borderRadius: 100, padding: "0.2rem 0.75rem", fontSize: "0.68rem", fontWeight: 700, color: T.tealL, letterSpacing: "0.08em" }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: T.teal, animation: "pulse 2s infinite", display: "inline-block" }} />
                  CURRENT
                </span>
              )}
            </div>
            <div style={{ color: T.tealL, fontWeight: 600, fontSize: "0.88rem" }}>{exp.role}</div>
          </div>
          <div style={{ fontFamily: mono, fontSize: "0.8rem", color: isCurrent ? T.tealL : T.muted, background: isCurrent ? "rgba(32,197,171,0.08)" : "rgba(255,255,255,0.04)", border: `1px solid ${isCurrent ? "rgba(32,197,171,0.2)" : T.border}`, borderRadius: 8, padding: "0.5rem 1rem", whiteSpace: "nowrap" }}>
            {exp.period}
          </div>
        </div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.7rem" }}>
          {exp.points.map((pt, i) => (
            <li key={i} style={{ display: "flex", gap: "0.75rem", color: T.muted, fontSize: "0.93rem", lineHeight: 1.7 }}>
              <span style={{ color: T.teal, flexShrink: 0, marginTop: "0.05rem" }} aria-hidden="true">→</span>{pt}
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}

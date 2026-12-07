import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { T, mono, serif } from "../theme";
import { CONTACT } from "../data";
import { ROUTES, canonical } from "../seo";
import { useActiveSection } from "../hooks";
import { NavLink, HashLink } from "./ui";
import { ScrollProgress, BackToTop } from "./effects";
import ChatWidget from "./ChatWidget";

const NAV_SECTIONS = [
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["services", "Services"],
];

// ── Client-side head updater for SPA navigation ────────────────────────────
function SeoUpdater() {
  const { pathname } = useLocation();
  useEffect(() => {
    const key = pathname.replace(/\/+$/, "") || "/";
    const meta = ROUTES[key] || ROUTES["/"];
    document.title = meta.title;
    const setMeta = (sel, attr, val, content) => {
      let el = document.head.querySelector(sel);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, val);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta('meta[name="description"]', "name", "description", meta.description);
    setMeta('meta[property="og:title"]', "property", "og:title", meta.title);
    setMeta('meta[property="og:description"]', "property", "og:description", meta.description);
    setMeta('meta[property="og:url"]', "property", "og:url", canonical(key));
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonical(key);
  }, [pathname]);
  return null;
}

// ── Global styles ──────────────────────────────────────────────────────────
export function GlobalStyle() {
  return (
    <style>{`
      html { scroll-behavior: smooth; }
      body { margin: 0; background: ${T.bg}; }
      ::selection { background: rgba(32,197,171,0.3); }
      @keyframes fadeUp { from { opacity:0; transform:translateY(24px) } to { opacity:1; transform:translateY(0) } }
      @keyframes pulse  { 0%,100% { opacity:1 } 50% { opacity:0.3 } }
      @keyframes spin   { to { transform: rotate(360deg) } }
      @keyframes marquee { to { transform: translateX(-50%) } }
      @keyframes caret  { 0%,100% { opacity:1 } 50% { opacity:0 } }
      @keyframes floatY { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-9px) } }
      .marquee:hover .marquee-track { animation-play-state: paused; }
      .spot-card::before {
        content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
        background: radial-gradient(420px circle at var(--sx, 50%) var(--sy, 50%), rgba(32,197,171,0.08), transparent 45%);
        opacity: 0; transition: opacity 0.3s;
      }
      .spot-card:hover::before { opacity: 1; }
      .mobile-menu-btn { display: none; background: transparent; border: none; color: ${T.teal}; font-size: 2rem; cursor: pointer; padding: 0; line-height: 1; }
      .project-toggle { display: none; }
      a:focus-visible, button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible {
        outline: 2px solid ${T.teal}; outline-offset: 2px;
      }
      @media (prefers-reduced-motion: reduce) {
        html { scroll-behavior: auto; }
        *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
      }
      @media (max-width: 850px) {
        .desktop-nav { display: none !important; }
        .mobile-menu-btn { display: block; }
        .hero-container { justify-content: center !important; text-align: center; gap: 2rem !important; }
        .hero-buttons { justify-content: center !important; }
        .hero-badge { margin-left: auto !important; margin-right: auto !important; }
        .hero-links { justify-content: center !important; }
        .about-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        .project-card { grid-template-columns: 1fr !important; gap: 1rem !important; padding: 1.25rem !important; }
        .project-stack { flex-direction: row !important; flex-wrap: wrap !important; min-width: auto !important; }
        .project-toggle { display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 50%; border: 1px solid ${T.border}; background: rgba(32,197,171,0.06); color: ${T.teal}; cursor: pointer; flex-shrink: 0; }
        .project-body { display: none; }
        .project-body.open { display: block; }
        .exp-header { flex-direction: column !important; align-items: flex-start !important; }
      }
    `}</style>
  );
}

// ── Navigation ─────────────────────────────────────────────────────────────
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hireBtn = (
    <Link to="/contact/"
      style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: `linear-gradient(135deg, ${T.teal}, ${T.tealL})`, color: T.bg, textDecoration: "none", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", padding: "0.5rem 1.2rem", borderRadius: 100, boxShadow: `0 4px 14px ${T.tealGlow}`, transition: "all 0.2s" }}>
      Hire Me
    </Link>
  );

  return (
    <>
      {/* Mobile backdrop */}
      {open && <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)", zIndex: 999 }} />}

      {/* Mobile drawer */}
      {open && (
        <div style={{ position: "fixed", top: 0, right: 0, bottom: 0, width: "70vw", maxWidth: 300, background: "rgba(11,20,36,0.98)", borderLeft: `1px solid ${T.border}`, zIndex: 1000, display: "flex", flexDirection: "column", alignItems: "flex-start", padding: "5rem 2.5rem", gap: "1.75rem", boxShadow: "-10px 0 30px rgba(0,0,0,0.5)" }}>
          <button onClick={() => setOpen(false)} aria-label="Close menu"
            style={{ position: "absolute", top: "1.2rem", right: "1.5rem", background: "transparent", border: "none", color: T.text, fontSize: "2.5rem", cursor: "pointer", lineHeight: 1 }}>×</button>
          <Link to="/" onClick={() => setOpen(false)} style={{ color: T.white, textDecoration: "none", fontSize: "1.2rem", fontWeight: 600 }}>Home</Link>
          {NAV_SECTIONS.map(([id, l]) => (
            <HashLink key={id} id={id} onClick={() => setOpen(false)}
              style={{ color: active === id ? T.teal : T.white, textDecoration: "none", fontSize: "1.2rem", fontWeight: 600 }}>
              {l}
            </HashLink>
          ))}
          <Link to="/contact/" onClick={() => setOpen(false)} style={{ color: T.teal, textDecoration: "none", fontSize: "1.2rem", fontWeight: 700 }}>Contact</Link>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} style={{ color: T.muted, textDecoration: "none", fontSize: "1.1rem", fontWeight: 600 }}>LinkedIn ↗</a>
        </div>
      )}

      <nav aria-label="Main navigation" style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1.1rem 5vw", background: scrolled ? "rgba(11,20,36,0.95)" : "rgba(11,20,36,0.8)", backdropFilter: "blur(14px)", borderBottom: `1px solid ${scrolled ? "rgba(32,197,171,0.18)" : T.border}`, boxShadow: scrolled ? "0 8px 30px rgba(0,0,0,0.35)" : "none", transition: "background 0.3s, border-color 0.3s, box-shadow 0.3s" }}>
        <ScrollProgress />
        <Link to="/" style={{ fontFamily: serif, fontSize: "1.3rem", color: T.teal, letterSpacing: "-0.02em", fontStyle: "italic", fontWeight: "bold", textDecoration: "none" }}>VSR.</Link>
        <ul className="desktop-nav" style={{ display: "flex", gap: "0.5rem", listStyle: "none", margin: 0, padding: 0, alignItems: "center" }}>
          {NAV_SECTIONS.map(([id, l]) => <NavLink key={id} id={id} active={pathname === "/" && active === id}>{l}</NavLink>)}
          <li style={{ marginLeft: "0.75rem" }}>{hireBtn}</li>
          <li>
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer"
              style={{ color: T.muted, textDecoration: "none", fontSize: "0.82rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginLeft: "1rem" }}>
              LinkedIn ↗
            </a>
          </li>
        </ul>
        <button className="mobile-menu-btn" onClick={() => setOpen(true)} aria-label="Open menu">☰</button>
      </nav>
    </>
  );
}

// ── Footer ─────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ textAlign: "center", padding: "2.5rem 5vw", color: T.muted, fontSize: "0.82rem", borderTop: `1px solid ${T.border}`, background: T.bgAlt }}>
      <div style={{ marginBottom: "0.75rem" }}>
        <Link to="/" style={{ color: T.teal, fontWeight: 700, fontFamily: serif, fontSize: "1.1rem", fontStyle: "italic", textDecoration: "none" }}>VSR.</Link>
      </div>
      <div style={{ marginBottom: "0.9rem" }}>© 2026 Venkata Siva Rao Bandi · Freelance Moodle Developer & LMS Specialist · Hyderabad, India</div>
      <nav aria-label="Footer" style={{ display: "flex", gap: "1.25rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "0.9rem" }}>
        <Link to="/projects/" style={{ color: T.muted, textDecoration: "none", fontSize: "0.78rem" }}>Projects</Link>
        <Link to="/plugins/" style={{ color: T.muted, textDecoration: "none", fontSize: "0.78rem" }}>Plugins</Link>
        <Link to="/contact/" style={{ color: T.muted, textDecoration: "none", fontSize: "0.78rem" }}>Contact</Link>
        <Link to="/services/moodle-development/" style={{ color: T.muted, textDecoration: "none", fontSize: "0.78rem" }}>Moodle Development</Link>
        <Link to="/services/moodle-plugin-development/" style={{ color: T.muted, textDecoration: "none", fontSize: "0.78rem" }}>Plugin Development</Link>
        <Link to="/services/iomad-development/" style={{ color: T.muted, textDecoration: "none", fontSize: "0.78rem" }}>Iomad</Link>
        <Link to="/services/lms-integration/" style={{ color: T.muted, textDecoration: "none", fontSize: "0.78rem" }}>Integrations</Link>
      </nav>
      <div style={{ display: "flex", gap: "1.25rem", justifyContent: "center", flexWrap: "wrap" }}>
        <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" style={{ color: T.muted, textDecoration: "none", fontSize: "0.78rem", fontFamily: mono }}>LinkedIn ↗</a>
        <a href={CONTACT.github} target="_blank" rel="noreferrer" style={{ color: T.muted, textDecoration: "none", fontSize: "0.78rem", fontFamily: mono }}>GitHub ↗</a>
        <a href={`mailto:${CONTACT.email}`} style={{ color: T.muted, textDecoration: "none", fontSize: "0.78rem", fontFamily: mono }}>{CONTACT.email}</a>
      </div>
    </footer>
  );
}

export default function Layout({ children }) {
  const { pathname, hash } = useLocation();

  // Scroll to top on route change; honor hash anchors on the home page
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView({ behavior: "smooth" }); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div style={{ background: T.bg, color: T.text, fontFamily: "'Syne', 'Segoe UI', sans-serif", minHeight: "100vh", overflowX: "hidden" }}>
      <GlobalStyle />
      <SeoUpdater />
      <Nav />
      <main style={{ paddingTop: "3.4rem" }}>{children}</main>
      <Footer />
      <BackToTop />
      <ChatWidget />
    </div>
  );
}

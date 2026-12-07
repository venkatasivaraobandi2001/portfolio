import { useState, useEffect, useRef } from "react";
import { T, mono } from "../theme";
import { useSpotlight } from "../hooks";

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ── Typewriter role rotation ───────────────────────────────────────────────
export function RotatingText({ words, interval = 2600 }) {
  const [index, setIndex] = useState(0);
  const [len, setLen] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion()) return;
    const word = words[index];
    let t;
    if (!deleting && len < word.length) {
      t = setTimeout(() => setLen((l) => l + 1), 55);
    } else if (!deleting && len === word.length) {
      t = setTimeout(() => setDeleting(true), interval);
    } else if (deleting && len > 0) {
      t = setTimeout(() => setLen((l) => l - 1), 28);
    } else {
      t = setTimeout(() => { setDeleting(false); setIndex((i) => (i + 1) % words.length); }, 40);
    }
    return () => clearTimeout(t);
  }, [len, deleting, index, words, interval]);

  const static_ = reduceMotion();
  return (
    <span style={{ color: T.tealL, fontFamily: mono }}>
      {static_ ? words[0] : words[index].slice(0, len)}
      {!static_ && <span style={{ animation: "caret 0.8s step-end infinite", color: T.teal, fontWeight: 300 }} aria-hidden="true">|</span>}
      <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
        {words.join(", ")}
      </span>
    </span>
  );
}

// ── Count-up stat ──────────────────────────────────────────────────────────
export function CountUp({ value, suffix = "", decimals = 0, duration = 1400 }) {
  const ref = useRef(null);
  const rm = reduceMotion();
  const [display, setDisplay] = useState(() => (typeof window === "undefined" || rm ? value : 0));

  useEffect(() => {
    if (rm) return;
    const el = ref.current;
    if (!el) return;
    let raf, start;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const tick = (ts) => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setDisplay(value * eased);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [value, duration, rm]);

  return <span ref={ref} suppressHydrationWarning>{(rm ? value : display).toFixed(decimals)}{suffix}</span>;
}

// ── Scroll progress bar (navbar top) ──────────────────────────────────────
export function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      el.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(() => { update(); raf = 0; });
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "rgba(255,255,255,0.04)", overflow: "hidden" }}>
      <div ref={ref} style={{ height: "100%", background: `linear-gradient(90deg, ${T.teal}, ${T.tealL})`, transform: "scaleX(0)", transformOrigin: "0 50%", willChange: "transform" }} />
    </div>
  );
}

// ── Skills marquee ribbon ──────────────────────────────────────────────────
export function Marquee({ items }) {
  const row = items.map((t, i) => (
    <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: "1.6rem", paddingRight: "1.6rem", fontFamily: mono, fontSize: "0.82rem", color: T.muted, whiteSpace: "nowrap" }}>
      {t} <span style={{ color: T.teal }} aria-hidden="true">✦</span>
    </span>
  ));
  return (
    <div aria-hidden="true" className="marquee" style={{ overflow: "hidden", borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}`, padding: "0.9rem 0", background: T.bgAlt, maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)" }}>
      <div className="marquee-track" style={{ display: "inline-flex", animation: "marquee 32s linear infinite" }}>
        {row}{row}
      </div>
    </div>
  );
}

// ── Magnetic hover wrapper ────────────────────────────────────────────────
export function Magnetic({ children, strength = 6 }) {
  const ref = useRef(null);
  const [t, setT] = useState({ x: 0, y: 0 });
  const enabled = typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches && !reduceMotion();
  return (
    <span ref={ref} style={{ display: "inline-block", transform: `translate(${t.x}px, ${t.y}px)`, transition: t.x || t.y ? "transform 0.08s ease-out" : "transform 0.45s cubic-bezier(0.22,1,0.36,1)" }}
      onMouseMove={enabled ? (e) => {
        const r = ref.current.getBoundingClientRect();
        setT({ x: ((e.clientX - r.left) / r.width - 0.5) * strength, y: ((e.clientY - r.top) / r.height - 0.5) * strength });
      } : undefined}
      onMouseLeave={enabled ? () => setT({ x: 0, y: 0 }) : undefined}>
      {children}
    </span>
  );
}

// ── Back to top ────────────────────────────────────────────────────────────
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion() ? "auto" : "smooth" })}
      style={{ position: "fixed", bottom: "5.5rem", right: "1.5rem", zIndex: 90, width: 44, height: 44, borderRadius: "50%", background: T.card, border: `1px solid rgba(32,197,171,0.35)`, color: T.tealL, fontSize: "1.15rem", cursor: "pointer", boxShadow: "0 8px 24px rgba(0,0,0,0.4)", opacity: show ? 1 : 0, transform: show ? "translateY(0)" : "translateY(12px)", pointerEvents: show ? "auto" : "none", transition: "opacity 0.3s, transform 0.3s" }}>
      ↑
    </button>
  );
}

// ── Spotlight wrapper (cursor-tracked glow) ───────────────────────────────
export function Spot({ children, style, className = "", ...rest }) {
  const [ref, onMove] = useSpotlight();
  return (
    <div ref={ref} className={`spot-card ${className}`} style={{ position: "relative", ...style }} onMouseMove={onMove} {...rest}>
      {children}
    </div>
  );
}

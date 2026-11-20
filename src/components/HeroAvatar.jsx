import { useState, useRef } from "react";
import { T } from "../theme";

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 3D-tilt avatar card with floating chips (adapted from the orange portfolio,
// re-themed to teal). SSR renders the static card; tilt activates client-side.
export default function HeroAvatar() {
  const ref = useRef(null);
  const [t, setT] = useState({ x: 0, y: 0 });

  const tilt = typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches && !reduceMotion();

  function move(e) {
    const r = ref.current.getBoundingClientRect();
    setT({
      x: ((e.clientX - r.left) / r.width - 0.5) * 13,
      y: -((e.clientY - r.top) / r.height - 0.5) * 13,
    });
  }

  const chips = [
    { txt: "🔥 3+ yrs Moodle", pos: { top: "9%", left: "-10%" }, d: "0s" },
    { txt: "🧩 Plugin Dev", pos: { bottom: "21%", left: "-12%" }, d: "1.1s" },
    { txt: "🌍 India → Global", pos: { top: "31%", right: "-12%" }, d: "0.5s" },
    { txt: "⚡ 24h Response", pos: { bottom: "7%", right: "-9%" }, d: "1.7s" },
  ];

  return (
    <div ref={ref}
      {...(tilt ? { onMouseMove: move, onMouseLeave: () => setT({ x: 0, y: 0 }) } : {})}
      style={{ perspective: 900, position: "relative" }}>
      <div style={{ transform: `rotateY(${t.x}deg) rotateX(${t.y}deg)`, transformStyle: "preserve-3d", transition: t.x || t.y ? "transform 0.08s ease-out" : "transform 0.5s ease", position: "relative" }}>
        {/* Glow */}
        <div style={{ position: "absolute", inset: -36, background: `radial-gradient(circle, ${T.tealGlow} 0%, transparent 65%)`, zIndex: 0 }} aria-hidden="true" />
        {/* Gradient frame */}
        <div style={{ position: "relative", zIndex: 1, padding: 5, borderRadius: 26, background: `linear-gradient(135deg, ${T.teal}, ${T.blue} 55%, ${T.tealL})`, boxShadow: "0 26px 64px rgba(0,0,0,0.55)" }}>
          <img src="/portfolio/avatar.jpg" alt="Venkata Siva Rao Bandi — Freelance Moodle Developer" width="300" height="300" loading="eager"
            style={{ display: "block", width: "clamp(200px,42vw,290px)", height: "clamp(200px,42vw,290px)", objectFit: "cover", objectPosition: "center top", borderRadius: 21 }} />
        </div>
        {/* Floating chips */}
        {chips.map((c) => (
          <div key={c.txt} aria-hidden="true"
            style={{ position: "absolute", zIndex: 2, animation: `floatY 3.8s ${c.d} ease-in-out infinite`, background: "rgba(13,26,46,0.92)", backdropFilter: "blur(8px)", border: "1px solid rgba(32,197,171,0.3)", borderRadius: 100, padding: "0.42rem 0.9rem", fontSize: "0.72rem", fontWeight: 700, color: T.text, whiteSpace: "nowrap", boxShadow: "0 10px 26px rgba(0,0,0,0.45)", ...c.pos }}>
            {c.txt}
          </div>
        ))}
      </div>
    </div>
  );
}

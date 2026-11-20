import { useState } from "react";
import { Link } from "react-router-dom";
import { T } from "../theme";
import { useSpotlight } from "../hooks";

function ServiceCard({ service }) {
  const [hov, setHov] = useState(false);
  const [spotRef, onSpot] = useSpotlight();
  return (
    <article ref={spotRef} className="spot-card" style={{ background: T.card, border: `1px solid ${hov ? "rgba(32,197,171,0.3)" : T.border}`, borderRadius: 14, padding: "1.6rem", transition: "all 0.25s", transform: hov ? "translateY(-4px)" : "translateY(0)", boxShadow: hov ? "0 10px 30px rgba(0,0,0,0.3)" : "none", display: "flex", flexDirection: "column", position: "relative", overflow: "hidden" }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} onMouseMove={onSpot}>
      <div style={{ fontSize: "1.8rem", marginBottom: "0.7rem" }} aria-hidden="true">{service.icon}</div>
      <h3 style={{ fontWeight: 700, color: hov ? T.tealL : T.text, fontSize: "0.95rem", marginBottom: "0.5rem", transition: "color 0.2s", margin: "0 0 0.5rem" }}>{service.title}</h3>
      <p style={{ color: T.muted, fontSize: "0.84rem", lineHeight: 1.65, margin: "0 0 0.9rem", flex: 1 }}>{service.desc}</p>
      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1.1rem", display: "flex", flexDirection: "column", gap: "0.35rem" }}>
        {service.caps.map((c) => (
          <li key={c} style={{ fontSize: "0.78rem", color: T.muted, display: "flex", gap: "0.45rem" }}>
            <span style={{ color: T.teal }} aria-hidden="true">▸</span>{c}
          </li>
        ))}
      </ul>
      <Link to={`/services/${service.slug}/`}
        style={{ color: T.tealL, fontSize: "0.8rem", fontWeight: 700, textDecoration: "none", letterSpacing: "0.04em" }}>
        Learn more & enquire →
      </Link>
    </article>
  );
}

export default function ServiceCards({ services }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "1.25rem" }}>
      {services.map((s) => <ServiceCard key={s.title} service={s} />)}
    </div>
  );
}

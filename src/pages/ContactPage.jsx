import { T } from "../theme";
import { CONTACT } from "../data";
import { Reveal, SectionLabel, ContactChip } from "../components/ui";
import EnquiryForm from "../components/EnquiryForm";

export default function ContactPage() {
  return (
    <section style={{ padding: "4rem 8vw 6rem", maxWidth: 1100, margin: "0 auto" }}>
      <SectionLabel>Contact</SectionLabel>
      <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(2rem,4vw,3rem)", color: T.white, letterSpacing: "-0.02em", marginBottom: "0.75rem", fontWeight: 600 }}>
        Hire a Moodle developer
      </h1>
      <p style={{ color: T.muted, fontSize: "0.95rem", marginBottom: "3rem", maxWidth: 640, lineHeight: 1.75 }}>
        Tell me about your project — plugin development, Iomad customization, integrations, upgrades or ongoing support. I reply to every genuine enquiry within 24 hours.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2.5rem", alignItems: "start" }}>
        <Reveal>
          <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 20, padding: "2.5rem" }}>
            <h2 style={{ color: T.text, fontSize: "1.1rem", marginTop: 0, marginBottom: "1.5rem", fontWeight: 700 }}>Project enquiry</h2>
            <EnquiryForm />
          </div>
        </Reveal>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <Reveal delay={0.05}>
            <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 14, padding: "1.5rem" }}>
              <h2 style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.teal, margin: "0 0 0.9rem" }}>Direct contact</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                <ContactChip href={`mailto:${CONTACT.email}`} label={CONTACT.email} />
                <ContactChip href={CONTACT.phoneHref} label={CONTACT.phone} />
                <ContactChip href={CONTACT.linkedin} label="LinkedIn ↗" external />
                <ContactChip href={CONTACT.github} label="GitHub ↗" external />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 14, padding: "1.5rem" }}>
              <h2 style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.teal, margin: "0 0 0.9rem" }}>Good to know</h2>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.6rem", color: T.muted, fontSize: "0.88rem", lineHeight: 1.6 }}>
                <li>⚡ Response within 24 hours (2 hours for urgent issues)</li>
                <li>🌍 Working with clients in India & internationally</li>
                <li>🔒 NDA-friendly — client code and data stay confidential</li>
                <li>💬 English & Telugu</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

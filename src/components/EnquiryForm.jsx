import { useState, useEffect, useRef } from "react";
import { T, serif } from "../theme";
import { CONTACT } from "../data";

// Posts to an existing Google Forms backend (no-cors; entries map to form fields).
const GFORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSc87jMTMfhBkEWiiIpf9Fnqw8TObpLMKpGetVqp42diQ78jGA/formResponse";

const SERVICES = [
  "Custom Moodle Plugin Development",
  "Moodle Installation & Deployment",
  "Moodle LMS Customization & Branding",
  "Moodle Version Upgrade",
  "Iomad Multi-Tenant Development",
  "REST API / Third-Party Integration",
  "SCORM / xAPI Integration",
  "Custom Reporting & Analytics",
  "Maintenance, Debugging & Fixes",
  "Consulting / Code Review",
  "Other",
];
const TIMELINES = ["Urgent (< 1 week)", "Short term (1–4 weeks)", "Medium term (1–3 months)", "Long term (3+ months)", "Not sure yet"];
const BUDGETS = ["Below ₹10,000", "₹10,000 – ₹50,000", "₹50,000 – ₹1,00,000", "Above ₹1,00,000", "Open to discussion"];
const COUNTRIES = ["India", "United States", "United Kingdom", "UAE", "Australia", "Canada", "Germany", "Singapore", "South Africa", "Other"];
const SOURCES = ["Google Search", "LinkedIn", "GitHub", "Referral", "Portfolio Website", "Upwork", "Other"];

const inputStyle = {
  width: "100%", boxSizing: "border-box", background: "rgba(255,255,255,0.04)",
  border: `1px solid ${T.border}`, borderRadius: 10, padding: "0.75rem 1rem",
  color: T.text, fontSize: "0.88rem", fontFamily: "inherit", outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s",
};
const labelStyle = {
  display: "block", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.1em",
  textTransform: "uppercase", color: T.muted, marginBottom: "0.45rem",
};

function Field({ label, required, children, htmlFor }) {
  return (
    <div>
      <label htmlFor={htmlFor} style={labelStyle}>{label}{required && <span style={{ color: T.teal }}> *</span>}</label>
      {children}
    </div>
  );
}

export default function EnquiryForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", country: "", services: [], description: "", timeline: "", budget: "", source: "", notes: "", website: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const mountedAt = useRef(0);
  useEffect(() => { mountedAt.current = Date.now(); }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const focus = (e) => { e.target.style.borderColor = T.teal; e.target.style.boxShadow = `0 0 0 3px ${T.tealGlow}`; };
  const blur = (e) => { e.target.style.borderColor = T.border; e.target.style.boxShadow = "none"; };

  async function submit(e) {
    e.preventDefault();
    // Spam guards: honeypot field and minimum time-to-submit
    if (form.website) { setStatus("done"); return; }
    if (Date.now() - mountedAt.current < 3000) { setStatus("error"); return; }

    setStatus("sending");
    const body = new URLSearchParams({
      "entry.1916418618": form.name,
      "entry.2023174291": form.email,
      "entry.1211009064": form.phone,
      "entry.664770451": form.company,
      "entry.2106385816": form.description,
      "entry.92904849": form.timeline,
      "entry.1380096618": form.budget,
      "entry.646741671": form.source,
      "entry.1902043504": `Country: ${form.country || "—"}${form.notes ? `\nNotes: ${form.notes}` : ""}`,
    });
    form.services.forEach((s) => body.append("entry.1624066269", s));
    try {
      await fetch(GFORM_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") return (
    <div style={{ textAlign: "center", padding: "3.5rem 1.5rem", background: "rgba(32,197,171,0.05)", border: "1px solid rgba(32,197,171,0.25)", borderRadius: 14 }}>
      <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(32,197,171,0.12)", border: `2px solid ${T.teal}`, display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: "1.1rem" }}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={T.teal} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <div style={{ fontFamily: serif, fontSize: "1.5rem", color: T.white, marginBottom: "0.5rem" }}>Request sent!</div>
      <p style={{ color: T.muted, fontSize: "0.9rem", marginBottom: "1.5rem" }}>Thanks for reaching out — I'll get back to you within 24 hours.</p>
      <button onClick={() => { setStatus("idle"); mountedAt.current = Date.now(); setForm({ name: "", email: "", phone: "", company: "", country: "", services: [], description: "", timeline: "", budget: "", source: "", notes: "", website: "" }); }}
        style={{ background: "transparent", border: "1px solid rgba(32,197,171,0.4)", color: T.tealL, borderRadius: 100, padding: "0.5rem 1.4rem", fontSize: "0.82rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
        Send another request
      </button>
    </div>
  );

  return (
    <form onSubmit={submit} style={{ display: "grid", gap: "1.25rem" }} noValidate={false}>
      {/* Honeypot — hidden from humans, catches bots */}
      <div style={{ position: "absolute", left: "-9999px", height: 0, overflow: "hidden" }} aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "1rem" }}>
        <Field label="Full Name" required htmlFor="f-name">
          <input id="f-name" required value={form.name} onChange={set("name")} onFocus={focus} onBlur={blur} placeholder="Your name" style={inputStyle} />
        </Field>
        <Field label="Email Address" required htmlFor="f-email">
          <input id="f-email" required type="email" value={form.email} onChange={set("email")} onFocus={focus} onBlur={blur} placeholder="you@example.com" style={inputStyle} />
        </Field>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "1rem" }}>
        <Field label="Company / Organization" htmlFor="f-company">
          <input id="f-company" value={form.company} onChange={set("company")} onFocus={focus} onBlur={blur} placeholder="Optional" style={inputStyle} />
        </Field>
        <Field label="Country" htmlFor="f-country">
          <select id="f-country" value={form.country} onChange={set("country")} onFocus={focus} onBlur={blur}
            style={{ ...inputStyle, appearance: "none", cursor: "pointer", backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2393A4B8' stroke-width='2.5'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 0.9rem center", paddingRight: "2.4rem", color: form.country ? T.text : T.muted }}>
            <option value="" style={{ background: T.card }}>Select…</option>
            {COUNTRIES.map((o) => <option key={o} value={o} style={{ background: T.card }}>{o}</option>)}
          </select>
        </Field>
      </div>

      <Field label="Service Required — select all that apply" required>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          {SERVICES.map((s) => {
            const on = form.services.includes(s);
            return (
              <button type="button" key={s} aria-pressed={on}
                onClick={() => setForm((f) => ({ ...f, services: on ? f.services.filter((x) => x !== s) : [...f.services, s] }))}
                style={{ background: on ? "rgba(32,197,171,0.15)" : "rgba(255,255,255,0.04)", border: `1px solid ${on ? "rgba(32,197,171,0.55)" : T.border}`, color: on ? T.tealL : T.muted, borderRadius: 100, padding: "0.4rem 0.95rem", fontSize: "0.8rem", fontWeight: on ? 700 : 500, cursor: "pointer", transition: "all 0.15s", fontFamily: "inherit" }}>
                {on ? "✓ " : ""}{s}
              </button>
            );
          })}
        </div>
      </Field>

      <Field label="Project Description" required htmlFor="f-desc">
        <textarea id="f-desc" required rows={4} value={form.description} onChange={set("description")} onFocus={focus} onBlur={blur} placeholder="Tell me about your project — goals, current setup, what you need built…" style={{ ...inputStyle, resize: "vertical", minHeight: 100 }} />
      </Field>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: "1rem" }}>
        {[
          { label: "Expected Timeline", key: "timeline", opts: TIMELINES },
          { label: "Budget Range", key: "budget", opts: BUDGETS },
          { label: "How did you find me?", key: "source", opts: SOURCES },
        ].map(({ label, key, opts }) => (
          <Field key={key} label={label} htmlFor={`f-${key}`}>
            <select id={`f-${key}`} value={form[key]} onChange={set(key)} onFocus={focus} onBlur={blur}
              style={{ ...inputStyle, appearance: "none", cursor: "pointer", backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2393A4B8' stroke-width='2.5'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 0.9rem center", paddingRight: "2.4rem", color: form[key] ? T.text : T.muted }}>
              <option value="" style={{ background: T.card }}>Select…</option>
              {opts.map((o) => <option key={o} value={o} style={{ background: T.card }}>{o}</option>)}
            </select>
          </Field>
        ))}
      </div>

      <Field label="Phone (optional)" htmlFor="f-phone">
        <input id="f-phone" type="tel" value={form.phone} onChange={set("phone")} onFocus={focus} onBlur={blur} placeholder="+91 …" style={inputStyle} />
      </Field>

      {status === "error" && (
        <div role="alert" style={{ color: "#F87171", fontSize: "0.85rem", background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.25)", borderRadius: 10, padding: "0.7rem 1rem" }}>
          Something went wrong — please try again or <a href={`mailto:${CONTACT.email}`} style={{ color: T.tealL }}>email me directly</a>.
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
        <button type="submit" disabled={status === "sending" || form.services.length === 0}
          style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: `linear-gradient(135deg, ${T.teal}, ${T.tealL})`, color: T.bg, border: "none", borderRadius: 10, padding: "0.9rem 2.2rem", fontSize: "0.9rem", fontWeight: 700, letterSpacing: "0.04em", cursor: status === "sending" ? "wait" : "pointer", opacity: status === "sending" || form.services.length === 0 ? 0.55 : 1, transition: "all 0.2s", fontFamily: "inherit", boxShadow: `0 4px 18px ${T.tealGlow}` }}>
          {status === "sending" ? (
            <><span style={{ width: 13, height: 13, border: "2px solid currentColor", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.7s linear infinite", display: "inline-block" }} />Sending…</>
          ) : (
            <>Submit Request <span style={{ fontWeight: 400 }}>→</span></>
          )}
        </button>
        <span style={{ color: T.muted, fontSize: "0.78rem" }}>Responses go straight to my inbox.</span>
      </div>
    </form>
  );
}

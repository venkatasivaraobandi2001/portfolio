import { useState, useRef, useEffect, lazy, Suspense } from "react";
import { T, mono } from "../theme";
import { ask, SUGGESTED } from "../chatbot";

// Deep Chat is ~200KB — lazy-loaded only when the panel first opens.
const DeepChat = lazy(() => import("deep-chat-react").then((m) => ({ default: m.DeepChat })));

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function toHtml(res) {
  const body = esc(res.reply).replace(/\n/g, "<br/>");
  if (!res.links?.length) return body;
  const chips = res.links
    .map((l) => {
      const url = l.to ? `/portfolio${l.to}` : l.href;
      return `<a href="${url}" style="display:inline-block;margin:6px 6px 0 0;padding:4px 12px;font-size:12px;font-weight:600;color:#37D6BE;background:rgba(32,197,171,0.08);border:1px solid rgba(32,197,171,0.3);border-radius:100px;text-decoration:none">${esc(l.label)} →</a>`;
    })
    .join("");
  return `${body}<div>${chips}</div>`;
}

const GREETING =
  "Hi! I'm Venkat's assistant 👋 Ask me about his Moodle projects, plugins, services, or how to hire him.";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const deepRef = useRef(null);

  useEffect(() => {
    const escKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", escKey);
    return () => window.removeEventListener("keydown", escKey);
  }, []);

  const handler = async (body, signals) => {
    try {
      const q = body.messages?.[body.messages.length - 1]?.text || "";
      const res = await ask(q);
      await signals.onResponse({ html: toHtml(res) });
    } catch {
      await signals.onResponse({ error: "Something went wrong — please try again or use the contact page." });
    }
  };

  const suggest = (text) => deepRef.current?.submitUserMessage?.({ text });

  return (
    <>
      {open && (
        <div role="dialog" aria-label="Chat assistant" className="chat-panel"
          style={{ position: "fixed", bottom: 84, right: 20, zIndex: 999, width: 380, maxWidth: "calc(100vw - 32px)", height: 540, maxHeight: "calc(100dvh - 110px)", background: T.bg, border: "1px solid rgba(32,197,171,0.28)", borderRadius: 20, display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "0 28px 80px rgba(0,0,0,0.65), 0 0 0 1px rgba(32,197,171,0.08)", animation: "fadeUp 0.25s ease both" }}>
          {/* Header */}
          <div style={{ padding: "0.8rem 1rem", borderBottom: `1px solid ${T.border}`, background: "linear-gradient(135deg, rgba(32,197,171,0.12), transparent)", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
              <img src="/portfolio/avatar.jpg" alt="" width="34" height="34" style={{ borderRadius: "50%", border: `2px solid rgba(32,197,171,0.4)`, objectFit: "cover" }} />
              <div>
                <div style={{ color: T.white, fontSize: "0.88rem", fontWeight: 700 }}>Ask about Venkat</div>
                <div style={{ color: T.tealL, fontSize: "0.66rem", fontFamily: mono, display: "flex", alignItems: "center", gap: "0.35rem" }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: T.teal, animation: "pulse 2s infinite", display: "inline-block" }} />
                  portfolio assistant · online
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat"
              style={{ background: "rgba(255,255,255,0.05)", border: `1px solid ${T.border}`, borderRadius: "50%", width: 30, height: 30, color: T.muted, fontSize: "1rem", cursor: "pointer", lineHeight: 1 }}>×</button>
          </div>

          {/* Suggestion chips */}
          <div style={{ display: "flex", gap: "0.4rem", padding: "0.55rem 0.85rem", overflowX: "auto", borderBottom: `1px solid ${T.border}`, flexShrink: 0, scrollbarWidth: "none" }}>
            {SUGGESTED.map((s) => (
              <button key={s} onClick={() => suggest(s)}
                style={{ flexShrink: 0, fontSize: "0.72rem", color: T.text, background: "rgba(255,255,255,0.04)", border: `1px solid ${T.border}`, borderRadius: 100, padding: "0.32rem 0.75rem", cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s", whiteSpace: "nowrap" }}
                onMouseEnter={(e) => { e.target.style.borderColor = "rgba(32,197,171,0.45)"; e.target.style.color = T.tealL; }}
                onMouseLeave={(e) => { e.target.style.borderColor = T.border; e.target.style.color = T.text; }}>
                {s}
              </button>
            ))}
          </div>

          {/* Deep Chat */}
          <div style={{ flex: 1, minHeight: 0, position: "relative" }}>
            <Suspense fallback={
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: T.muted, fontSize: "0.85rem", gap: "0.5rem" }}>
                <span style={{ width: 14, height: 14, border: `2px solid ${T.teal}`, borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
                Loading assistant…
              </div>
            }>
              <DeepChat
                ref={deepRef}
                style={{ width: "100%", height: "100%", borderRadius: 0, border: "none", fontFamily: "'Syne', 'Segoe UI', sans-serif", fontSize: "0.83rem" }}
                connect={{ handler }}
                introMessage={{ html: esc(GREETING) }}
                chatStyle={{ backgroundColor: "#0B1424" }}
                messageStyles={{
                  default: {
                    user: { bubble: { backgroundColor: "#20C5AB", color: "#0B1424" } },
                    ai: { bubble: { backgroundColor: "#111F32", color: "#E8EEF5", border: "1px solid rgba(255,255,255,0.07)" } },
                  },
                }}
                avatars={{
                  ai: { src: "/portfolio/avatar.jpg", styles: { avatar: { width: "28px", height: "28px" } } },
                }}
                names={{ ai: { text: "Venkat's Assistant", style: { color: "#93A4B8", fontSize: "0.68rem" } } }}
                textInput={{
                  placeholder: { text: "Ask about projects, plugins, services…" },
                  styles: {
                    text: { color: "#E8EEF5" },
                    container: { backgroundColor: "#111F32", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px" },
                    focus: { border: "1px solid rgba(32,197,171,0.5)" },
                  },
                  characterLimit: 300,
                }}
                submitButtonStyles={{
                  submit: {
                    svg: { styles: { default: { filter: "brightness(0) saturate(100%) invert(70%) sepia(60%) saturate(400%) hue-rotate(120deg)" } } },
                    container: { default: { backgroundColor: "#20C5AB" } },
                  },
                }}
                auxiliaryStyle="::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-thumb { background: rgba(32,197,171,0.3); border-radius: 3px; }"
              />
            </Suspense>
          </div>
        </div>
      )}

      {/* FAB */}
      <button onClick={() => setOpen((o) => !o)} aria-label={open ? "Close chat assistant" : "Open chat assistant"}
        style={{ position: "fixed", bottom: 20, right: 20, zIndex: 1000, width: 56, height: 56, borderRadius: "50%", border: `1px solid rgba(32,197,171,0.4)`, background: open ? T.card : `linear-gradient(135deg, ${T.teal}, ${T.tealL})`, color: open ? T.tealL : "#0B1424", fontSize: "1.35rem", cursor: "pointer", boxShadow: `0 10px 32px ${T.tealGlow}, 0 4px 12px rgba(0,0,0,0.5)`, transition: "transform 0.2s", animation: open ? "none" : "floatY 3.8s ease-in-out infinite" }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}>
        {open ? "×" : "💬"}
      </button>
    </>
  );
}

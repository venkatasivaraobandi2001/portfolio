import { CONTACT, skills, projects, experience, services, plugins } from "./data.js";

// Optional remote endpoint — set this later to route questions through an LLM
// proxy (e.g. a Cloudflare Worker). The widget calls ask() either way.
export const CHATBOT_ENDPOINT = undefined;

const pluginTotal =
  plugins.local.length + plugins.blocks.length + plugins.mods.length + plugins.themes.length;
const currentRole = experience.find((e) => e.current !== false && /present/i.test(e.period)) || experience[0];
const verifiedCount = [...plugins.local, ...plugins.blocks].filter((p) => p.verified).length;

const norm = (q) => ` ${q.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ")} `;
const has = (q, ...words) => words.filter((w) => q.includes(` ${w} `) || q.includes(w)).length;

const projectIntent = (q) =>
  projects.find((p) => {
    const key = p.name.toLowerCase().split(/[\s–-]/)[0];
    return key.length > 3 && q.includes(key);
  });

const INTENTS = [
  {
    id: "greeting",
    test: (q) => /^\s*(hi|hello|hey|hii+|yo|good (morning|afternoon|evening)|namaste)\b/.test(q),
    answer: () => ({
      reply: "Hello! I'm Venkat's assistant. Ask me about his Moodle projects, plugins, services, experience, or how to hire him.",
    }),
  },
  {
    id: "project-detail",
    test: (q) => !!projectIntent(q),
    answer: (q) => {
      const p = projectIntent(q);
      return {
        reply: `${p.name} (${p.period}) — built with ${p.stack.join(", ")}.\n\n` +
          p.points.slice(0, 3).map((pt) => `• ${pt}`).join("\n"),
        links: [{ label: "All projects", to: "/projects/" }],
      };
    },
  },
  {
    id: "projects",
    test: (q) => has(q, "project", "portfolio", "built", "clients", "case stud") >= 1 && !has(q, "plugin", "iomad", "skill"),
    answer: () => ({
      reply: `Venkat has delivered ${projects.length} LMS projects:\n\n` +
        projects.map((p) => `• ${p.name} — ${p.stack.slice(0, 3).join(", ")} (${p.period})`).join("\n") +
        "\n\nAsk about any project by name for details.",
      links: [{ label: "View projects", to: "/projects/" }],
    }),
  },
  {
    id: "plugins",
    test: (q) => has(q, "plugin", "block", "report plugin", "custom code", "extension") >= 1,
    answer: () => ({
      reply:
        `He's built ${pluginTotal} custom Moodle components across live client sites:\n\n` +
        `• ${plugins.local.length} local plugins — dashboards, bulk enrolment, cron jobs, Iomad reports, custom APIs, SCORM/xAPI tracking\n` +
        `• ${plugins.blocks.length} blocks — analytics, progress charts, learner widgets\n` +
        `• ${plugins.mods.length} activity modules — vocabulary, payment-gated activities\n` +
        `• ${plugins.themes.length} custom theme\n\n` +
        `${verifiedCount} carry an author tag in the source.`,
      links: [{ label: "Browse all plugins", to: "/plugins/" }],
    }),
  },
  {
    id: "services",
    test: (q) => has(q, "service", "offer", "do you do", "what can you", "help with", "upgrade", "install", "maintain") >= 1,
    answer: () => ({
      reply: "He offers:\n\n" + services.map((s) => `• ${s.title}`).join("\n"),
      links: [{ label: "Enquire now", to: "/contact/" }],
    }),
  },
  {
    id: "pricing",
    test: (q) => has(q, "price", "cost", "budget", "charge", "rate", "fee", "much", "quote") >= 1,
    answer: () => ({
      reply:
        "Pricing depends on scope — a small plugin fix vs a full LMS build are very different. Share your requirements through the enquiry form (budget field optional) and you'll get a quote within 24 hours.",
      links: [{ label: "Get a quote", to: "/contact/" }],
    }),
  },
  {
    id: "hire",
    test: (q) => has(q, "hire", "enquire", "start", "work with", "freelance", "engage", "onboard") >= 1 && !has(q, "iomad", "moodle", "scorm", "xapi", "plugin", "skill", "php", "mysql", "react"),
    answer: () => ({
      reply:
        "Easy — use the enquiry form on the contact page to describe your project. He typically responds within 24 hours. You can also email or connect on LinkedIn directly.",
      links: [
        { label: "Enquiry form", to: "/contact/" },
        { label: "LinkedIn", href: CONTACT.linkedin },
      ],
    }),
  },
  {
    id: "experience",
    test: (q) => has(q, "experience", "career", "worked", "job", "company", "background", "how long", "years") >= 1,
    answer: () => ({
      reply:
        `He currently works as ${currentRole.role} at ${currentRole.company} (${currentRole.period}).\n\n` +
        experience.map((e) => `• ${e.role} — ${e.company} (${e.period})`).join("\n"),
    }),
  },
  {
    id: "skills",
    test: (q) => has(q, "skill", "tech", "stack", "know", "php", "mysql", "react", "javascript", "moodle", "iomad", "scorm", "xapi") >= 1,
    answer: (q) => {
      if (has(q, "iomad")) {
        return {
          reply:
            "Yes — he deployed and customized Iomad for Bank of Uganda's multi-tenant B2B LMS: isolated per-department reporting, tenant-specific report plugins, and automated cron tasks. He's also built Iomad-scoped plugins like Time Spent On Courses and Department Cron.",
          links: [{ label: "Iomad service", to: "/services/iomad-development/" }],
        };
      }
      if (has(q, "scorm", "xapi")) {
        return {
          reply:
            "SCORM & xAPI are core strengths — he modified SCORM module behavior via a local plugin to capture custom xAPI statements (Winwork), built SCORM attempt tracking reports, and integrated Tin Can for time-spent analytics (Galgano).",
        };
      }
      return {
        reply:
          "His stack covers:\n\n" +
          skills.map((s) => `• ${s.title}: ${s.tags.slice(0, 5).join(", ")}`).join("\n"),
      };
    },
  },
  {
    id: "resume",
    test: (q) => has(q, "resume", "cv") >= 1,
    answer: () => ({
      reply: "You can download his resume here.",
      links: [{ label: "Download resume (PDF)", href: CONTACT.resume }],
    }),
  },
  {
    id: "contact",
    test: (q) => has(q, "contact", "email", "phone", "reach", "call", "whatsapp", "linkedin", "github") >= 1,
    answer: () => ({
      reply: `You can reach him at:\n\n• Email: ${CONTACT.email}\n• Phone: ${CONTACT.phone}\n• LinkedIn: linkedin.com/in/venkata-sivarao-bandi-051ab3264`,
      links: [
        { label: "Email", href: `mailto:${CONTACT.email}` },
        { label: "LinkedIn", href: CONTACT.linkedin },
      ],
    }),
  },
  {
    id: "availability",
    test: (q) => has(q, "available", "availability", "free", "open", "response", "timezone", "ist", "when") >= 1,
    answer: () => ({
      reply:
        `He's open for freelance projects and typically responds within 24 hours. Based in ${CONTACT.location} (IST) — comfortable working with both Indian and international clients remotely.`,
      links: [{ label: "Start a project", to: "/contact/" }],
    }),
  },
  {
    id: "location",
    test: (q) => has(q, "where", "location", "based", "india", "city", "hyderabad") >= 1,
    answer: () => ({
      reply: `He's based in ${CONTACT.location} (IST timezone) and works remotely with clients worldwide.`,
    }),
  },
  {
    id: "thanks",
    test: (q) => has(q, "thank", "thanks", "great", "nice", "cool", "awesome") >= 1,
    answer: () => ({
      reply: "Glad I could help! If you'd like to discuss a project, the enquiry form is the fastest way to reach Venkat.",
      links: [{ label: "Contact", to: "/contact/" }],
    }),
  },
];

export const SUGGESTED = [
  "What projects have you built?",
  "Show me your plugins",
  "What services do you offer?",
  "How can I hire you?",
  "Tell me about your experience",
  "Do you work with Iomad?",
];

const FALLBACK = {
  reply:
    "I can only answer questions about Venkat's work — his projects, Moodle plugins, services, experience, and how to hire him. Try one of the suggestions, or ask something like \"what did he build for Bank of Uganda?\".",
  links: [{ label: "Enquiry form", to: "/contact/" }],
};

export async function ask(text) {
  const q = norm(text || "");

  if (CHATBOT_ENDPOINT) {
    try {
      const res = await fetch(CHATBOT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text }),
      });
      if (res.ok) return await res.json();
    } catch {
      return { reply: "The assistant is temporarily unavailable — please try the contact page instead.", links: [{ label: "Contact", to: "/contact/" }] };
    }
  }

  const hit = INTENTS.find((i) => i.test(q));
  return hit ? hit.answer(q) : FALLBACK;
}

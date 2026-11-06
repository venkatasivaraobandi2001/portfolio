// ── Portfolio content ─────────────────────────────────────────────────────
export const CONTACT = {
  email: "venkatasivaraobandi2001@gmail.com",
  phone: "+91 8790546037",
  phoneHref: "tel:+918790546037",
  linkedin: "https://linkedin.com/in/venkata-sivarao-bandi-051ab3264",
  github: "https://github.com/venkatasivaraobandi2001",
  resume: "/portfolio/Venkata_Siva_Rao_Bandi_Moodle_Developer_3Years.pdf",
  location: "Hyderabad, India",
};

export const skills = [
  {
    title: "LMS Development",
    tags: ["Moodle 3.x / 4.x / 5.0", "Iomad", "Local Plugins", "Block Plugins", "Report Plugins", "Module Plugins", "LMS Administration", "Course Management", "Role-based Dashboards", "Quiz Customization"],
  },
  {
    title: "Backend",
    tags: ["PHP", "Core PHP", "MySQL", "MariaDB", "PostgreSQL", "REST APIs", "AJAX"],
  },
  {
    title: "Frontend",
    tags: ["JavaScript ES6+", "HTML5", "CSS3", "Bootstrap", "jQuery", "React"],
  },
  {
    title: "LMS / E-Learning",
    tags: ["SCORM", "xAPI (Tin Can)", "Course Completion", "Proctoring", "Custom Reporting", "User Management", "Time Spent Tracking", "Edma Theme"],
  },
  {
    title: "Integrations",
    tags: ["Payment Gateways", "Zoom", "SSO (SAML)", "OAuth", "WHMCS API", "External APIs"],
  },
  {
    title: "Infrastructure & Tools",
    tags: ["Linux", "Apache", "Nginx", "PHP-FPM", "Server Configuration", "Cron Jobs", "Git / GitHub", "Log Analysis"],
  },
];

export const projects = [
  {
    name: "Winwork LMS",
    period: "Dec 2023 – Mar 2024",
    stack: ["Moodle", "PHP", "SCORM", "xAPI"],
    points: [
      "Modified core SCORM module behavior via a local plugin to capture and display custom xAPI statements.",
      "Designed a custom report providing detailed SCORM attempt tracking and completion statuses for instructors.",
    ],
  },
  {
    name: "Mazenet LMS",
    period: "Jan 2024 – May 2025",
    stack: ["Moodle", "PHP", "MySQL", "Bootstrap", "React"],
    points: [
      "Developed custom Moodle Web Service APIs to connect the Moodle backend with a React-based frontend application.",
      "Built APIs covering courses, enrollments, quizzes, assignments, progress tracking, and file submissions.",
      "Enforced secure token-based authentication and role-based access control across all API endpoints.",
    ],
  },
  {
    name: "Corecard LMS",
    period: "May 2024 – Sep 2024",
    stack: ["Moodle 4.3", "PHP", "PostgreSQL"],
    points: [
      "Directed end-to-end upgrade and architectural overhaul from Moodle 3.11 to 4.3, covering full site revamp, theme modernization, and menu restructuring aligned to Moodle 4.x UX standards.",
      "Implemented CSV-based bulk user creation with custom L1 and L2 manager assignments.",
      "Developed bulk course enrollment and unenrollment workflows via CSV uploads.",
      "Built site-wide training reports and automated email notifications for enrollment, unenrollment, and course completion events.",
    ],
  },
  {
    name: "Bank of Uganda – LMS",
    period: "Oct 2024 – Feb 2025",
    stack: ["Moodle", "IOMAD", "PHP", "MariaDB"],
    points: [
      "Deployed and customized IOMAD for a multi-tenant B2B architecture, enabling isolated reporting and branding per department.",
      "Constructed a complex local plugin for tenant-specific report generation, handling IOMAD company-based data separation.",
      "Configured automated cron tasks for nightly report generation and enrollment reminder notifications.",
    ],
  },
  {
    name: "Galgano LMS – Time Spent Reporting",
    period: "May 2025 – Aug 2025",
    stack: ["Moodle", "PHP", "MySQL", "xAPI"],
    points: [
      "Integrated and extended the Course Dedication Block plugin to capture accurate time-spent data across all courses and activities.",
      "Built a custom reporting module delivering course-wise and activity-wise time-spent analytics for administrators and trainers.",
      "Developed Moodle scheduled tasks (cron-based) to automatically aggregate and store time-spent data daily.",
      "Recovered and backfilled all historical time-spent records by iterating scheduled tasks manually, then switched to full automation.",
      "Integrated xAPI (Tin Can) to capture standardized learning statements, enriching reporting data.",
    ],
  },
  {
    name: "Eyhost – Hosting Management Portal",
    period: "Sep 2025 – Dec 2025",
    stack: ["Core PHP", "WHMCS API", "MySQL"],
    points: [
      "Developed a hosting management portal using Core PHP, handling end-to-end administration features for the platform.",
      "Built and integrated WHMCS API to manage cart operations, order processing, and client billing workflows.",
      "Implemented admin panel functionalities including user management, product configuration, and service provisioning.",
      "Ensured secure and seamless communication between the frontend portal and the WHMCS billing system through API-based integration.",
    ],
  },
  {
    name: "Wordludo LMS",
    period: "Dec 2025 – Jan 2026",
    stack: ["Moodle 5.0", "PHP", "Edma Theme"],
    points: [
      "Led Moodle 5.0 customization using the Edma theme across all LMS pages including course landing pages, login pages, and site branding.",
      "Enhanced the learner UI by customizing Moodle blocks and interface components for a modern, intuitive experience.",
    ],
  },
  {
    name: "Siddhanth LMS",
    period: "Feb 2026 – May 2026",
    stack: ["Moodle", "PHP", "MySQL"],
    points: [
      "Developed role-based custom dashboards for Admin, Teacher, Non-Editing Teacher, and Student roles — each tailored with contextually relevant data, quick actions, and navigation.",
      "Implemented core quiz customizations including automatic redirection to a Feedback activity upon quiz submission for a seamless post-assessment flow.",
      "Built a custom feedback completion handler triggering a branded confirmation popup with a 3-second auto-logout timer and a manual logout button — enhancing exam session security.",
    ],
  },
];

export const experience = [
  {
    company: "Moodle India",
    role: "Moodle Developer",
    period: "Jun 2026 – Present",
    points: [
      "Working as a Moodle Developer at Moodle India, the official Moodle partner in India.",
      "Contributing to enterprise-level Moodle implementations, custom plugin development, and LMS solutions for clients across diverse sectors.",
    ],
  },
  {
    company: "Hansetech Soft Solutions Pvt. Ltd",
    role: "Junior Moodle Developer",
    period: "Dec 2023 – May 2026",
    points: [
      "Designed and maintained custom Moodle plugins (local, blocks, reports) and child themes for multiple enterprise clients, directly addressing unique business logic.",
      "Integrated third-party systems via Moodle APIs and web services — including Zoom, payment gateways, and external SSO authentication providers.",
      "Enhanced a custom local plugin for proctoring with video and audio monitoring capabilities to ensure remote exam integrity.",
      "Executed end-to-end Moodle version upgrades (3.11 → 4.3 → 5.0) for live production sites, achieving zero data loss and minimal downtime.",
      "Created performance-optimized SQL-based reports for administrators and trainers, delivering actionable insights on user completion and SCORM activity.",
      "Diagnosed and resolved complex Moodle issues through server log analysis (Apache, PHP) and database-level debugging.",
      "Configured and managed cron jobs for automated nightly reports, enrollment reminders, and system backups.",
    ],
  },
  {
    company: "Hansetech Soft Solutions Pvt. Ltd",
    role: "Moodle Trainee",
    period: "June 2023 – Dec 2023",
    points: [
      "Learned Moodle architecture, plugin structure, and core LMS concepts under senior developer mentorship.",
      "Assisted in theme customization, basic plugin development, and platform configuration for live client sites.",
      "Gained practical experience with PHP, MySQL, and Moodle web service APIs in a production environment.",
      "Supported the team in debugging, server log analysis, and cron job configuration.",
    ],
  },
];

export const services = [
  {
    icon: "🧩",
    slug: "moodle-plugin-development",
    title: "Custom Moodle Plugin Development",
    desc: "Local, block, report and module plugins built around your exact business logic — from enrolment automation to custom dashboards.",
    caps: ["Local / block / report plugins", "Scheduled tasks & cron", "Role-based dashboards"],
  },
  {
    icon: "🏢",
    slug: "iomad-development",
    title: "Iomad LMS Development",
    desc: "Multi-tenant IOMAD setups for B2B training — isolated companies, per-tenant branding, managers and reporting.",
    caps: ["Multi-tenant architecture", "Company-based data separation", "Tenant-specific reports"],
  },
  {
    icon: "🔗",
    slug: "lms-integration",
    title: "Moodle API & Integrations",
    desc: "Connect Moodle to anything — custom REST web services, SSO, payment gateways, Zoom, WHMCS and external frontends.",
    caps: ["Custom REST web services", "SSO / SAML / OAuth", "Zoom, payments, WHMCS"],
  },
  {
    icon: "🎨",
    slug: "moodle-development",
    title: "Moodle LMS Customization",
    desc: "Theme and UI customization, quiz and course workflow changes, and UX overhauls aligned to modern Moodle standards.",
    caps: ["Theme & branding (Boost/Edma)", "Quiz & course workflows", "Moodle 3.x → 5.0 upgrades"],
  },
  {
    icon: "🚀",
    slug: "moodle-development",
    title: "Moodle Installation & Deployment",
    desc: "Production-ready Moodle setup on Linux — web server, PHP, database, cron and email configured correctly from day one.",
    caps: ["Linux / Apache / Nginx / PHP-FPM", "Cron & email automation", "Security hardening"],
  },
  {
    icon: "🛠️",
    slug: "lms-integration",
    title: "Moodle Maintenance & Bug Fixing",
    desc: "Ongoing support and troubleshooting — log analysis, database-level debugging, performance fixes and version upgrades.",
    caps: ["Log & DB-level debugging", "Performance tuning", "Version upgrades"],
  },
];

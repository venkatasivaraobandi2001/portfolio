// ── SEO metadata per route ────────────────────────────────────────────────
export const SITE = "https://venkatasivaraobandi2001.github.io/portfolio";
export const OG_IMAGE = `${SITE}/profile.jpg`;

export const ROUTES = {
  "/": {
    path: "/",
    title: "Freelance Moodle Developer | Iomad & LMS Solutions",
    description:
      "Freelance Moodle Developer specializing in custom Moodle plugins, Iomad LMS development, PHP customization and LMS integrations.",
    schema: "person",
  },
  "/projects": {
    path: "/projects",
    title: "Moodle & LMS Projects | Venkata Siva Rao Bandi",
    description:
      "Real Moodle and Iomad project work — custom plugins, REST API integrations, multi-tenant deployments, SCORM/xAPI reporting and version upgrades.",
    schema: "collection",
  },
  "/plugins": {
    path: "/plugins",
    title: "Custom Moodle Plugins Built | Venkata Siva Rao Bandi",
    description:
      "Custom Moodle plugins developed for real clients — dashboards, bulk enrolment, cron automation, Iomad reporting, SCORM/xAPI tracking, blocks and activity modules.",
    schema: "collection",
  },
  "/contact": {
    path: "/contact",
    title: "Hire a Moodle Developer | Contact Venkata Siva Rao Bandi",
    description:
      "Request a quote for Moodle plugin development, Iomad customization, LMS integrations or maintenance. Responses within 24 hours.",
    schema: "contact",
  },
  "/services/moodle-development": {
    path: "/services/moodle-development",
    title: "Moodle Development & Customization Services",
    description:
      "Moodle LMS customization, theme development, version upgrades and installation — delivered by a developer working at Moodle India.",
    schema: "service",
    serviceName: "Moodle Development & Customization",
  },
  "/services/moodle-plugin-development": {
    path: "/services/moodle-plugin-development",
    title: "Custom Moodle Plugin Development Services",
    description:
      "Custom Moodle plugin development — local, block, report and module plugins, scheduled tasks and role-based dashboards built for your workflows.",
    schema: "service",
    serviceName: "Custom Moodle Plugin Development",
  },
  "/services/iomad-development": {
    path: "/services/iomad-development",
    title: "Iomad LMS Development Services",
    description:
      "Iomad multi-tenant LMS development — company isolation, tenant branding, manager roles and per-company reporting for B2B training.",
    schema: "service",
    serviceName: "Iomad LMS Development",
  },
  "/services/lms-integration": {
    path: "/services/lms-integration",
    title: "Moodle API & LMS Integration Services",
    description:
      "Moodle API development and third-party integrations — custom REST web services, SSO, payment gateways, Zoom, WHMCS and xAPI/SCORM.",
    schema: "service",
    serviceName: "Moodle API & LMS Integration",
  },
};

export const canonical = (path) => `${SITE}${path === "/" ? "/" : path + "/"}`;

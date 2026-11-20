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

// ── Custom Moodle plugins developed across client instances ────────────────
// Verified via version.php component names + lang pluginname strings.
// "verified" = code carries an @author Venkat Bandi tag.
export const plugins = {
  local: [
    { c: "local_bulk_enrol_student", t: "Bulk Enrolment", d: "CSV-driven bulk course enrolment and unenrolment with manager assignments.", ctx: "Corecard LMS" },
    { c: "local_course_reminder", t: "Course Reminder", d: "Cron-based reminder emails for enrolments and training deadlines.", ctx: "Corecard LMS" },
    { c: "local_trainerdashboard", t: "Trainer Dashboard", d: "Role-based dashboard surfacing trainer metrics and quick actions.", ctx: "Corecard LMS", verified: true },
    { c: "local_empdashboard", t: "Employee Dashboard", d: "Employee-facing dashboard with course progress and completions.", ctx: "Corecard LMS" },
    { c: "local_manageenrollments", t: "Manage Enrolments", d: "Admin tooling to view, filter and manage course enrolments at scale.", ctx: "Corecard LMS", verified: true },
    { c: "local_trainer", t: "Trainer Tools", d: "Trainer-role utilities supporting the custom dashboards.", ctx: "Corecard LMS", verified: true },
    { c: "local_emailnotifier", t: "Email Notifier", d: "Automated email notifications for enrolment, unenrolment and completion events.", ctx: "Corecard LMS" },
    { c: "local_training_status", t: "Training Status", d: "Tracks and reports per-user training status across the site.", ctx: "Corecard LMS" },
    { c: "local_training_enddate", t: "Training End Date", d: "End-date management for training programs.", ctx: "Corecard LMS" },
    { c: "local_category", t: "Course Categories", d: "Course category management and categorization tooling.", ctx: "Corecard LMS / M4.5" },
    { c: "local_plans", t: "Learning Plans", d: "Custom learning-plan features for enterprise training.", ctx: "Corecard LMS" },
    { c: "local_request", t: "Training Requests", d: "Request/approval workflow for training access.", ctx: "Corecard LMS" },
    { c: "local_marker", t: "Marker", d: "Marking/grading support tooling.", ctx: "Corecard LMS" },
    { c: "local_force_editmode", t: "Force Edit Mode", d: "Admin utility to force editing mode for layout fixes.", ctx: "Corecard LMS" },
    { c: "local_custom_api", t: "Custom API", d: "Custom Moodle REST web services powering an external React LMS frontend — courses, enrolments, quizzes, assignments, progress and submissions.", ctx: "Mazenet LMS" },
    { c: "local_proct_enhance", t: "Proctoring Enhance", d: "Enhanced proctoring plugin with video and audio monitoring for remote exam integrity.", ctx: "Hansetech client work" },
    { c: "local_course_content", t: "Course Content", d: "Course content management and delivery extensions.", ctx: "Moodle 3.11" },
    { c: "local_quiz_content", t: "Quiz Content", d: "Quiz content tooling and customizations.", ctx: "Moodle 3.11" },
    { c: "local_report_timespent", t: "Time Spent On Courses", d: "Course-wise and activity-wise time-spent analytics for IOMAD tenants.", ctx: "Bank of Uganda – IOMAD" },
    { c: "local_report_learning", t: "User Learning Report", d: "Tenant-scoped per-user learning report generation.", ctx: "Bank of Uganda – IOMAD" },
    { c: "local_report_contentusage", t: "Learning Content Usage Report", d: "Usage reporting on learning content across IOMAD companies.", ctx: "IOMAD", verified: true },
    { c: "local_department_cron", t: "Department Cron", d: "Nightly scheduled tasks generating per-department reports and reminders.", ctx: "Bank of Uganda – IOMAD", verified: true },
    { c: "local_hrms_cron", t: "HRMS Cron", d: "Scheduled synchronization between the LMS and HRMS systems.", ctx: "Bank of Uganda – IOMAD" },
    { c: "local_feedback_form", t: "Feedback Form", d: "Custom feedback collection forms and handling.", ctx: "Bank of Uganda – IOMAD" },
    { c: "local_feedbackreportsadmin", t: "Feedback Reports Admin", d: "Admin reporting over submitted feedback responses.", ctx: "Bank of Uganda – IOMAD" },
    { c: "local_ldap_cron", t: "LDAP Cron", d: "Scheduled LDAP directory synchronization.", ctx: "IOMAD", verified: true },
    { c: "local_bulkenrol", t: "Bulk Enrol", d: "Bulk user enrolment tooling.", ctx: "Siddhanth LMS" },
    { c: "local_reminders", t: "Reminders", d: "Automated reminder notifications for learners.", ctx: "Siddhanth LMS" },
    { c: "local_resourcenotif", t: "Resource Notification", d: "Notifications when new course resources are published.", ctx: "Siddhanth LMS" },
    { c: "local_onboarding_colleges", t: "Onboarding Colleges", d: "Structured onboarding workflows for colleges joining the platform.", ctx: "Siddhanth LMS" },
    { c: "local_coursemerge", t: "Course Merge", d: "Merging course content and enrolments across shells.", ctx: "Siddhanth LMS" },
    { c: "local_customuploaduser", t: "Custom Upload User", d: "Extended CSV user upload with custom field handling.", ctx: "Siddhanth LMS" },
    { c: "local_categoryfields", t: "Category Fields", d: "Custom fields on course categories.", ctx: "Siddhanth LMS" },
    { c: "local_modcustomfields", t: "Module Custom Fields", d: "Custom fields on activity modules.", ctx: "Siddhanth LMS" },
    { c: "local_chatbot", t: "Chatbot", d: "In-LMS chatbot assistant for learner queries.", ctx: "Siddhanth LMS" },
    { c: "local_mail", t: "Mail", d: "Internal mail and notification tooling.", ctx: "Siddhanth LMS" },
    { c: "local_users", t: "User Management", d: "Extended user administration utilities.", ctx: "Multiple instances" },
    { c: "local_scom_custom", t: "SCORM Custom", d: "Modified SCORM module behavior to capture and display custom xAPI statements.", ctx: "Winwork LMS" },
    { c: "local_scorm_attempts", t: "SCORM Attempts", d: "Detailed SCORM attempt tracking and completion reporting.", ctx: "Winwork LMS" },
    { c: "local_coursebarcode", t: "Course Barcode", d: "Barcode generation/scanning for physical course and event tracking.", ctx: "Moodle 4.1 / 4.5" },
    { c: "local_sendpassword", t: "Send Password", d: "Emails credentials to users on create/update.", ctx: "Moodle 4.1" },
    { c: "local_updategrades", t: "Update Grades", d: "Bulk grade update utilities for administrators.", ctx: "Moodle 4.3" },
    { c: "local_usercsv", t: "User CSV Updater", d: "CSV-based user creation and field updates.", ctx: "Moodle 4.3 / 4.5" },
    { c: "local_customuploader", t: "Custom Uploader", d: "Custom file upload handling.", ctx: "Moodle 4.5" },
    { c: "local_siteerrors", t: "Site Errors Report", d: "Site-level error monitoring and reporting.", ctx: "Moodle 4.5" },
    { c: "local_studentdashboard", t: "Student Dashboard", d: "Student-facing dashboard with progress and course context.", ctx: "Dev instance" },
    { c: "local_catalog", t: "Course Catalog", d: "Browsable course catalogue views.", ctx: "Moodle 5.0" },
    { c: "local_contact", t: "Contact", d: "Site contact form handling.", ctx: "Dev instance" },
    { c: "local_quiz", t: "Quiz Customizations", d: "Quiz behavior and workflow changes.", ctx: "Moodle 4.1" },
  ],
  blocks: [
    { c: "block_completion_bargraph", t: "Completion Bar Graph", d: "Visual course-completion progress as bar charts.", ctx: "M4.1 / M4.5 / Mohl", verified: true },
    { c: "block_course_analytics", t: "Course Analytics", d: "Course-level analytics surfaced in a dashboard block.", ctx: "Siddhanth LMS" },
    { c: "block_student_analytics", t: "Student Analytics", d: "Per-student analytics and engagement insights.", ctx: "Siddhanth LMS" },
    { c: "block_teacher_course_analytics", t: "Teacher Course Analytics", d: "Teacher-facing analytics across their courses.", ctx: "Siddhanth LMS" },
    { c: "block_student_billing", t: "Student Billing Control", d: "Student billing status and controls.", ctx: "Siddhanth LMS" },
    { c: "block_top3_students", t: "Top 3 Students", d: "Leaderboard block highlighting top performers.", ctx: "Siddhanth LMS" },
    { c: "block_custom_courses", t: "Custom My Courses", d: "Customized my-courses block with tailored display.", ctx: "Bank of Uganda – IOMAD" },
    { c: "block_dashboardpecentageadmin", t: "Admin Dashboard Percentage", d: "Admin block showing completion percentages.", ctx: "Bank of Uganda – IOMAD" },
    { c: "block_prepost", t: "Pre/Post Assessment", d: "Pre-assessment and post-assessment tracking block.", ctx: "Bank of Uganda – IOMAD" },
    { c: "block_timestat", t: "Time Stats", d: "Time-spent statistics block.", ctx: "Bank of Uganda – IOMAD" },
    { c: "block_new_fetch", t: "Fetch Reports", d: "Quick report-fetching block for admins.", ctx: "Moodle 4.1" },
    { c: "block_trainings", t: "My Trainings", d: "Assigned-trainings block for learners.", ctx: "M4.1 / M4.3 / M4.5", verified: true },
    { c: "block_custom_course_block", t: "Custom Course Block", d: "Custom course information block.", ctx: "Moodle 4.3" },
    { c: "block_mycourseblock", t: "My Course Block", d: "Personalized course block for learners.", ctx: "Moodle 4.3" },
    { c: "block_customnav2", t: "Custom Navigation", d: "Custom navigation block with tailored links.", ctx: "Moodle 4.5" },
    { c: "block_dashboard", t: "Dashboard", d: "Central dashboard block aggregating key metrics.", ctx: "Corecard LMS", verified: true },
  ],
  mods: [
    { c: "mod_wordofday", t: "Word Of Day", d: "Daily vocabulary word activity for learners.", ctx: "M4.1 / M4.3 / M4.5" },
    { c: "mod_vocab", t: "Vocabulary", d: "Vocabulary learning activity module.", ctx: "Moodle 4.5" },
    { c: "mod_payment", t: "Payment Activity", d: "Paid-access activity with payment gateway handling.", ctx: "Moodle 4.1" },
    { c: "mod_payment_act", t: "Payment Activity (v2)", d: "Payment-gated activity workflow.", ctx: "Moodle 4.1" },
    { c: "mod_product", t: "Product", d: "Product/sellable-item activity module.", ctx: "Moodle 4.1" },
    { c: "mod_via", t: "Via", d: "Custom activity module.", ctx: "Moodle 4.1" },
    { c: "mod_word", t: "Word", d: "Word-based learning activity.", ctx: "Moodle 4.1" },
  ],
  themes: [
    { c: "theme_hansitech_lms", t: "Hansitech LMS Theme", d: "Custom child theme with branded layouts, styles and templates.", ctx: "Moodle 4.3" },
  ],
};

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

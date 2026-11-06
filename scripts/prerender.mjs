// Prerender: emits static HTML for every route into dist/ after `vite build`
// and `vite build --ssr`. Each page ships real, crawlable markup — required
// because GitHub Pages cannot do SPA-style history fallbacks reliably.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ROUTES, SITE, OG_IMAGE, canonical } from "../src/seo.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const template = readFileSync(join(dist, "index.html"), "utf8");

const { render } = await import(pathToFileURL(join(root, "dist-ssr", "entry-server.js")).href);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function jsonLd(route, meta) {
  const person = {
    "@type": "Person",
    name: "Venkata Siva Rao Bandi",
    jobTitle: "Moodle Developer & LMS Solutions Specialist",
    url: SITE + "/",
    email: "mailto:venkatasivaraobandi2001@gmail.com",
    address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
    sameAs: [
      "https://linkedin.com/in/venkata-sivarao-bandi-051ab3264",
      "https://github.com/venkatasivaraobandi2001",
    ],
    knowsAbout: ["Moodle", "Iomad", "PHP", "MySQL", "LMS Development", "SCORM", "xAPI"],
  };
  if (meta.schema === "person") {
    return [person, { "@type": "WebSite", name: "Venkata Siva Rao Bandi — Moodle Developer", url: SITE + "/" }];
  }
  if (meta.schema === "service") {
    return [{
      "@type": "Service",
      name: meta.serviceName,
      provider: person,
      areaServed: ["India", "Worldwide"],
      url: canonical(route),
    }];
  }
  return [person];
}

function headFor(route, meta) {
  const url = canonical(route);
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": jsonLd(route, meta) });
  return [
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Venkata Siva Rao Bandi" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    `<script type="application/ld+json">${ld}</script>`,
  ].join("\n    ");
}

let count = 0;
for (const [route, meta] of Object.entries(ROUTES)) {
  const appHtml = render(route);
  const html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace("<!--PAGE_HEAD-->", headFor(route, meta))
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  const out = route === "/" ? join(dist, "index.html") : join(dist, route, "index.html");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  count++;
}

// SPA-style fallback for unknown URLs on GitHub Pages
const notFoundHtml = template
  .replace(/<title>[^<]*<\/title>/, "<title>Page Not Found | Venkata Siva Rao Bandi</title>")
  .replace("<!--PAGE_HEAD-->", `<meta name="robots" content="noindex" />`)
  .replace('<div id="root"></div>', `<div id="root">${render("/__404__")}</div>`);
writeFileSync(join(dist, "404.html"), notFoundHtml);

// Sanity check: sitemap URLs must match emitted routes
const sitemap = readFileSync(join(dist, "sitemap.xml"), "utf8");
for (const route of Object.keys(ROUTES)) {
  if (!sitemap.includes(canonical(route))) {
    console.warn(`⚠ sitemap.xml is missing ${canonical(route)}`);
  }
}

console.log(`✓ Prerendered ${count} routes + 404.html`);

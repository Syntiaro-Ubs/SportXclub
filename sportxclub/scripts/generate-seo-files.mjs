import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const publicDir = path.join(projectRoot, "public");

function normalizeSiteUrl(value) {
  if (!value) return null;
  const trimmed = String(value).trim();
  if (!trimmed) return null;

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const url = new URL(withProtocol);
    return `${url.protocol}//${url.host}`;
  } catch {
    return null;
  }
}

const siteUrl = normalizeSiteUrl(process.env.SITE_URL || process.env.VITE_SITE_URL);

await mkdir(publicDir, { recursive: true });

const robotsLines = ["User-agent: *", "Allow: /", ""];

if (!siteUrl) {
  robotsLines.push(
    "# Tip: set SITE_URL (or VITE_SITE_URL) to generate a correct sitemap.xml",
    ""
  );
  await rm(path.join(publicDir, "sitemap.xml"), { force: true });
} else {
  const routes = [
    { path: "/", changefreq: "weekly", priority: "1.0" },
    { path: "/venues", changefreq: "weekly", priority: "0.9" },
    { path: "/tournaments", changefreq: "monthly", priority: "0.7" },
    { path: "/turf-onboarding", changefreq: "monthly", priority: "0.7" },
    { path: "/about", changefreq: "yearly", priority: "0.5" },
    { path: "/contact", changefreq: "yearly", priority: "0.5" },
  ];

  const lastmod = new Date().toISOString();
  const urls = routes
    .map(
      (r) => `  <url>
    <loc>${siteUrl}${r.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
    )
    .join("\n");

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  await writeFile(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf8");

  robotsLines.push(`Sitemap: ${siteUrl}/sitemap.xml`, "");
}

await writeFile(path.join(publicDir, "robots.txt"), robotsLines.join("\n"), "utf8");

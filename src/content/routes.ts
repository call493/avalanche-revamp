import { articles } from "./articles";
import { caseStudies } from "./case-studies";
import { services } from "./services";
import { absoluteUrl, normalizePath } from "./site";

export interface SitemapEntry {
  path: string;
  lastmod?: string;
  priority: string;
}

export const indexableRoutes: readonly SitemapEntry[] = [
  { path: "/", priority: "1.0" },
  { path: "/services", priority: "0.9" },
  ...services.map((service) => ({
    path: `/services/${service.slug}`,
    priority: "0.8",
  })),
  { path: "/portfolio", priority: "0.8" },
  ...caseStudies.map((caseStudy) => ({
    path: `/portfolio/${caseStudy.slug}`,
    priority: "0.7",
  })),
  { path: "/blog", priority: "0.8" },
  ...articles.map((article) => ({
    path: `/blog/${article.slug}`,
    lastmod: article.updatedAt ?? article.publishedAt,
    priority: "0.7",
  })),
  { path: "/about", priority: "0.7" },
  { path: "/contact", priority: "0.8" },
];

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function buildSitemap() {
  const urls = indexableRoutes.map((entry) => {
    const lastmod = entry.lastmod ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : "";
    return `  <url>\n    <loc>${escapeXml(absoluteUrl(normalizePath(entry.path)))}</loc>${lastmod}\n    <priority>${entry.priority}</priority>\n  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

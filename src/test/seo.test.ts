import { describe, expect, it } from "vitest";

import { articles } from "@/content/articles";
import { caseStudies } from "@/content/case-studies";
import { buildSitemap, indexableRoutes } from "@/content/routes";
import { services } from "@/content/services";
import { SITE_ORIGIN, absoluteUrl } from "@/content/site";

describe("SEO content", () => {
  it("keeps every canonical URL absolute and slashless", () => {
    for (const route of indexableRoutes) {
      const url = absoluteUrl(route.path);
      expect(url.startsWith(`${SITE_ORIGIN}/`)).toBe(true);
      expect(url.endsWith("/") && route.path !== "/").toBe(false);
    }
  });

  it("builds a sitemap containing every indexable route and no noindex pages", () => {
    const sitemap = buildSitemap();

    for (const route of indexableRoutes) {
      expect(sitemap).toContain(`<loc>${absoluteUrl(route.path)}</loc>`);
    }

    expect(sitemap).not.toContain("/privacy-policy");
    expect(sitemap).not.toContain("/this-does-not-exist");
  });

  it("uses unique titles and descriptions for each service and article", () => {
    const titles = [...services, ...articles].map((item) => item.metaTitle);
    const descriptions = [...services, ...articles].map((item) => item.metaDescription);

    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it("gives every case study a dedicated path and related service", () => {
    for (const caseStudy of caseStudies) {
      expect(caseStudy.relatedServiceSlugs.length).toBeGreaterThan(0);
      expect(absoluteUrl(`/portfolio/${caseStudy.slug}`)).toContain("/portfolio/");
    }
  });
});

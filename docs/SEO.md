# SEO and content architecture

## URL and canonical rules

- Production canonical origin: `https://www.avalancherevamp.com`.
- `src/server.ts` redirects the apex host to `www` with a permanent redirect, strips trailing slashes with a permanent redirect, and sends the retired `/website-growth` URL to `/blog/website-growth`.
- Every public route uses `pageHead()` from `src/components/avalanche-site.tsx`. It emits the canonical URL, title, description, Open Graph and Twitter tags, and the page's structured data.
- Set `VITE_SITE_URL` at deploy time if the canonical host changes. All canonicals, sitemap URLs, and schema URLs derive from that value.
- The root route defaults to `noindex, follow`; public pages opt into indexing through `pageHead()`. This keeps the router's 404 page out of the index.

## Content sources

| Route                               | Source                        |
| ----------------------------------- | ----------------------------- |
| `/services` and `/services/$slug`   | `src/content/services.ts`     |
| `/blog` and `/blog/$slug`           | `src/content/articles.ts`     |
| `/portfolio` and `/portfolio/$slug` | `src/content/case-studies.ts` |
| Sitemap entries                     | `src/content/routes.ts`       |
| Brand, origin, schema helpers       | `src/content/site.ts`         |

Services, insights, and case studies cross-link to one another so every detail page has an internal-link path back to its hub and to related work.

## Sitemap and robots

- `src/routes/sitemap[.]xml.ts` serves `/sitemap.xml` at request time and includes only indexable routes.
- `public/robots.txt` points crawlers to `https://www.avalancherevamp.com/sitemap.xml`.
- Privacy pages are intentionally excluded from the sitemap and marked `noindex`.
- Preview hosts on Vercel, Cloudflare Pages, and Cloudflare Workers get `X-Robots-Tag: noindex, nofollow` from `src/server.ts`.

## Structured data

- Organization / ProfessionalService on every page.
- BreadcrumbList on hubs and detail pages, with visible breadcrumbs rendered by `PageHero`.
- Service schema on service detail pages.
- BlogPosting schema on articles, including published and modified dates.
- CreativeWork schema on case studies.

## Core Web Vitals work

- The mobile homepage hero renders a real, server-rendered `h1` instead of a canvas-only hero. The pixel canvas is desktop-only, lazy-loaded, and replaced by a static fallback until the chunk arrives. This removes the mobile canvas work and gives LCP a text element on first paint.
- Brand images use fixed dimensions and explicit `loading`/`decoding` values. Decorative artwork is hidden from assistive technology.
- Fonts use Google Fonts with `display=optional`, plus `preconnect` hints. The remote font stylesheet is loaded from a small head script instead of a blocking `<link>`; the fallback stack renders first paint, and late font loads do not shift layout.
- The social card is a dedicated 1200x630 `/og.png`; the source logo remains `/AR.png`.

## Measurement setup

- Google Tag Manager container `GTM-TQX6MG74` is loaded on every page from the root route. Configure the GA4 tag and triggers inside GTM.
- `generate_lead` fires when the contact form passes validation and prepares the enquiry email. `service_enquiry_click` fires from service detail CTAs with the service slug and page location. Both are pushed to the GTM `dataLayer`.
- In GTM, create GA4 event triggers for those event names and mark `generate_lead` as a conversion if it matches the reporting plan.
- Verify the production domain in Google Search Console and Bing Webmaster Tools, then submit `https://www.avalancherevamp.com/sitemap.xml`.
- Review Core Web Vitals in the PageSpeed Insights field-data section and in the Search Console Core Web Vitals report. Lab runs are useful for regressions, but field data is the source of truth.
- Keep the `www` property as the canonical Search Console property and let the apex redirect consolidate signals.

## Measured result

Before: production mobile Lighthouse scored 89 performance, 92 SEO, and 82 Best Practices on the home and services pages, with a 3.0 s LCP on the home page.

After: the local production build scores 93-98 performance across the key routes, 100 for accessibility, Best Practices, and SEO, with CLS at 0 and LCP between 1.9 s and 2.7 s. Detail pages are at the lower end because their route chunks and article content are larger.

## Checks

```bash
npm run lint
npm test
npm run build
```

Route checks worth running against a production build:

- `/services/` responds `301` to `/services`.
- `/website-growth` responds `301` to `/blog/website-growth`.
- `/this-does-not-exist` responds `404` with `noindex`.
- `/sitemap.xml` responds `200` with `application/xml`.
- `avalancherevamp.com` responds `301` to `https://www.avalancherevamp.com`.

Lighthouse's only remaining Best Practices deduction in production was the Cloudflare challenge script (`cdn-cgi/challenge-platform`) using deprecated `FencedFrame`, `Fledge`, and `StorageType.persistent` APIs. That script is injected by the host, not by this repository.

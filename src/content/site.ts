export const SITE_NAME = "Avalanche Revamp";
export const SITE_EMAIL = "braxtonmandara254@gmail.com";
export const SITE_PHONE = "+254114391130";
export const SITE_LOCALITY = "Nyeri";
export const SITE_COUNTRY = "KE";

// Production currently serves the site on www and redirects the apex there.
// Keep every canonical, sitemap and schema URL on this single host.
const configuredOrigin = import.meta.env["VITE_SITE_URL"]?.trim();
export const SITE_ORIGIN = (configuredOrigin || "https://www.avalancherevamp.com").replace(
  /\/+$/,
  "",
);

export const SITE_LOGO_PATH = "/AR.png";
export const SITE_LOGO_WIDTH = 926;
export const SITE_LOGO_HEIGHT = 553;
export const SITE_LOGO_ALT = "Avalanche Revamp logo";

export const SITE_OG_PATH = "/og.png";
export const SITE_OG_WIDTH = 1200;
export const SITE_OG_HEIGHT = 630;
export const SITE_OG_ALT = "Avalanche Revamp: we scale your reach, a click at a time";

export const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

type JsonLd = Record<string, unknown>;

export function normalizePath(path: string) {
  const [pathname = "/"] = path.split(/[?#]/);
  if (pathname === "/") return "/";
  return `/${pathname.replace(/^\/+|\/+$/g, "")}`;
}

export function absoluteUrl(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = normalizePath(path);
  return `${SITE_ORIGIN}${normalized}`;
}

export function imageUrl(path = SITE_LOGO_PATH) {
  return absoluteUrl(path);
}

export function breadcrumbSchema(items: readonly BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function organizationSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_ORIGIN,
    logo: imageUrl(SITE_LOGO_PATH),
    image: imageUrl(SITE_LOGO_PATH),
    email: SITE_EMAIL,
    telephone: SITE_PHONE,
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_LOCALITY,
      addressCountry: SITE_COUNTRY,
    },
    areaServed: "Worldwide",
    sameAs: ["https://call493.github.io/mandara"],
    contactPoint: {
      "@type": "ContactPoint",
      email: SITE_EMAIL,
      telephone: SITE_PHONE,
      contactType: "customer service",
      availableLanguage: "English",
    },
  };
}

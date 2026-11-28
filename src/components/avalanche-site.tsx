import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import { DotGridPattern } from "@/components/dot-grid-pattern";
import { Button } from "@/components/ui/button";
import {
  SITE_NAME,
  SITE_OG_ALT,
  SITE_OG_HEIGHT,
  SITE_OG_PATH,
  SITE_OG_WIDTH,
  absoluteUrl,
  breadcrumbSchema,
  imageUrl,
  type BreadcrumbItem,
} from "@/content/site";

const navigation = [
  { label: "Homepage", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Blog", path: "/blog" },
  { label: "About", path: "/about" },
  { label: "Portfolio", path: "/portfolio" },
] as const;

const desktopNavigation = navigation.filter((item) => item.path !== "/");

type SitePath = (typeof navigation)[number]["path"] | "/contact";

type FooterLink =
  | { label: string; to: "/" | "/services" | "/blog" | "/about" | "/portfolio" | "/contact" }
  | { label: string; to: "/services/$slug"; params: { slug: string } }
  | { label: string; to: "/blog/$slug"; params: { slug: string } };

const footerColumns: readonly { title: string; links: readonly FooterLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Homepage", to: "/" },
      { label: "Services", to: "/services" },
      { label: "Our work", to: "/portfolio" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Graphic design", to: "/services/$slug", params: { slug: "graphic-design" } },
      { label: "UI/UX design", to: "/services/$slug", params: { slug: "graphic-design" } },
      { label: "Web development", to: "/services/$slug", params: { slug: "web-development" } },
      { label: "Web analytics", to: "/services/$slug", params: { slug: "web-analytics" } },
    ],
  },
  {
    title: "Insights",
    links: [
      { label: "Blog", to: "/blog" },
      { label: "Website growth", to: "/blog/$slug", params: { slug: "website-growth" } },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Portfolio", to: "/portfolio" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

interface PageHeadOptions {
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
  breadcrumbs?: readonly BreadcrumbItem[];
  schema?: readonly Record<string, unknown>[];
}

export function pageHead({
  path,
  title,
  description,
  type = "website",
  image = SITE_OG_PATH,
  imageAlt = SITE_OG_ALT,
  noindex = false,
  publishedTime,
  modifiedTime,
  breadcrumbs,
  schema = [],
}: PageHeadOptions) {
  const url = absoluteUrl(path);
  const imageUrlValue = imageUrl(image);
  const schemas = [...(breadcrumbs ? [breadcrumbSchema(breadcrumbs)] : []), ...schema];
  const meta: Record<string, unknown>[] = [
    { title },
    { name: "description", content: description },
    { name: "robots", content: noindex ? "noindex, follow" : "index, follow" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:image", content: imageUrlValue },
    { property: "og:image:width", content: String(SITE_OG_WIDTH) },
    { property: "og:image:height", content: String(SITE_OG_HEIGHT) },
    { property: "og:image:alt", content: imageAlt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrlValue },
    { name: "twitter:image:alt", content: imageAlt },
  ];

  if (publishedTime) {
    meta.push({ property: "article:published_time", content: publishedTime });
  }
  if (modifiedTime) {
    meta.push({ property: "article:modified_time", content: modifiedTime });
  }

  for (const item of schemas) {
    meta.push({ "script:ld+json": item });
  }

  return {
    meta,
    links: [{ rel: "canonical", href: url }],
  };
}

function SiteHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (toggleRef.current?.contains(target) || navRef.current?.contains(target)) return;
      setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClick);
    };
  }, [menuOpen]);

  const renderLink = (item: (typeof navigation)[number], mobile = false) => (
    <Link
      key={item.path}
      to={item.path}
      aria-current={pathname === item.path ? "page" : undefined}
      className={`av-nav-link${pathname === item.path ? " is-active" : ""}${mobile ? " is-mobile" : ""}`}
      onClick={() => setMenuOpen(false)}
    >
      {item.label}
    </Link>
  );

  const contactLink = (mobile = false) => (
    <Button asChild className={`av-button av-button-contact${mobile ? " is-mobile" : ""}`}>
      <Link
        to="/contact"
        aria-current={pathname === "/contact" ? "page" : undefined}
        onClick={() => setMenuOpen(false)}
      >
        Contact
      </Link>
    </Button>
  );

  return (
    <header className="av-header" id="top">
      <div className="av-header-inner">
        <Link to="/" className="av-brand" aria-label="Avalanche Revamp homepage">
          <img src="/favicon.png" alt="" width={60} height={36} loading="eager" decoding="async" />
          <span className="av-brand-wordmark">Avalanche</span>
        </Link>
        <nav className="av-desktop-nav" aria-label="Main navigation">
          {desktopNavigation.map((item) => renderLink(item))}
        </nav>
        <div className="av-header-actions">
          {contactLink()}
          <Button
            ref={toggleRef}
            type="button"
            variant="ghost"
            size="icon"
            className="av-menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="av-mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>
      <div className="av-nav-scrim" data-open={menuOpen ? "true" : "false"} aria-hidden="true" />
      <nav
        ref={navRef}
        className="av-mobile-nav"
        id="av-mobile-navigation"
        data-open={menuOpen ? "true" : "false"}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        {navigation.map((item) => renderLink(item, true))}
        {contactLink(true)}
      </nav>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="av-footer">
      <div className="av-wrap av-footer-shell">
        <div className="av-footer-panel">
          <div className="av-footer-main">
            <div className="av-footer-brand">
              <Link to="/" className="av-brand" aria-label="Avalanche Revamp homepage">
                <img
                  src="/favicon.png"
                  alt=""
                  width={60}
                  height={36}
                  loading="lazy"
                  decoding="async"
                />
                <span className="av-footer-wordmark">Avalanche Revamp</span>
              </Link>
              <p>We scale your reach, a click at a time.</p>
              <a className="av-footer-email" href="mailto:braxtonmandara254@gmail.com">
                braxtonmandara254@gmail.com
              </a>
              <Button asChild className="av-button av-button-contact av-footer-cta">
                <Link to="/contact">Contact us</Link>
              </Button>
            </div>
            {footerColumns.map((column) => (
              <nav className="av-footer-nav" aria-label={column.title} key={column.title}>
                <h2>{column.title}</h2>
                <ul>
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      {"params" in link ? (
                        <Link to={link.to} params={link.params}>
                          {link.label}
                        </Link>
                      ) : (
                        <Link to={link.to}>{link.label}</Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="av-footer-giant" aria-hidden="true">
            <span>AVALANCHE</span>
            <span className="av-footer-giant-accent">REVAMP</span>
          </div>
        </div>
        <div className="av-footer-bottom">
          <span>© 2026 Avalanche Revamp. All rights reserved.</span>
          <Link to="/privacy-policy">Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="av-skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}

export function PageHero({
  title,
  description,
  children,
  breadcrumbs,
}: {
  title: ReactNode;
  description: string;
  children?: ReactNode;
  breadcrumbs?: readonly { name: string; path: string }[];
}) {
  return (
    <section className="av-hero av-hero-inner">
      <DotGridPattern aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" />
      <div className="av-wrap">
        {breadcrumbs?.length ? (
          <nav className="av-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              {breadcrumbs.map((item, index) => (
                <li key={item.path}>
                  {index === breadcrumbs.length - 1 ? (
                    <span aria-current="page">{item.name}</span>
                  ) : (
                    <a href={item.path}>{item.name}</a>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <h1>{title}</h1>
        <p className="av-lead">{description}</p>
        {children}
      </div>
    </section>
  );
}

export function ContactCta({
  title,
  description,
  label = "Start the conversation",
}: {
  title: string;
  description: string;
  label?: string;
}) {
  return (
    <section className="av-cta-band">
      <div className="av-wrap av-cta-inner">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <Button asChild className="av-button av-button-dark">
          <Link to="/contact">{label}</Link>
        </Button>
      </div>
    </section>
  );
}

export function ProcessSteps({ home = false }: { home?: boolean }) {
  const steps = home
    ? [
        ["Discover", "Engaging to learn your goals, audience and constraints."],
        ["Plan", "Establishing scope, timeline and fixed proposal."],
        ["Design", "Conceptualization, feedback rounds and an approved direction."],
        ["Build", "Development, testing and performance tuning."],
        ["Launch and grow", "Go-live, and analytics reviews after launch."],
      ]
    : [
        ["Discover", "We learn your goals, audience and constraints."],
        ["Plan", "You get a written scope, timeline and fixed proposal."],
        ["Design", "Concepts, feedback rounds and an approved direction."],
        ["Build", "Development, testing and performance tuning."],
        ["Launch and grow", "Go-live, training, and analytics reviews after launch."],
      ];

  return (
    <ol className="av-steps">
      {steps.map(([title, description]) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{description}</p>
        </li>
      ))}
    </ol>
  );
}

export function TextLink({ to, children }: { to: SitePath; children: ReactNode }) {
  return (
    <Button asChild className="av-button av-button-outline">
      <Link to={to}>{children}</Link>
    </Button>
  );
}

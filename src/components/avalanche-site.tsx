import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import { ArcBandsBackground } from "@/components/arc-bands-background";
import { Button } from "@/components/ui/button";

const navigation = [
  { label: "Homepage", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Blog", path: "/blog" },
  { label: "About", path: "/about" },
  { label: "Portfolio", path: "/portfolio" },
] as const;

const desktopNavigation = navigation.filter((item) => item.path !== "/");

type SitePath = (typeof navigation)[number]["path"] | "/contact";

const footerColumns = [
  {
    title: "Explore",
    links: [
      { label: "Homepage", path: "/" },
      { label: "Services", path: "/services" },
      { label: "Our work", path: "/portfolio" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Graphic design", path: "/services" },
      { label: "UI/UX design", path: "/services" },
      { label: "Web development", path: "/services" },
      { label: "Web analytics", path: "/services" },
    ],
  },
  {
    title: "Insights",
    links: [
      { label: "Blog", path: "/blog" },
      { label: "Website growth", path: "/website-growth" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", path: "/about" },
      { label: "Portfolio", path: "/portfolio" },
      { label: "Contact", path: "/contact" },
    ],
  },
] as const;

export function pageHead(
  path: string,
  title: string,
  description: string,
  type: "website" | "article" = "website",
) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: path }],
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
          <img src="/favicon.png" alt="" />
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
          <img
            className="av-footer-watermark"
            src="/favicon.png"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
          <div className="av-footer-main">
            <div className="av-footer-brand">
              <Link to="/" className="av-brand" aria-label="Avalanche Revamp homepage">
                <img src="/favicon.png" alt="" loading="lazy" decoding="async" />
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
                      <Link to={link.path}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="av-footer-bottom">
          <span>© 2026 Avalanche Revamp. All rights reserved.</span>
          <a href="https://avalancherevamp.com/privacy-policy/">Privacy policy</a>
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
}: {
  title: ReactNode;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="av-hero av-hero-inner">
      <ArcBandsBackground />
      <div className="av-wrap">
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

import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import avalancheLogo from "@/assets/avalanche-logo.png.asset.json";
import { Button } from "@/components/ui/button";

const navigation = [
  { label: "Homepage", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Blog", path: "/blog" },
  { label: "About", path: "/about" },
  { label: "Portfolio", path: "/portfolio" },
] as const;

type SitePath = (typeof navigation)[number]["path"] | "/contact";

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
          <img src={avalancheLogo.url} alt="Avalanche Revamp" />
        </Link>
        <nav className="av-desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => renderLink(item))}
          {contactLink()}
        </nav>
        <Button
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
      {menuOpen ? (
        <nav className="av-mobile-nav" id="av-mobile-navigation" aria-label="Mobile navigation">
          {navigation.map((item) => renderLink(item, true))}
          {contactLink(true)}
        </nav>
      ) : null}
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="av-footer">
      <div className="av-wrap av-footer-main">
        <div className="av-footer-brand">
          <Link to="/" className="av-brand" aria-label="Avalanche Revamp homepage">
            <img src={avalancheLogo.url} alt="" />
            <span className="av-footer-wordmark">Avalanche Revamp</span>
          </Link>
          <p>We scale your reach, a click at a time.</p>
          <Button asChild className="av-button av-button-contact av-footer-cta">
            <Link to="/contact">Contact us</Link>
          </Button>
        </div>
        <nav className="av-footer-nav" aria-label="Services">
          <h2>Services</h2>
          <ul>
            <li><Link to="/services">Graphic design</Link></li>
            <li><Link to="/services">UI/UX design</Link></li>
            <li><Link to="/services">Web development</Link></li>
            <li><Link to="/services">SEO</Link></li>
          </ul>
        </nav>
        <nav className="av-footer-nav" aria-label="Company">
          <h2>Company</h2>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/portfolio">Our work</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
        <div className="av-footer-contact">
          <h2>Get in touch</h2>
          <a href="mailto:braxtonmandara254@gmail.com">braxtonmandara254@gmail.com</a>
        </div>
      </div>
      <div className="av-footer-bottom">
        <div className="av-wrap">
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
  home = false,
  children,
}: {
  title: ReactNode;
  description: string;
  home?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className={`av-hero${home ? " av-hero-home" : " av-hero-inner"}`}>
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
import { Link } from "@tanstack/react-router";

const services = [
  {
    title: "Graphic design",
    hash: "graphic-design",
    description:
      "Brand identity, marketing material and interfaces that make you memorable and drive leads.",
    items: [
      "Brand identity and logo design",
      "Marketing and print material",
      "Interface and UX design",
    ],
  },
  {
    title: "Web development",
    hash: "web-development",
    description:
      "Websites and web applications built on scalable architectures, tested for speed and security, and ready for ten times today's traffic.",
    items: [
      "Custom sites and web apps",
      "Joomla and WordPress builds",
      "E-commerce and integrations",
      "Performance and security",
      "Ongoing maintenance",
    ],
  },
  {
    title: "Web analytics",
    hash: "web-analytics",
    description:
      "Tracking and reporting that show which pages, campaigns and designs earn their keep, explained in plain language.",
    items: ["Google Analytics", "Google Search Console", "Monthly reports"],
  },
] as const;

export function WhatWeDo() {
  return (
    <section className="av-service-section" aria-labelledby="what-we-do-title">
      <div className="av-wrap av-service-layout">
        <div className="av-service-intro">
          <header className="av-section-heading av-service-heading">
            <p className="av-service-kicker">Services</p>
            <h2 id="what-we-do-title">What we do</h2>
            <p>
              Hire us for a single project or for the whole journey from brand to launch to growth.
            </p>
          </header>
          <p className="av-service-scroll-cue">
            <span>Scroll to explore</span>
            <span aria-hidden="true">↓</span>
          </p>
        </div>

        <div className="av-service-stack">
          {services.map((service, index) => (
            <Link
              key={service.title}
              className="av-service-card"
              to="/services"
              hash={service.hash}
              aria-label={`${service.title} services`}
            >
              <div className="av-service-card-meta">
                <span className="av-service-card-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="av-service-card-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
              <h3>{service.title}</h3>
              <p className="av-service-card-copy">{service.description}</p>
              <ul className="av-service-card-tags">
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <span className="av-service-card-cta">
                Explore service <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Link } from "@tanstack/react-router";

import { ArrowUpRight } from "@/components/arrow-up-right";
import { services } from "@/content/services";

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
              to="/services/$slug"
              params={{ slug: service.slug }}
              aria-label={`${service.title} services`}
            >
              <div className="av-service-card-meta">
                <span className="av-service-card-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="av-service-card-arrow">
                  <ArrowUpRight className="av-service-card-arrow-icon" />
                </span>
              </div>
              <h3>{service.title}</h3>
              <p className="av-service-card-copy">{service.homeDescription}</p>
              <ul className="av-service-card-tags">
                {service.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <span className="av-service-card-cta">
                Explore service <ArrowUpRight className="av-arrow" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import {
  ContactCta,
  PageHero,
  pageHead,
  ProcessSteps,
  TextLink,
} from "@/components/avalanche-site";
import DotField from "@/components/dot-field";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () =>
    pageHead(
      "/",
      "Avalanche Revamp | We scale your reach, a click at a time",
      "Design, web development, and analytics for brands ready to reach more people.",
    ),
});

function HomePage() {
  return (
    <main id="main-content">
      <PageHero
        home
        background={<DotField />}
        title={
          <>
            <span className="av-title-line">We scale your reach,</span>
            <span className="av-title-line">A click at a time</span>
          </>
        }
        description="At Avalanche Revamp, we are committed to providing exceptional web development solutions that extend your global reach. Through tailored solutions, we get more eyes on your brand."
      >
        <div className="av-button-row">
          <Button asChild className="av-button av-button-primary">
            <Link to="/contact">Book a free consultation</Link>
          </Button>
          <TextLink to="/portfolio">See our work</TextLink>
        </div>
      </PageHero>

      <section className="av-section">
        <div className="av-wrap">
          <header className="av-section-heading">
            <h2>What we do</h2>
            <p>
              Hire us for a single project or for the whole journey from brand to launch to growth.
            </p>
          </header>
          <div className="av-service-list">
            <Link
              className="av-service-row"
              to="/services"
              hash="graphic-design"
              aria-label="Graphic design services"
            >
              <h3>
                Graphic design
                <span className="av-service-arrow" aria-hidden="true">
                  →
                </span>
              </h3>
              <div>
                <p>
                  Brand identity, marketing material and interfaces that make you memorable and
                  drive leads
                </p>
                <ul>
                  <li>Brand identity and logo design</li>
                  <li>Marketing and print material</li>
                  <li>Interface and UX design</li>
                </ul>
              </div>
            </Link>
            <Link
              className="av-service-row"
              to="/services"
              hash="web-development"
              aria-label="Web development services"
            >
              <h3>
                Web development
                <span className="av-service-arrow" aria-hidden="true">
                  →
                </span>
              </h3>
              <div>
                <p>
                  Websites and web applications built on scalable architectures, tested for speed
                  and security, and ready for ten times today&apos;s traffic.
                </p>
                <ul>
                  <li>Custom sites and web apps</li>
                  <li>Joomla and WordPress builds</li>
                  <li>E-commerce and integrations</li>
                  <li>Performance and security</li>
                  <li>Ongoing maintenance</li>
                </ul>
              </div>
            </Link>
            <Link
              className="av-service-row"
              to="/services"
              hash="web-analytics"
              aria-label="Web analytics services"
            >
              <h3>
                Web analytics
                <span className="av-service-arrow" aria-hidden="true">
                  →
                </span>
              </h3>
              <div>
                <p>
                  Tracking and reporting that show which pages, campaigns and designs earn their
                  keep, explained in plain language.
                </p>
                <ul>
                  <li>Google Analytics</li>
                  <li>Google Search Console</li>
                  <li>Monthly reports</li>
                </ul>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="av-section">
        <div className="av-wrap">
          <header className="av-section-heading">
            <h2>Why us?</h2>
          </header>
          <div className="av-points">
            <article className="av-point">
              <h3>One team for design and code</h3>
              <p>
                Your designer and developer work on the project from day one, so what gets designed
                is what gets built.
              </p>
            </article>
            <article className="av-point">
              <h3>Built to scale</h3>
              <p>
                We plan for growth up front: clean architecture, caching and hosting that can take a
                surge in visitors without a rebuild.
              </p>
            </article>
            <article className="av-point">
              <h3>Decisions backed by data</h3>
              <p>
                Every site we launch is tracked from the first day, so improvements come from
                evidence instead of guesses.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="av-section">
        <div className="av-wrap">
          <header className="av-section-heading">
            <h2>How a project runs</h2>
            <p>
              A clear path with a decision point at every stage, so there are no surprises on scope,
              timeline or cost.
            </p>
          </header>
          <ProcessSteps home />
        </div>
      </section>

      <section className="av-featured">
        <div className="av-wrap">
          <p className="av-featured-kicker">Featured work</p>
          <h2>
            <Link to="/portfolio">Braxton Mandara: Developer portfolio site</Link>
          </h2>
          <div className="av-case-columns">
            <div>
              <h3>The challenge</h3>
              <p>Slow website with longer page loads</p>
            </div>
            <div>
              <h3>What we did</h3>
              <p>
                Rebuilt site on a scalable setup, using Webp image formats achieving faster page
                loads.
              </p>
              <div className="av-case-action">
                <Button asChild className="av-button av-button-primary">
                  <Link to="/portfolio">Read more case studies</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCta
        title="Tell us what you are building."
        description="Share a few details and we will reply within one business day with next steps and a rough timeline."
      />
    </main>
  );
}

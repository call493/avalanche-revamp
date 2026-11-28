import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { AvalancheHero } from "@/components/avalanche-hero";
import { ContactCta, pageHead, ProcessSteps } from "@/components/avalanche-site";
import { WhatWeDo } from "@/components/what-we-do";
import { braxtonMandaraCaseStudy } from "@/content/case-studies";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () =>
    pageHead({
      path: "/",
      title: "Avalanche Revamp | We scale your reach, a click at a time",
      description:
        "Design, web development and analytics for brands ready to reach more people, built and measured by one team.",
    }),
});

function HomePage() {
  return (
    <main id="main-content">
      <AvalancheHero />

      <WhatWeDo />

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
            <Link to="/portfolio/$slug" params={{ slug: braxtonMandaraCaseStudy.slug }}>
              {braxtonMandaraCaseStudy.title}
            </Link>
          </h2>
          <div className="av-case-columns">
            <div>
              <h3>The challenge</h3>
              <p>{braxtonMandaraCaseStudy.problem.join(" ")}</p>
            </div>
            <div>
              <h3>What we did</h3>
              <p>{braxtonMandaraCaseStudy.approach.join(" ")}</p>
              <div className="av-case-action">
                <Button asChild className="av-button av-button-primary">
                  <Link to="/portfolio/$slug" params={{ slug: braxtonMandaraCaseStudy.slug }}>
                    Read the case study
                  </Link>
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

import { createFileRoute, Link } from "@tanstack/react-router";

import { ArrowUpRight } from "@/components/arrow-up-right";
import { ContactCta, PageHero, pageHead } from "@/components/avalanche-site";
import { caseStudies } from "@/content/case-studies";

export const Route = createFileRoute("/portfolio/")({
  component: PortfolioPage,
  head: () =>
    pageHead({
      path: "/portfolio",
      title: "Portfolio | Web Design & Development Case Studies | Avalanche Revamp",
      description:
        "See recent Avalanche Revamp work across branding, web development and analytics, with the problem, approach and outcome for each project.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Portfolio", path: "/portfolio" },
      ],
    }),
});

function PortfolioPage() {
  return (
    <main id="main-content">
      <PageHero
        title="Work that looks good and performs."
        description="A closer look at recent projects across branding, web development and analytics."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
        ]}
      />
      <section className="av-section">
        <div className="av-wrap">
          {caseStudies.map((caseStudy) => (
            <article className="av-portfolio-item av-split" key={caseStudy.slug}>
              <div>
                <Link
                  className="av-portfolio-title"
                  to="/portfolio/$slug"
                  params={{ slug: caseStudy.slug }}
                >
                  {caseStudy.title}
                </Link>
                <p>{caseStudy.summary}</p>
              </div>
              <div className="av-portfolio-facts">
                <p>
                  <strong>The challenge.</strong> Slow page loads on an existing portfolio.
                </p>
                <p>
                  <strong>What we did.</strong> Rebuilt the site on a scalable setup and used WebP
                  image formats.
                </p>
                <p>
                  <strong>The result.</strong> Faster page loads.
                </p>
                <p>
                  <Link to="/portfolio/$slug" params={{ slug: caseStudy.slug }}>
                    Read the case study <ArrowUpRight className="av-arrow" />
                  </Link>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactCta
        title="Want results like these?"
        description="Tell us about your project and we will show you how we would approach it."
        label="Start the conversation"
      />
    </main>
  );
}

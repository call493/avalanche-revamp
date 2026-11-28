import { createFileRoute } from "@tanstack/react-router";

import { ContactCta, PageHero, pageHead } from "@/components/avalanche-site";

export const Route = createFileRoute("/portfolio")({
  component: PortfolioPage,
  head: () =>
    pageHead(
      "/portfolio",
      "Portfolio | Avalanche Revamp",
      "Recent Avalanche Revamp work across branding, web development, and analytics.",
    ),
});

function PortfolioPage() {
  return (
    <main id="main-content">
      <PageHero
        title="Work that looks good and performs."
        description="A selection of recent projects across branding, web development and analytics."
      />
      <section className="av-section">
        <div className="av-wrap">
          <article className="av-portfolio-item av-split">
            <div>
              <a className="av-portfolio-title" href="https://call493.github.io/mandara">
                Developer portfolio
              </a>
            </div>
            <div className="av-portfolio-facts">
              <p>
                <strong>The challenge.</strong> Slow website page loads
              </p>
              <p>
                <strong>What we did.</strong> Rebuilt site on a scalable setup, using Webp image
                formats achieving faster page loads.
              </p>
              <p>
                <strong>The result.</strong> Faster page loads
              </p>
            </div>
          </article>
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

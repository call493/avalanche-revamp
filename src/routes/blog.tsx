import { createFileRoute, Link } from "@tanstack/react-router";

import growthArticle from "@/assets/growth-article.jpg.asset.json";
import { ContactCta, PageHero, pageHead } from "@/components/avalanche-site";

export const Route = createFileRoute("/blog")({
  component: BlogPage,
  head: () =>
    pageHead(
      "/blog",
      "Insights & Articles | Avalanche Revamp",
      "Expert perspectives on web architecture, scaling, and digital growth.",
    ),
});

function BlogPage() {
  return (
    <main id="main-content">
      <PageHero
        title={
          <>
            Our Insights
            <br />
            &amp; Articles
          </>
        }
        description="Expert perspectives on web architecture, scaling, and digital growth."
      />
      <section className="av-section">
        <div className="av-wrap">
          <article className="av-post-card">
            <div className="av-post-art">
              <img
                src={growthArticle.url}
                alt="A person looking toward the horizon through a telescope"
                loading="lazy"
                decoding="async"
              />
              <span className="av-post-latest">Latest</span>
            </div>
            <div className="av-post-copy">
              <p className="av-post-date">17 October 2026</p>
              <h2>
                <Link to="/website-growth">5 signs your website can&apos;t handle growth</Link>
              </h2>
              <p>Your website works fine today...</p>
              <span className="av-button av-button-primary av-post-button" aria-hidden="true">
                Read more
              </span>
            </div>
          </article>
        </div>
      </section>
      <ContactCta
        title="Want help with your own site?"
        description="Book a free site review and we will tell you what to fix first."
        label="Book a free site review"
      />
    </main>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";

import { ContactCta, PageHero, pageHead } from "@/components/avalanche-site";
import { articles } from "@/content/articles";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export const Route = createFileRoute("/blog/")({
  component: BlogPage,
  head: () =>
    pageHead({
      path: "/blog",
      title: "Insights & Articles | Avalanche Revamp",
      description:
        "Practical insights on web architecture, brand design, scaling and analytics from the Avalanche Revamp team.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Insights", path: "/blog" },
      ],
    }),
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
        description="Practical perspectives on web architecture, brand design, scaling and digital growth."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Insights", path: "/blog" },
        ]}
      />
      <section className="av-section">
        <div className="av-wrap">
          <div className="av-post-list">
            {articles.map((article, index) => (
              <article className="av-post-card" key={article.slug}>
                <div className={`av-post-art av-post-art--${article.tone}`} aria-hidden="true">
                  <span className="av-post-art-label">{article.visualLabel}</span>
                  {index === 0 ? <span className="av-post-latest">Latest</span> : null}
                </div>
                <div className="av-post-copy">
                  <p className="av-post-date">
                    {dateFormatter.format(new Date(`${article.publishedAt}T00:00:00Z`))}
                  </p>
                  <h2>
                    <Link to="/blog/$slug" params={{ slug: article.slug }}>
                      {article.title}
                    </Link>
                  </h2>
                  <p>{article.excerpt}</p>
                  <span className="av-button av-button-primary av-post-button" aria-hidden="true">
                    Read more
                  </span>
                </div>
              </article>
            ))}
          </div>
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

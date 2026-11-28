import { Link } from "@tanstack/react-router";

import { ContactCta, PageHero } from "@/components/avalanche-site";
import type { Article } from "@/content/articles";
import { getServiceBySlug } from "@/content/services";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(value: string) {
  return dateFormatter.format(new Date(`${value}T00:00:00Z`));
}

export function ArticlePage({ article }: { article: Article }) {
  const relatedServices = article.relatedServiceSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((service) => service !== undefined);

  return (
    <main id="main-content">
      <PageHero
        title={article.title}
        description={`Published ${formatDate(article.publishedAt)} by Avalanche Revamp`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Insights", path: "/blog" },
          { name: article.title, path: `/blog/${article.slug}` },
        ]}
      />
      <section className="av-section">
        <div className="av-wrap av-article-layout">
          <article className="av-article">
            {article.sections.map((section, index) => (
              <section key={section.heading ?? `intro-${index}`}>
                {section.heading ? <h2>{section.heading}</h2> : null}
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.quote ? <blockquote>{section.quote}</blockquote> : null}
                {section.list ? (
                  <ul className="av-detail-list">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            <div className="av-article-end">
              <h2>Related services</h2>
              <ul className="av-related-list">
                {relatedServices.map((service) => (
                  <li key={service.slug}>
                    <Link to="/services/$slug" params={{ slug: service.slug }}>
                      {service.title}
                    </Link>
                    <span>{service.summary}</span>
                  </li>
                ))}
              </ul>
              <p>
                <Link to="/blog">Back to all insights</Link>
              </p>
            </div>
          </article>
        </div>
      </section>
      <ContactCta
        title="Want help applying this to your site?"
        description="Send a few details and we will reply within one business day with next steps and a rough timeline."
        label="Start the conversation"
      />
    </main>
  );
}

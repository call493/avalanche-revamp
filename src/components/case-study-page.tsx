import { Link } from "@tanstack/react-router";

import { ArrowUpRight } from "@/components/arrow-up-right";
import { ContactCta, PageHero } from "@/components/avalanche-site";
import type { CaseStudy } from "@/content/case-studies";
import { getArticleBySlug } from "@/content/articles";
import { getServiceBySlug } from "@/content/services";

export function CaseStudyPage({ caseStudy }: { caseStudy: CaseStudy }) {
  const services = caseStudy.relatedServiceSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((service) => service !== undefined);
  const articles = caseStudy.relatedArticleSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((article) => article !== undefined);

  return (
    <main id="main-content">
      <PageHero
        title={caseStudy.title}
        description={caseStudy.summary}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
          { name: caseStudy.title, path: `/portfolio/${caseStudy.slug}` },
        ]}
      />
      <section className="av-section">
        <div className="av-wrap av-article-layout">
          <article className="av-article">
            <h2>Client context</h2>
            <p>{caseStudy.context}</p>

            <h2>The problem</h2>
            {caseStudy.problem.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <h2>What we did</h2>
            <ul className="av-detail-list">
              {caseStudy.approach.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2>The outcome</h2>
            {caseStudy.outcome.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <h2>Technologies used</h2>
            <ul className="av-detail-list">
              {caseStudy.technologies.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="av-article-end">
              <h2>Related service</h2>
              <ul className="av-related-list">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link to="/services/$slug" params={{ slug: service.slug }}>
                      {service.title}
                    </Link>
                    <span>{service.summary}</span>
                  </li>
                ))}
              </ul>
              <h2>Related insight</h2>
              <ul className="av-related-list">
                {articles.map((article) => (
                  <li key={article.slug}>
                    <Link to="/blog/$slug" params={{ slug: article.slug }}>
                      {article.title}
                    </Link>
                    <span>{article.excerpt}</span>
                  </li>
                ))}
              </ul>
              <p>
                <a
                  className="av-external-link"
                  href={caseStudy.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {caseStudy.externalLabel} <ArrowUpRight className="av-arrow" />
                </a>
              </p>
              <p>
                <Link to="/portfolio">Back to all work</Link>
              </p>
            </div>
          </article>
        </div>
      </section>
      <ContactCta
        title="Have a project with a similar problem?"
        description="Tell us what is slow, unclear or hard to maintain, and we will suggest a starting point."
        label="Start the conversation"
      />
    </main>
  );
}

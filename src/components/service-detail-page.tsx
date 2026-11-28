import { Link } from "@tanstack/react-router";

import { ArrowUpRight } from "@/components/arrow-up-right";
import { Button } from "@/components/ui/button";
import { ContactCta, PageHero, ProcessSteps } from "@/components/avalanche-site";
import { getArticleBySlug } from "@/content/articles";
import { getCaseStudyBySlug } from "@/content/case-studies";
import type { Service } from "@/content/services";
import { trackEvent } from "@/lib/analytics";

export function ServiceDetailPage({ service }: { service: Service }) {
  const relatedArticles = service.relatedArticleSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((article) => article !== undefined);
  const relatedCaseStudies = service.relatedCaseStudySlugs
    .map((slug) => getCaseStudyBySlug(slug))
    .filter((caseStudy) => caseStudy !== undefined);

  return (
    <main id="main-content">
      <PageHero
        title={service.h1}
        description={service.summary}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
      >
        <Button asChild className="av-button av-button-primary">
          <Link
            to="/contact"
            onClick={() =>
              trackEvent("service_enquiry_click", {
                service: service.slug,
                page_location: `/services/${service.slug}`,
              })
            }
          >
            Talk about {service.title.toLowerCase()}
          </Link>
        </Button>
      </PageHero>

      <section className="av-section">
        <div className="av-wrap av-split">
          <div>
            <h2>What this service includes</h2>
            <ul className="av-detail-list">
              {service.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="av-service-spec">
            <h2>Who it is for</h2>
            <p>{service.bestFor}</p>
            <h2>What you receive</h2>
            <ul className="av-detail-list">
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="av-section">
        <div className="av-wrap">
          <header className="av-section-heading">
            <h2>How a {service.title.toLowerCase()} project runs</h2>
            <p>Clear stages, agreed deliverables and no surprise hand-offs.</p>
          </header>
          <ProcessSteps />
        </div>
      </section>

      <section className="av-section">
        <div className="av-wrap">
          <header className="av-section-heading">
            <h2>Related reading and work</h2>
            <p>See how the thinking connects to the rest of the studio.</p>
          </header>
          <div className="av-related-grid">
            {relatedArticles.map((article) => (
              <Link
                className="av-related-card"
                key={article.slug}
                to="/blog/$slug"
                params={{ slug: article.slug }}
              >
                <span className="av-related-kicker">Insight</span>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <span className="av-related-link">
                  Read the article <ArrowUpRight className="av-arrow" />
                </span>
              </Link>
            ))}
            {relatedCaseStudies.map((caseStudy) => (
              <Link
                className="av-related-card"
                key={caseStudy.slug}
                to="/portfolio/$slug"
                params={{ slug: caseStudy.slug }}
              >
                <span className="av-related-kicker">Case study</span>
                <h3>{caseStudy.title}</h3>
                <p>{caseStudy.summary}</p>
                <span className="av-related-link">
                  Read the case study <ArrowUpRight className="av-arrow" />
                </span>
              </Link>
            ))}
            {relatedCaseStudies.length === 0 ? (
              <Link className="av-related-card" to="/portfolio">
                <span className="av-related-kicker">Work</span>
                <h3>See recent projects</h3>
                <p>Browse the portfolio to see how design, code and measurement meet.</p>
                <span className="av-related-link">
                  Visit the portfolio <ArrowUpRight className="av-arrow" />
                </span>
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section className="av-section">
        <div className="av-wrap">
          <header className="av-section-heading">
            <h2>Common questions</h2>
            <p>Short answers to what clients usually ask before starting.</p>
          </header>
          <div className="av-faq-list">
            {service.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactCta
        title={`Ready to talk about ${service.title.toLowerCase()}?`}
        description="Send a few details and we will reply within one business day with next steps and a rough timeline."
        label="Start the conversation"
      />
    </main>
  );
}

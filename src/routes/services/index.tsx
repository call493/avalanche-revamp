import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { ContactCta, PageHero, ProcessSteps, pageHead } from "@/components/avalanche-site";
import { services } from "@/content/services";

export const Route = createFileRoute("/services/")({
  component: ServicesPage,
  head: () =>
    pageHead({
      path: "/services",
      title: "Web Design, Development & Analytics Services | Avalanche Revamp",
      description:
        "Explore Avalanche Revamp’s graphic design, web development and web analytics services, with clear deliverables and a connected process.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
      ],
    }),
});

function ServicesPage() {
  return (
    <main id="main-content">
      <PageHero
        title="Design, build and measure, under one roof."
        description="Pick one service or combine all three. Every project starts with a conversation about your goals, not a template."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <section className="av-section">
        <div className="av-wrap">
          {services.map((service) => (
            <article className="av-service-detail av-split" id={service.slug} key={service.title}>
              <div>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <Button asChild className="av-button av-button-outline">
                  <Link to="/services/$slug" params={{ slug: service.slug }}>
                    Explore {service.title.toLowerCase()}
                  </Link>
                </Button>
              </div>
              <div className="av-service-spec">
                <h3>What you get</h3>
                <ul className="av-detail-list">
                  {service.includes.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <p>
                  <strong>Best for</strong>
                  <br />
                  {service.bestFor}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="av-section">
        <div className="av-wrap">
          <header className="av-section-heading">
            <h2>How a project runs</h2>
            <p>The same five stages whichever service you choose.</p>
          </header>
          <ProcessSteps />
        </div>
      </section>
      <ContactCta
        title="Not sure which service you need?"
        description="Tell us where you are stuck and we will suggest a starting point, free of charge."
        label="Book a free consultation"
      />
    </main>
  );
}

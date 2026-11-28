import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { ContactCta, PageHero, pageHead, ProcessSteps } from "@/components/avalanche-site";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () =>
    pageHead(
      "/services",
      "Services | Avalanche Revamp",
      "Graphic design, web development, and web analytics from one connected team.",
    ),
});

const services = [
  {
    id: "graphic-design",
    title: "Graphic design",
    description:
      "A brand people remember is consistent everywhere they meet it. We build identities and layouts that work on a business card, a social post and a website, and we hand over the files and guidelines so your team can use them with confidence.",
    details: [
      "Logo and brand identity system",
      "Colors, typography and usage guidelines",
      "Marketing and print material",
      "Social media templates",
      "Interface and UX design for web and apps",
    ],
    bestFor:
      "New businesses launching a brand, and established businesses whose look no longer matches the quality of their work.",
  },
  {
    id: "web-development",
    title: "Web development",
    description:
      "We build websites and web applications that stay fast as traffic and content grow. That means clean code, sensible hosting, caching, security hardening and a setup your team can manage without calling us for every change.",
    details: [
      "Custom websites and web applications",
      "Joomla and WordPress builds, with training",
      "E-commerce and payment integrations",
      "Speed, security and accessibility checks",
      "Hosting setup, backups and ongoing maintenance",
    ],
    bestFor:
      "Businesses outgrowing a template site, and teams that need a reliable platform they can build on for years.",
  },
  {
    id: "web-analytics",
    title: "Web analytics",
    description:
      "Traffic numbers on their own do not help you decide anything. We set up tracking around what matters to your business, such as enquiries, sales and sign-ups, and report on it in plain language with clear next steps.",
    details: [
      "GA4 and tag manager setup",
      "Conversion and event tracking",
      "Dashboards for your key numbers",
      "Monthly reports with recommendations",
      "A/B testing support",
    ],
    bestFor: "Businesses spending on marketing without a clear view of what is paying back.",
  },
];

function ServicesPage() {
  return (
    <main id="main-content">
      <PageHero
        title="Design, build and measure, under one roof."
        description="Pick one service or combine all three. Every project starts with a conversation about your goals, not a template."
      />
      <section className="av-section">
        <div className="av-wrap">
          {services.map((service) => (
            <article className="av-service-detail av-split" id={service.id} key={service.title}>
              <div>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <Button asChild className="av-button av-button-outline">
                  <Link to="/contact">Ask about {service.title.toLowerCase()}</Link>
                </Button>
              </div>
              <div className="av-service-spec">
                <h3>What you get</h3>
                <ul className="av-detail-list">
                  {service.details.map((detail) => (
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

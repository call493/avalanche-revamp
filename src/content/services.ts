import { ORGANIZATION_ID, absoluteUrl } from "./site";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  summary: string;
  description: string;
  homeDescription: string;
  includes: readonly string[];
  deliverables: readonly string[];
  bestFor: string;
  faqs: readonly ServiceFaq[];
  relatedArticleSlugs: readonly string[];
  relatedCaseStudySlugs: readonly string[];
}

export const graphicDesignService: Service = {
  slug: "graphic-design",
  title: "Graphic design",
  metaTitle: "Graphic Design Services | Brand Identity & Design Systems | Avalanche Revamp",
  metaDescription:
    "Brand identity, logo design, marketing material and design systems from Avalanche Revamp. Build a consistent look for print, social and web.",
  h1: "Graphic design that makes your brand easy to recognize.",
  summary:
    "A brand people remember is consistent everywhere they meet it. We build identities and layouts that work on a business card, a social post and a website, and we hand over the files and guidelines so your team can use them with confidence.",
  description:
    "A brand people remember is consistent everywhere they meet it. We build identities and layouts that work on a business card, a social post and a website, and we hand over the files and guidelines so your team can use them with confidence.",
  homeDescription:
    "Brand identity, marketing material and interfaces that make you memorable and drive leads.",
  includes: [
    "Logo and brand identity system",
    "Colors, typography and usage guidelines",
    "Marketing and print material",
    "Social media templates",
    "Interface and UX design for web and apps",
  ],
  deliverables: [
    "Logo and brand identity files",
    "Brand guidelines covering color, type and usage",
    "Print and social media templates",
    "Web and app interface designs",
  ],
  bestFor:
    "New businesses launching a brand, and established businesses whose look no longer matches the quality of their work.",
  faqs: [
    {
      question: "What do I receive at the end of a graphic design project?",
      answer:
        "You receive the final design files and brand guidelines covering color, typography and usage, so your team can apply the work consistently.",
    },
    {
      question: "Can you design for both print and digital?",
      answer:
        "Yes. We build identities and layouts that work on a business card, a social post and a website, rather than treating each placement as a separate design.",
    },
    {
      question: "Do you work with established brands?",
      answer:
        "Yes. We work with established businesses whose look no longer matches the quality of their work, as well as new businesses launching a brand.",
    },
  ],
  relatedArticleSlugs: ["brand-identity-checklist"],
  relatedCaseStudySlugs: [],
};

export const webDevelopmentService: Service = {
  slug: "web-development",
  title: "Web development",
  metaTitle: "Web Development Services | Fast, Scalable Websites | Avalanche Revamp",
  metaDescription:
    "Custom websites, web applications, Joomla and WordPress builds, e-commerce, performance, security and maintenance from Avalanche Revamp.",
  h1: "Web development built for speed, growth and easy upkeep.",
  summary:
    "We build websites and web applications that stay fast as traffic and content grow. That means clean code, sensible hosting, caching, security hardening and a setup your team can manage without calling us for every change.",
  description:
    "We build websites and web applications that stay fast as traffic and content grow. That means clean code, sensible hosting, caching, security hardening and a setup your team can manage without calling us for every change.",
  homeDescription:
    "Websites and web applications built on scalable architectures, tested for speed and security, and ready for ten times today's traffic.",
  includes: [
    "Custom websites and web applications",
    "Joomla and WordPress builds, with training",
    "E-commerce and payment integrations",
    "Speed, security and accessibility checks",
    "Hosting setup, backups and ongoing maintenance",
  ],
  deliverables: [
    "A production-ready website or web application",
    "Responsive layouts and tested page templates",
    "Hosting, caching and backup setup",
    "A handover session and documentation for your team",
  ],
  bestFor:
    "Businesses outgrowing a template site, and teams that need a reliable platform they can build on for years.",
  faqs: [
    {
      question: "Can you rebuild an existing site without losing its content?",
      answer:
        "Yes. We review the existing structure and content first, then plan the rebuild so pages, links and working content can move to the new setup deliberately.",
    },
    {
      question: "Do you work with Joomla and WordPress?",
      answer:
        "Yes. We build and maintain Joomla and WordPress sites, and we include training so your team can manage routine content changes.",
    },
    {
      question: "How do you approach performance?",
      answer:
        "We plan for speed from the start: clean markup, appropriate caching, compressed images and a hosting setup that matches the traffic you expect.",
    },
  ],
  relatedArticleSlugs: ["website-growth"],
  relatedCaseStudySlugs: ["braxton-mandara"],
};

export const webAnalyticsService: Service = {
  slug: "web-analytics",
  title: "Web analytics",
  metaTitle: "Web Analytics Services | GA4 Tracking & Reporting | Avalanche Revamp",
  metaDescription:
    "GA4 and Tag Manager setup, conversion tracking, dashboards and monthly reporting that show what is working on your website.",
  h1: "Web analytics that tell you what to do next.",
  summary:
    "Traffic numbers on their own do not help you decide anything. We set up tracking around what matters to your business, such as enquiries, sales and sign-ups, and report on it in plain language with clear next steps.",
  description:
    "Traffic numbers on their own do not help you decide anything. We set up tracking around what matters to your business, such as enquiries, sales and sign-ups, and report on it in plain language with clear next steps.",
  homeDescription:
    "Tracking and reporting that show which pages, campaigns and designs earn their keep, explained in plain language.",
  includes: [
    "GA4 and tag manager setup",
    "Conversion and event tracking",
    "Dashboards for your key numbers",
    "Monthly reports with recommendations",
    "A/B testing support",
  ],
  deliverables: [
    "A configured GA4 property and event plan",
    "Conversion tracking for enquiries, sales or sign-ups",
    "A dashboard for the numbers you review regularly",
    "A monthly report with plain-language recommendations",
  ],
  bestFor: "Businesses spending on marketing without a clear view of what is paying back.",
  faqs: [
    {
      question: "Do we need to replace our current analytics setup?",
      answer:
        "Not necessarily. We review what is already collecting data, keep what is useful and fix the gaps that stop you from seeing enquiries or sales clearly.",
    },
    {
      question: "What can you track beyond page views?",
      answer:
        "We can track enquiries, sales, sign-ups, calls, email clicks and other actions that matter to your business, depending on how your site is built.",
    },
    {
      question: "Will the reports be understandable without an analyst?",
      answer:
        "Yes. Reports are written in plain language, with the key numbers and clear next steps rather than an unsorted export of charts.",
    },
  ],
  relatedArticleSlugs: ["ga4-events-service-business", "website-growth"],
  relatedCaseStudySlugs: [],
};

export const services = [graphicDesignService, webDevelopmentService, webAnalyticsService];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.summary,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: { "@id": ORGANIZATION_ID },
    areaServed: "Worldwide",
  };
}

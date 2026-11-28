import { ORGANIZATION_ID, absoluteUrl } from "./site";

export interface CaseStudy {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  client: string;
  summary: string;
  context: string;
  problem: readonly string[];
  approach: readonly string[];
  outcome: readonly string[];
  technologies: readonly string[];
  relatedServiceSlugs: readonly string[];
  relatedArticleSlugs: readonly string[];
  externalUrl: string;
  externalLabel: string;
}

export const braxtonMandaraCaseStudy: CaseStudy = {
  slug: "braxton-mandara",
  title: "Braxton Mandara developer portfolio",
  metaTitle: "Braxton Mandara Portfolio Case Study | Avalanche Revamp",
  metaDescription:
    "How Avalanche Revamp rebuilt a developer portfolio for faster page loads using a scalable setup and WebP image formats.",
  client: "Braxton Mandara",
  summary: "A developer portfolio rebuilt for faster page loads.",
  context:
    "Braxton Mandara is a developer whose portfolio site presents his work to prospective clients and collaborators.",
  problem: [
    "The existing portfolio had slow page loads and longer waits than a portfolio should ask of visitors.",
  ],
  approach: [
    "We rebuilt the site on a scalable setup.",
    "We used WebP image formats to reduce the weight of the site’s imagery.",
  ],
  outcome: ["Faster page loads."],
  technologies: ["WebP images", "Scalable web setup"],
  relatedServiceSlugs: ["web-development"],
  relatedArticleSlugs: ["website-growth"],
  externalUrl: "https://call493.github.io/mandara",
  externalLabel: "Visit the Braxton Mandara portfolio",
};

export const caseStudies = [braxtonMandaraCaseStudy];

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}

export function caseStudySchema(caseStudy: CaseStudy) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: caseStudy.title,
    description: caseStudy.metaDescription,
    url: absoluteUrl(`/portfolio/${caseStudy.slug}`),
    creator: { "@id": ORGANIZATION_ID },
    about: caseStudy.client,
    keywords: caseStudy.technologies.join(", "),
  };
}

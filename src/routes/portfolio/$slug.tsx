import { createFileRoute, notFound } from "@tanstack/react-router";

import { CaseStudyPage } from "@/components/case-study-page";
import { pageHead } from "@/components/avalanche-site";
import { caseStudySchema, getCaseStudyBySlug } from "@/content/case-studies";

export const Route = createFileRoute("/portfolio/$slug")({
  loader: ({ params }) => {
    const caseStudy = getCaseStudyBySlug(params.slug);
    if (!caseStudy) throw notFound();
    return { caseStudy };
  },
  head: ({ params }) => {
    const caseStudy = getCaseStudyBySlug(params.slug);
    if (!caseStudy) {
      return {
        meta: [
          { title: "Case study not found | Avalanche Revamp" },
          { name: "robots", content: "noindex" },
        ],
      };
    }

    return pageHead({
      path: `/portfolio/${caseStudy.slug}`,
      title: caseStudy.metaTitle,
      description: caseStudy.metaDescription,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Portfolio", path: "/portfolio" },
        { name: caseStudy.title, path: `/portfolio/${caseStudy.slug}` },
      ],
      schema: [caseStudySchema(caseStudy)],
    });
  },
  component: CaseStudyRoute,
});

function CaseStudyRoute() {
  const { caseStudy } = Route.useLoaderData();
  return <CaseStudyPage caseStudy={caseStudy} />;
}

import { createFileRoute, notFound } from "@tanstack/react-router";

import { ServiceDetailPage } from "@/components/service-detail-page";
import { pageHead } from "@/components/avalanche-site";
import { getServiceBySlug, serviceSchema } from "@/content/services";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getServiceBySlug(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ params }) => {
    const service = getServiceBySlug(params.slug);
    if (!service) {
      return {
        meta: [
          { title: "Service not found | Avalanche Revamp" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    return pageHead({
      path: `/services/${service.slug}`,
      title: service.metaTitle,
      description: service.metaDescription,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.title, path: `/services/${service.slug}` },
      ],
      schema: [serviceSchema(service)],
    });
  },
  component: ServiceRoute,
});

function ServiceRoute() {
  const { service } = Route.useLoaderData();
  return <ServiceDetailPage service={service} />;
}

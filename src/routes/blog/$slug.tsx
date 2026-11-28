import { createFileRoute, notFound } from "@tanstack/react-router";

import { ArticlePage } from "@/components/article-page";
import { pageHead } from "@/components/avalanche-site";
import { articleSchema, getArticleBySlug } from "@/content/articles";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const article = getArticleBySlug(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ params }) => {
    const article = getArticleBySlug(params.slug);
    if (!article) {
      return {
        meta: [
          { title: "Article not found | Avalanche Revamp" },
          { name: "robots", content: "noindex" },
        ],
      };
    }

    return pageHead({
      path: `/blog/${article.slug}`,
      title: article.metaTitle,
      description: article.metaDescription,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Insights", path: "/blog" },
        { name: article.title, path: `/blog/${article.slug}` },
      ],
      schema: [articleSchema(article)],
    });
  },
  component: ArticleRoute,
});

function ArticleRoute() {
  const { article } = Route.useLoaderData();
  return <ArticlePage article={article} />;
}

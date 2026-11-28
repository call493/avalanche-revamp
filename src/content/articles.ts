import { ORGANIZATION_ID, absoluteUrl, imageUrl } from "./site";

export interface ArticleSection {
  heading?: string;
  paragraphs?: readonly string[];
  quote?: string;
  list?: readonly string[];
}

export interface Article {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  sections: readonly ArticleSection[];
  relatedServiceSlugs: readonly string[];
  visualLabel: string;
  tone: "mint" | "saffron" | "ink";
}

export const websiteGrowthArticle: Article = {
  slug: "website-growth",
  title: "5 signs your website can’t handle growth",
  metaTitle: "5 Signs Your Website Can’t Handle Growth | Avalanche Revamp",
  metaDescription:
    "Five warning signs your website is nearing its limit, and how to strengthen its architecture before traffic grows.",
  excerpt: "Five warning signs your website is nearing its limit, and what to check first.",
  publishedAt: "2026-10-22",
  visualLabel: "Growth",
  tone: "mint",
  relatedServiceSlugs: ["web-development", "web-analytics"],
  sections: [
    {
      paragraphs: [
        "Your website works fine today. The question is whether it will still work when traffic doubles, your catalog grows, or a marketing campaign sends ten times the usual visitors in one afternoon. Here are five warning signs that your site is already near its limit.",
        "Most digital growth problems don’t announce themselves with a sudden crash. Instead, they start as small, creeping frustrations: a page that takes three seconds to load instead of one, a checkout form that stalls on mobile, or an analytics dashboard that reports rising traffic but falling conversion rates.",
      ],
    },
    {
      heading: "1. Database queries spike under concurrent load",
      paragraphs: [
        "When you have twenty visitors browsing your site at once, almost any database structure will hold up. When that number jumps to two hundred concurrent users—each triggering multiple dynamic queries for menus, user sessions, and related products—unoptimized SQL queries start queuing.",
        "If your server CPU spikes every time you run a minor promotion, your database architecture is buckling under concurrency.",
      ],
    },
    {
      heading: "2. Static assets aren’t cached or offloaded",
      paragraphs: [
        "Are your high-resolution images, brand vectors, and JavaScript bundles being served directly from your core application server every single time? If so, you are wasting valuable processing power.",
        "A growing site needs a robust caching layer and ideally a Content Delivery Network (CDN) to handle static assets closer to your users, leaving your server free to handle dynamic application logic.",
      ],
    },
    {
      heading: "3. Mobile layout shifts and layout thrashing",
      paragraphs: [
        "Growth usually brings a shift in audience demographics, often skewing heavily toward mobile traffic. If your CSS relies on heavy inline layout calculations or unoptimized grid structures, mobile browsers will struggle to render pages smoothly.",
      ],
      quote:
        "Growth doesn’t break a good website overnight; it exposes the structural shortcuts you took six months ago.",
    },
    {
      heading: "4. Third-party script bloat",
      paragraphs: [
        "Every time you add a marketing pixel, a live chat widget, a heat-mapping tool, or a social embed, you are inviting external dependencies onto your pages. When traffic scales, a single sluggish third-party script can block your main thread and freeze your entire user interface.",
      ],
    },
    {
      heading: "5. Lack of monitoring and proactive error logging",
      paragraphs: [
        "If the only way you find out about a broken checkout flow or a 500 server error is when an angry customer emails you, you lack proper visibility. Scaling requires telemetry—real-time tracking that flags errors, slow queries, and latency spikes before they cost you revenue.",
      ],
    },
    {
      heading: "How to fix your architecture before it breaks",
      paragraphs: [
        "Scaling a website doesn’t always require a complete from-scratch rebuild. Often, it starts with an objective audit of your current bottlenecks: reviewing database indexing, implementing proper page caching, cleaning up extension bloat, and ensuring your hosting environment matches your traffic realities.",
        "If you suspect your current setup is nearing its tipping point, get in touch with our team for a comprehensive performance review.",
      ],
    },
  ],
};

export const brandIdentityChecklistArticle: Article = {
  slug: "brand-identity-checklist",
  title: "A brand identity checklist before you redesign your website",
  metaTitle: "Brand Identity Checklist Before a Website Redesign | Avalanche Revamp",
  metaDescription:
    "A practical checklist for settling your logo, colors, typography and brand rules before a website redesign begins.",
  excerpt:
    "Settle the brand decisions that a website redesign depends on before the first layout is drawn.",
  publishedAt: "2026-11-12",
  visualLabel: "Brand",
  tone: "saffron",
  relatedServiceSlugs: ["graphic-design", "web-development"],
  sections: [
    {
      paragraphs: [
        "A website redesign is easier when the brand is settled first. If the logo, colors and type are still changing while layouts are being approved, every page becomes a moving target.",
        "This checklist is the short version of what we ask clients to confirm before a redesign starts.",
      ],
    },
    {
      heading: "1. Decide what the brand needs to say",
      paragraphs: [
        "Write down the audience you serve, the work you want more of and the feeling you want a first-time visitor to leave with. A clear sentence for each is enough to guide design decisions later.",
      ],
    },
    {
      heading: "2. Check the logo at every size",
      paragraphs: [
        "A logo has to work on a business card, a social post, a website header and a favicon. If it only reads at one size, the rest of the identity will keep bending around it.",
      ],
    },
    {
      heading: "3. Set a small, repeatable color and type system",
      paragraphs: [
        "Choose a focused palette and a small set of type styles, then write down how each one is used. A system your team can repeat is more valuable than a collection of one-off choices.",
      ],
    },
    {
      heading: "4. Gather the assets you already have",
      paragraphs: [
        "Collect the current logo files, photography, product images and any brand guidelines. Knowing what already exists prevents the redesign from turning into an accidental rebrand.",
      ],
    },
    {
      heading: "5. Write down the rules",
      paragraphs: [
        "Usage guidelines do not need to be a large document. They do need to answer the questions your team will ask: which logo goes where, which color is used for calls to action and which type style is used for headings.",
      ],
    },
    {
      heading: "Where to start",
      paragraphs: [
        "If your brand still feels unresolved, start with the identity before the website. If the identity is solid, the redesign can focus on structure, content and performance instead of relitigating the logo.",
      ],
    },
  ],
};

export const ga4EventsArticle: Article = {
  slug: "ga4-events-service-business",
  title: "The GA4 events a service business should track first",
  metaTitle: "GA4 Events for Service Businesses | Avalanche Revamp",
  metaDescription:
    "A practical starting point for GA4 event tracking: enquiries, calls, email clicks and the actions that lead to a conversation.",
  excerpt:
    "Start with the actions that lead to a conversation, not with a dashboard full of page views.",
  publishedAt: "2026-11-20",
  visualLabel: "GA4",
  tone: "ink",
  relatedServiceSlugs: ["web-analytics", "web-development"],
  sections: [
    {
      paragraphs: [
        "A service business does not usually need hundreds of events. It needs a small set that shows how people move from finding the site to starting a conversation.",
        "Start with the actions below, then add more only when a real decision depends on them.",
      ],
    },
    {
      heading: "1. Enquiries and form completions",
      paragraphs: [
        "Track when a contact form is submitted, including which service the visitor selected if the form asks. This is the closest signal to a lead that a website can usually provide.",
      ],
    },
    {
      heading: "2. Email and phone clicks",
      paragraphs: [
        "If people can email or call directly, track those clicks as separate events. They are often the shortest path from interest to a conversation.",
      ],
    },
    {
      heading: "3. Service page calls to action",
      paragraphs: [
        "Track clicks on the main call to action on each service page. That shows which services attract enquiries, not just which pages get traffic.",
      ],
    },
    {
      heading: "4. Outbound portfolio and social links",
      paragraphs: [
        "If your work lives on another domain, or if you send visitors to social profiles, track those exits. They tell you which proof points people actually follow.",
      ],
    },
    {
      heading: "5. Search Console connection",
      paragraphs: [
        "Connect Google Search Console to GA4 so search queries and landing pages can be reviewed together. The useful question is not only how much traffic arrived, but which pages and queries led to an enquiry.",
      ],
    },
    {
      heading: "Keep the event names boring",
      paragraphs: [
        "Use a small, consistent naming convention and document what each event means. A simple set that everyone understands is more useful than a large set that only one person can explain.",
      ],
    },
    {
      heading: "Review monthly, not daily",
      paragraphs: [
        "A monthly review is enough to spot a page that attracts visitors but not enquiries, or a service that deserves more visibility. Daily checking usually produces anxiety rather than decisions.",
      ],
    },
  ],
};

export const articles = [
  ga4EventsArticle,
  brandIdentityChecklistArticle,
  websiteGrowthArticle,
].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function articleSchema(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.metaDescription,
    url: absoluteUrl(`/blog/${article.slug}`),
    mainEntityOfPage: absoluteUrl(`/blog/${article.slug}`),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    image: imageUrl(),
    author: {
      "@type": "Organization",
      name: "Avalanche Revamp",
      url: absoluteUrl("/"),
    },
    publisher: { "@id": ORGANIZATION_ID },
  };
}

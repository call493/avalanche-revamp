import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { ContactCta, PageHero, pageHead } from "@/components/avalanche-site";

export const Route = createFileRoute("/website-growth")({
  component: WebsiteGrowthPage,
  head: () =>
    pageHead(
      "/website-growth",
      "5 signs your website can’t handle growth | Avalanche Revamp",
      "Five warning signs your website is nearing its limit, and how to strengthen its architecture before traffic grows.",
      "article",
    ),
});

function WebsiteGrowthPage() {
  return (
    <main id="main-content">
      <PageHero
        title="5 signs your website can’t handle growth"
        description="Published 22 October 2026 · Avalanche Revamp Insights"
      />
      <section className="av-section">
        <article className="av-wrap av-article">
          <p>
            Your website works fine today. The question is whether it will still work when traffic
            doubles, your catalog grows, or a marketing campaign sends ten times the usual visitors
            in one afternoon. Here are five warning signs that your site is already near its limit.
          </p>
          <p>
            Most digital growth problems don&apos;t announce themselves with a sudden crash.
            Instead, they start as small, creeping frustrations: a page that takes three seconds to
            load instead of one, a checkout form that stalls on mobile, or an analytics dashboard
            that reports rising traffic but falling conversion rates.
          </p>
          <h2>1. Database queries spike under concurrent load</h2>
          <p>
            When you have twenty visitors browsing your site at once, almost any database structure
            will hold up. When that number jumps to two hundred concurrent users—each triggering
            multiple dynamic queries for menus, user sessions, and related products—unoptimized SQL
            queries start queuing.
          </p>
          <p>
            If your server CPU spikes every time you run a minor promotion, your database
            architecture is buckling under concurrency.
          </p>
          <h2>2. Static assets aren&apos;t cached or offloaded</h2>
          <p>
            Are your high-resolution images, brand vectors, and JavaScript bundles being served
            directly from your core application server every single time? If so, you are wasting
            valuable processing power.
          </p>
          <p>
            A growing site needs a robust caching layer and ideally a Content Delivery Network (CDN)
            to handle static assets closer to your users, leaving your server free to handle dynamic
            application logic.
          </p>
          <h2>3. Mobile layout shifts and layout thrashing</h2>
          <p>
            Growth usually brings a shift in audience demographics, often skewing heavily toward
            mobile traffic. If your CSS relies on heavy inline layout calculations or unoptimized
            grid structures, mobile browsers will struggle to render pages smoothly.
          </p>
          <blockquote>
            “Growth doesn&apos;t break a good website overnight; it exposes the structural shortcuts
            you took six months ago.”
          </blockquote>
          <h2>4. Third-party script bloat</h2>
          <p>
            Every time you add a marketing pixel, a live chat widget, a heat-mapping tool, or a
            social embed, you are inviting external dependencies onto your pages. When traffic
            scales, a single sluggish third-party script can block your main thread and freeze your
            entire user interface.
          </p>
          <h2>5. Lack of monitoring and proactive error logging</h2>
          <p>
            If the only way you find out about a broken checkout flow or a 500 server error is when
            an angry customer emails you, you lack proper visibility. Scaling requires
            telemetry—real-time tracking that flags errors, slow queries, and latency spikes before
            they cost you revenue.
          </p>
          <div className="av-article-end">
            <h2>How to fix your architecture before it breaks</h2>
            <p>
              Scaling a website doesn&apos;t always require a complete from-scratch rebuild. Often,
              it starts with an objective audit of your current bottlenecks: reviewing database
              indexing, implementing proper page caching, cleaning up extension bloat, and ensuring
              your hosting environment matches your traffic realities.
            </p>
            <p>
              If you suspect your current setup is nearing its tipping point, get in touch with our
              team for a comprehensive performance review.
            </p>
            <Button asChild className="av-button av-button-outline">
              <Link to="/blog">Back to all articles</Link>
            </Button>
          </div>
        </article>
      </section>
      <ContactCta
        title="Need a performance review?"
        description="Tell us where your site is slowing down and we will suggest a starting point."
        label="Start the conversation"
      />
    </main>
  );
}

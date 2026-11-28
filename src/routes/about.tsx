import { createFileRoute } from "@tanstack/react-router";

import { ContactCta, PageHero, pageHead } from "@/components/avalanche-site";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () =>
    pageHead({
      path: "/about",
      title: "About Avalanche Revamp | Design, Code and Measurement",
      description:
        "Meet the small team bringing brand design, web engineering and analytics together for growing businesses.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ],
    }),
});

function AboutPage() {
  return (
    <main id="main-content">
      <PageHero
        title="A small team that cares how it looks and how it runs."
        description="Avalanche Revamp brings design and engineering together, so the brands we create and the sites we build are made for each other."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <section className="av-section">
        <div className="av-wrap av-split">
          <div className="av-story-copy">
            <h2>Our story</h2>
            <p>
              Avalanche Revamp started in 2024 when{" "}
              <a href="https://call493.github.io/mandara">Braxton Mandara</a> noticed that good
              design was often wasted on slow, fragile websites, and solid websites were let down by
              weak branding. Clients were juggling separate designers, developers and analysts who
              rarely talked to each other.
            </p>
            <p>
              We set out to fix that by putting all three disciplines in one team. Today we work
              with start-ups, retailers and professional firms to build brands and web platforms
              that look sharp, load fast and can be measured.
            </p>
            <p>
              We stay small on purpose. You work directly with the people doing the work, and we
              only take on projects where we can make a real difference.
            </p>
          </div>
          <dl className="av-facts">
            <div>
              <dt>Founded</dt>
              <dd>2024</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>Nyeri, Kenya, working with clients locally and worldwide</dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>React, Typescript, PHP, MySQL, HTML, CSS, JS, Joomla, WordPress, Figma, GA4</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="av-section">
        <div className="av-wrap">
          <header className="av-section-heading">
            <h2>How we work</h2>
          </header>
          <div className="av-points">
            <article className="av-point">
              <h3>Plain language</h3>
              <p>We explain options, trade-offs and costs in terms you can act on.</p>
            </article>
            <article className="av-point">
              <h3>Fixed scope, clear price</h3>
              <p>You know what you are getting, when, and for how much, before we start.</p>
            </article>
            <article className="av-point">
              <h3>Honest advice</h3>
              <p>
                If something will not work for your goals, we say so, even when it means a smaller
                project.
              </p>
            </article>
            <article className="av-point">
              <h3>Measured results</h3>
              <p>We agree on success measures at the start and report against them after launch.</p>
            </article>
          </div>
        </div>
      </section>
      <ContactCta
        title="Let’s see if we are a good fit."
        description="A short call is enough to find out. No pressure and no obligation."
        label="Book a free consultation"
      />
    </main>
  );
}

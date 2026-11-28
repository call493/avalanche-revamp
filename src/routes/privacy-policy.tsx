import { createFileRoute } from "@tanstack/react-router";

import { PageHero, pageHead } from "@/components/avalanche-site";
import { SITE_EMAIL } from "@/content/site";

export const Route = createFileRoute("/privacy-policy")({
  component: PrivacyPolicyPage,
  head: () =>
    pageHead({
      path: "/privacy-policy",
      title: "Privacy Policy | Avalanche Revamp",
      description:
        "How Avalanche Revamp handles the information you send through this website and by email.",
      noindex: true,
    }),
});

function PrivacyPolicyPage() {
  return (
    <main id="main-content">
      <PageHero
        title="Privacy policy"
        description="How we handle the information you send through this website and by email."
      />
      <section className="av-section">
        <div className="av-wrap av-article-layout">
          <article className="av-article">
            <p>Last updated: 28 November 2026</p>

            <h2>What we collect</h2>
            <p>
              This site does not create accounts. When you use the contact form, your browser
              prepares an email draft with the details you entered. We receive those details only if
              you send the email. We also receive your email address and message if you contact us
              directly.
            </p>
            <p>
              If analytics is enabled on the site, we may collect aggregate information about pages
              visited, referral sources, device type and approximate location. We use this to
              understand how the site is used and to improve it.
            </p>

            <h2>How we use it</h2>
            <p>
              We use the information you send to reply to your enquiry, prepare a proposal and
              provide the services you ask for. We use aggregate analytics to understand which pages
              and services are useful.
            </p>

            <h2>Sharing</h2>
            <p>
              We do not sell personal information. We may use service providers for hosting, email
              and analytics, and those providers process data on our behalf. We may disclose
              information if the law requires it.
            </p>

            <h2>Retention and your choices</h2>
            <p>
              We keep enquiry correspondence for as long as needed to respond and maintain a record
              of the work. You can ask us to correct or delete the information you have sent by
              emailing <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about this policy can be sent to{" "}
              <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}

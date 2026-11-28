import { useEffect, useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { ContactCta, PageHero, pageHead } from "@/components/avalanche-site";

const services = [
  "Graphic design",
  "Web development",
  "Web analytics",
  "A mix of these",
  "Not sure yet",
] as const;
const budgets = [
  "Small (under KES 50000)",
  "Medium (KES 51000 to 100000)",
  "Larger (over KES 100000)",
  "Not sure yet",
] as const;

const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  company: z.string().trim().max(150),
  service: z.enum(services),
  budget: z.enum(budgets),
  message: z.string().trim().min(1).max(2000),
});

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () =>
    pageHead(
      "/contact",
      "Contact | Avalanche Revamp",
      "Tell Avalanche Revamp what you are building and get next steps within one business day.",
    ),
});

function ContactPage() {
  const [error, setError] = useState("");
  const [emailDraft, setEmailDraft] = useState<string | null>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (emailDraft) successHeadingRef.current?.focus();
  }, [emailDraft]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    const parsed = contactSchema.safeParse(Object.fromEntries(new FormData(form).entries()));

    if (!parsed.success) {
      setError("Please check your name, email address, and project details.");
      return;
    }

    const { name, email, company, service, budget, message } = parsed.data;
    const params = new URLSearchParams({
      subject: `Project enquiry from ${name}`,
      body: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || "Not provided"}`,
        `What do you need?: ${service}`,
        `Budget range: ${budget}`,
        "",
        message,
      ].join("\n"),
    });
    setEmailDraft(`mailto:braxtonmandara254@gmail.com?${params.toString()}`);
  }

  return (
    <main id="main-content">
      <PageHero
        title="Tell us what you are building."
        description="Share a few details and we will reply within one business day with next steps and a rough timeline."
      />
      <section className="av-section">
        <div className="av-wrap av-contact-grid">
          <aside className="av-contact-info">
            <h2>Talk to us directly</h2>
            <dl className="av-contact-details">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href="mailto:braxtonmandara254@gmail.com">braxtonmandara254@gmail.com</a>
                </dd>
              </div>
              <div>
                <dt>Phone and WhatsApp</dt>
                <dd>
                  <a href="tel:+254114391130">+254 114 391 130</a>
                </dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>Monday to Friday, 8:00 to 17:00</dd>
              </div>
              <div>
                <dt>Response time</dt>
                <dd>Within one business day</dd>
              </div>
            </dl>
            <h2>What happens next</h2>
            <ol className="av-contact-steps">
              <li>We read your message and reply with a few questions.</li>
              <li>We book a short call to talk through goals and budget.</li>
              <li>You receive a written proposal with scope, timeline and price.</li>
            </ol>
          </aside>

          {emailDraft ? (
            <section className="av-form-success" aria-live="polite">
              <CheckCircle2 className="av-form-success-icon" aria-hidden="true" />
              <h2 ref={successHeadingRef} tabIndex={-1}>
                Email draft ready
              </h2>
              <p>Your message has not been sent yet. Open your email app to review and send it.</p>
              <Button asChild className="av-button av-button-primary">
                <a href={emailDraft}>Open email app</a>
              </Button>
            </section>
          ) : (
            <form className="av-contact-form" onSubmit={handleSubmit} noValidate>
              <div className="av-form-row">
                <div className="av-field">
                  <label htmlFor="contact-name">Your name</label>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    maxLength={100}
                    required
                  />
                </div>
                <div className="av-field">
                  <label htmlFor="contact-email">Email address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={255}
                    required
                  />
                </div>
              </div>
              <div className="av-field">
                <label htmlFor="contact-company">Company or organization</label>
                <input
                  id="contact-company"
                  name="company"
                  autoComplete="organization"
                  maxLength={150}
                />
              </div>
              <div className="av-form-row">
                <div className="av-field">
                  <label htmlFor="contact-service">What do you need?</label>
                  <select id="contact-service" name="service" defaultValue={services[0]}>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="av-field">
                  <label htmlFor="contact-budget">Budget range</label>
                  <select id="contact-budget" name="budget" defaultValue={budgets[0]}>
                    {budgets.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="av-field">
                <label htmlFor="contact-message">Tell us about your project</label>
                <textarea id="contact-message" name="message" maxLength={2000} required />
              </div>
              {error ? (
                <p className="av-form-error" role="alert">
                  {error}
                </p>
              ) : null}
              <Button type="submit" className="av-button av-button-primary">
                Send message
              </Button>
              <p className="av-form-note">We use your details only to reply to this enquiry.</p>
            </form>
          )}
        </div>
      </section>
      <ContactCta
        title="Ready to get started?"
        description="Write to us directly and we will reply within one business day."
        label="Email Avalanche Revamp"
      />
    </main>
  );
}

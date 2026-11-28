import { useEffect, useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { ContactCta, PageHero, pageHead } from "@/components/avalanche-site";
import { trackEvent } from "@/lib/analytics";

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
  name: z.string().trim().min(1, "Enter your name.").max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .email("Enter a valid email address.")
    .max(255, "Email address is too long."),
  company: z.string().trim().max(150, "Company name is too long."),
  service: z.enum(services),
  budget: z.enum(budgets),
  message: z
    .string()
    .trim()
    .min(1, "Tell us a little about your project.")
    .max(2000, "Project details are too long."),
});

const contactFields = ["name", "email", "company", "service", "budget", "message"] as const;
type ContactField = (typeof contactFields)[number];

function isContactField(value: unknown): value is ContactField {
  return typeof value === "string" && (contactFields as readonly string[]).includes(value);
}

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () =>
    pageHead({
      path: "/contact",
      title: "Contact Avalanche Revamp | Start a Project",
      description:
        "Tell Avalanche Revamp what you are building and get next steps within one business day.",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ],
    }),
});

function ContactPage() {
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [emailDraft, setEmailDraft] = useState<string | null>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (emailDraft) successHeadingRef.current?.focus();
  }, [emailDraft]);

  useEffect(() => {
    if (error && Object.keys(fieldErrors).length === 0) setError("");
  }, [error, fieldErrors]);

  function validateField(field: ContactField, value: string) {
    const result = contactSchema.shape[field].safeParse(value);
    return result.success ? "" : (result.error.issues[0]?.message ?? "Check this field.");
  }

  function handleFieldBlur(field: ContactField, value: string) {
    const message = validateField(field, value);
    setFieldErrors((current) => {
      if (!message) {
        if (!current[field]) return current;
        const next = { ...current };
        delete next[field];
        return next;
      }
      if (current[field] === message) return current;
      return { ...current, [field]: message };
    });
  }

  function handleFieldChange(field: ContactField, value: string) {
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const message = validateField(field, value);
      const next = { ...current };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setFieldErrors({});
    const form = event.currentTarget;
    const parsed = contactSchema.safeParse(Object.fromEntries(new FormData(form).entries()));

    if (!parsed.success) {
      const nextErrors: Partial<Record<ContactField, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (isContactField(field) && !nextErrors[field]) nextErrors[field] = issue.message;
      }

      setFieldErrors(nextErrors);
      setError("Please check the highlighted fields.");

      const firstInvalid = parsed.error.issues[0]?.path[0];
      if (isContactField(firstInvalid)) {
        const element = form.elements.namedItem(firstInvalid);
        if (element instanceof HTMLElement) element.focus();
      }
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
    trackEvent("generate_lead", {
      lead_source: "contact_form_mailto",
      service,
      budget,
    });
  }

  return (
    <main id="main-content">
      <PageHero
        title="Tell us what you are building."
        description="Share a few details and we will reply within one business day with next steps and a rough timeline."
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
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
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                    onChange={(event) => handleFieldChange("name", event.currentTarget.value)}
                    onBlur={(event) => handleFieldBlur("name", event.currentTarget.value)}
                  />
                  {fieldErrors.name ? (
                    <p className="av-field-error" id="contact-name-error">
                      {fieldErrors.name}
                    </p>
                  ) : null}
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
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                    onChange={(event) => handleFieldChange("email", event.currentTarget.value)}
                    onBlur={(event) => handleFieldBlur("email", event.currentTarget.value)}
                  />
                  {fieldErrors.email ? (
                    <p className="av-field-error" id="contact-email-error">
                      {fieldErrors.email}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="av-field">
                <label htmlFor="contact-company">Company or organization</label>
                <input
                  id="contact-company"
                  name="company"
                  autoComplete="organization"
                  maxLength={150}
                  aria-invalid={Boolean(fieldErrors.company)}
                  aria-describedby={fieldErrors.company ? "contact-company-error" : undefined}
                  onChange={(event) => handleFieldChange("company", event.currentTarget.value)}
                  onBlur={(event) => handleFieldBlur("company", event.currentTarget.value)}
                />
                {fieldErrors.company ? (
                  <p className="av-field-error" id="contact-company-error">
                    {fieldErrors.company}
                  </p>
                ) : null}
              </div>
              <div className="av-form-row">
                <div className="av-field">
                  <label htmlFor="contact-service">What do you need?</label>
                  <select
                    id="contact-service"
                    name="service"
                    defaultValue={services[0]}
                    aria-invalid={Boolean(fieldErrors.service)}
                    aria-describedby={fieldErrors.service ? "contact-service-error" : undefined}
                    onChange={(event) => handleFieldChange("service", event.currentTarget.value)}
                    onBlur={(event) => handleFieldBlur("service", event.currentTarget.value)}
                  >
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.service ? (
                    <p className="av-field-error" id="contact-service-error">
                      {fieldErrors.service}
                    </p>
                  ) : null}
                </div>
                <div className="av-field">
                  <label htmlFor="contact-budget">Budget range</label>
                  <select
                    id="contact-budget"
                    name="budget"
                    defaultValue={budgets[0]}
                    aria-invalid={Boolean(fieldErrors.budget)}
                    aria-describedby={fieldErrors.budget ? "contact-budget-error" : undefined}
                    onChange={(event) => handleFieldChange("budget", event.currentTarget.value)}
                    onBlur={(event) => handleFieldBlur("budget", event.currentTarget.value)}
                  >
                    {budgets.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.budget ? (
                    <p className="av-field-error" id="contact-budget-error">
                      {fieldErrors.budget}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="av-field">
                <label htmlFor="contact-message">Tell us about your project</label>
                <textarea
                  id="contact-message"
                  name="message"
                  maxLength={2000}
                  required
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                  onChange={(event) => handleFieldChange("message", event.currentTarget.value)}
                  onBlur={(event) => handleFieldBlur("message", event.currentTarget.value)}
                />
                {fieldErrors.message ? (
                  <p className="av-field-error" id="contact-message-error">
                    {fieldErrors.message}
                  </p>
                ) : null}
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

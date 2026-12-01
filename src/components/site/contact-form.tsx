import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { NETLIFY_FORM_PATH, postNetlifyForm } from "@/lib/netlify-form";
import { PrivacyAssurance, SmsConsentFields } from "@/components/site/sms-consent";
import { btnPrimary, EMAIL, EMAIL_HREF, fieldClass, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

/**
 * Short contact form, separate from the cash-offer intake.
 * Same Netlify / Formspree notes as the offer form: name="contact",
 * hidden form-name, honeypot `bot-field`. Static twin: public/netlify-forms.html.
 */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "fallback">("idle");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus("sending");
    const result = await postNetlifyForm(form);
    if (result === "ok") {
      setStatus("success");
      form.reset();
      return;
    }
    setStatus("fallback");
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-line bg-card p-6 shadow-card" role="status">
        <h2 className="text-2xl text-ink">Message sent</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Thank you. We will reply during business hours. For a property offer, the cash offer form is the faster path.
        </p>
        <button type="button" className={`${btnPrimary} mt-6`} onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      name="contact"
      method="POST"
      action={NETLIFY_FORM_PATH}
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      className="rounded-lg border border-line bg-card p-5 shadow-card sm:p-8"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden" aria-hidden="true">
        <label>
          Don’t fill this out if you are a person
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <h2 className="text-2xl text-ink">Send a message</h2>
      <p className="mt-1 text-sm text-muted">
        For a price on a specific property, use the{" "}
        <Link className="font-medium text-navy underline decoration-line underline-offset-4" to="/get-offer">
          cash offer form
        </Link>
        .
      </p>

      {status === "fallback" ? (
        <p className="mt-4 rounded-md border border-line bg-ivory px-4 py-3 text-sm text-ink" role="status">
          We could not send this message. Call{" "}
          <a className="font-medium underline" href={PHONE_HREF}>
            {PHONE_DISPLAY}
          </a>{" "}
          or email{" "}
          <a className="font-medium underline" href={EMAIL_HREF}>
            {EMAIL}
          </a>
          .
        </p>
      ) : null}

      <div className="mt-6 grid gap-5">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">Full name</span>
          <input className={fieldClass} name="full-name" type="text" autoComplete="name" required />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">Phone number</span>
          <input
            className={fieldClass}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            pattern="[0-9+().\-\s]{7,}"
            title="Enter a phone number"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">Email address</span>
          <input className={fieldClass} name="email" type="email" autoComplete="email" required />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">Message</span>
          <textarea className={`${fieldClass} h-auto min-h-32 py-3`} name="message" required rows={4} />
        </label>
      </div>
      <SmsConsentFields />
      <button type="submit" className={`${btnPrimary} mt-6 w-full`} disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <PrivacyAssurance />
      <p className="mt-3 text-xs leading-relaxed text-muted">
        We use this only to respond to you. We do not sell your information.
      </p>
    </form>
  );
}

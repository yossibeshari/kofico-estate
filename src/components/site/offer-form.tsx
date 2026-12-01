import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { NETLIFY_FORM_PATH, postNetlifyForm } from "@/lib/netlify-form";
import { PrivacyAssurance, SmsConsentFields } from "@/components/site/sms-consent";
import {
  btnPrimary,
  conditions,
  contactMethods,
  EMAIL,
  EMAIL_HREF,
  fieldClass,
  PHONE_DISPLAY,
  PHONE_HREF,
  propertyTypes,
} from "@/lib/site";

/**
 * Cash offer form.
 *
 * Netlify Forms
 * - `data-netlify="true"` plus the hidden `form-name` field register the
 *   submission as "cash-offer".
 * - A static copy of the same fields is in /public/netlify-forms.html so
 *   Netlify's build parser can see them even if this page is not crawled as HTML.
 * - `bot-field` is a honeypot. People should leave it blank. It is hidden
 *   from view and from assistive tech.
 * - Every control has a `name`. Netlify uses those names as the column labels.
 *
 * Formspree or another endpoint later
 * - Point `action` at the provider URL (for example https://formspree.io/f/xxxx).
 * - Keep method="POST" and the field `name`s.
 * - Remove the data-netlify attributes if the site is not hosted on Netlify.
 * - The submit handler posts to `/netlify-forms.html` (the static file
 *   Netlify Forms reads). Change that fetch URL in src/lib/netlify-form.ts
 *   if the provider needs a different one.
 */
export function OfferForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "fallback">("idle");
  const [name, setName] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const submitted = new FormData(form).get("full-name");
    setName(typeof submitted === "string" ? submitted.trim() : "");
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
      <div className="rounded-lg border border-line bg-card p-6 shadow-card sm:p-8" role="status">
        <p className="text-xs font-medium uppercase tracking-widest text-gold">Request received</p>
        <h2 className="mt-3 text-3xl text-ink">
          Thank you{name ? `, ${name.split(" ")[0]}` : ""}.
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted">
          We have your property details and will follow up shortly, usually within one business day.
          There is nothing further you need to do right now.
        </p>
        <p className="mt-4 text-sm text-muted">
          If you would rather talk now, call{" "}
          <a className="font-medium text-ink underline decoration-line underline-offset-4" href={PHONE_HREF}>
            {PHONE_DISPLAY}
          </a>{" "}
          or email{" "}
          <a className="font-medium text-ink underline decoration-line underline-offset-4" href={EMAIL_HREF}>
            {EMAIL}
          </a>
          .
        </p>
        <button
          type="button"
          className={`${btnPrimary} mt-6`}
          onClick={() => setStatus("idle")}
        >
          Submit another property
        </button>
      </div>
    );
  }

  return (
    <form
      name="cash-offer"
      method="POST"
      action={NETLIFY_FORM_PATH}
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      className="rounded-lg border border-line bg-card p-5 shadow-card sm:p-8"
      noValidate={false}
    >
      <input type="hidden" name="form-name" value="cash-offer" />
      <p className="hidden" aria-hidden="true">
        <label>
          Don’t fill this out if you are a person
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl text-ink">Property details</h2>
          <p className="mt-1 text-sm text-muted">Takes a few minutes. No obligation.</p>
        </div>
      </div>

      {status === "fallback" ? (
        <div className="mt-5 rounded-md border border-line bg-ivory px-4 py-3 text-sm leading-relaxed text-ink" role="status">
          We could not send the form from this browser. Call{" "}
          <a className="font-medium underline decoration-line underline-offset-4" href={PHONE_HREF}>
            {PHONE_DISPLAY}
          </a>{" "}
          or email{" "}
          <a className="font-medium underline decoration-line underline-offset-4" href={EMAIL_HREF}>
            {EMAIL}
          </a>{" "}
          and we will take the details directly. Your answers are still in the form below.
        </div>
      ) : null}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">Full name</span>
          <input
            className={fieldClass}
            name="full-name"
            type="text"
            autoComplete="name"
            required
            placeholder="Jordan Ellis"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">Phone number</span>
          <input
            className={fieldClass}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            pattern="[0-9+().\-\s]{7,}"
            title="Enter a phone number"
            placeholder="(347) 555-0100"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm font-medium text-ink">Email address</span>
          <input
            className={fieldClass}
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@email.com"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm font-medium text-ink">Property address</span>
          <input
            className={fieldClass}
            name="property-address"
            type="text"
            autoComplete="street-address"
            required
            placeholder="Street, borough, ZIP"
          />
        </label>
        <SelectField
          label="Property type"
          name="property-type"
          placeholder="Select a type"
          options={propertyTypes}
        />
        <SelectField
          label="Approximate condition"
          name="condition"
          placeholder="Select condition"
          options={conditions}
        />
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm font-medium text-ink">
            Additional notes <span className="font-normal text-muted">(optional)</span>
          </span>
          <textarea
            className={`${fieldClass} h-auto min-h-32 py-3`}
            name="notes"
            rows={4}
            placeholder="Occupancy, timing, violations, or anything else we should know."
          />
        </label>
      </div>

      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-medium text-ink">Preferred contact method</legend>
        <div className="grid grid-cols-3 gap-2">
          {contactMethods.map((method) => (
            <label
              key={method}
              className="flex min-h-11 cursor-pointer items-center justify-center rounded-md border border-line px-2 text-sm text-ink has-[:checked]:border-navy has-[:checked]:bg-navy has-[:checked]:text-paper has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold"
            >
              <input
                className="sr-only"
                type="radio"
                name="preferred-contact"
                value={method}
                required
              />
              {method}
            </label>
          ))}
        </div>
      </fieldset>

      <SmsConsentFields />

      <button type="submit" className={`${btnPrimary} mt-6 w-full`} disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Get My Cash Offer"}
      </button>
      <PrivacyAssurance />
      <p className="mt-3 text-xs leading-relaxed text-muted">
        Free and no-obligation. We use your details only to prepare and discuss an offer. We do not sell your information.
      </p>
    </form>
  );
}

function SelectField({
  label,
  name,
  placeholder,
  options,
}: {
  label: string;
  name: string;
  placeholder: string;
  options: readonly string[];
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-ink">{label}</span>
      <span className="relative block">
        <select name={name} required className={`${fieldClass} appearance-none pr-10`} defaultValue="">
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted"
          aria-hidden
        />
      </span>
    </label>
  );
}

import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { SITE_NAME } from "@/lib/site";

function PolicyLinks() {
  return (
    <>
      {" "}
      <Link
        to="/privacy-policy"
        className="font-medium text-ink underline decoration-line underline-offset-2"
      >
        Privacy Policy
      </Link>{" "}
      and{" "}
      <Link
        to="/terms"
        className="font-medium text-ink underline decoration-line underline-offset-2"
      >
        Terms & Conditions
      </Link>
      .
    </>
  );
}

function ConsentBox({
  name,
  children,
}: {
  name: "sms_marketing_consent" | "sms_transactional_consent";
  children: ReactNode;
}) {
  return (
    <label className="flex gap-3 rounded-md border border-line bg-ivory p-4 text-sm leading-relaxed text-ink">
      <input
        name={name}
        type="checkbox"
        value="yes"
        className="mt-1 size-5 shrink-0 accent-navy"
      />
      <span>{children}</span>
    </label>
  );
}

/** Optional SMS opt-ins. Both start unchecked and are not required to submit. */
export function SmsConsentFields() {
  return (
    <div className="mt-6 grid gap-3">
      <ConsentBox name="sms_marketing_consent">
        I consent to receive Marketing and Promotional Messages from {SITE_NAME}. Message Frequency
        may vary. MSG & Data rates may apply. Text STOP to opt out or HELP for support. I have read
        and agree to the
        <PolicyLinks />
      </ConsentBox>
      <ConsentBox name="sms_transactional_consent">
        I consent to receive business updates and appointment reminders from {SITE_NAME}. Message
        Frequency may vary. MSG & Data rates may apply. Text STOP to opt out or HELP for support. I
        have read and agree to the
        <PolicyLinks />
      </ConsentBox>
    </div>
  );
}

export function PrivacyAssurance() {
  return (
    <p className="mt-3 text-center text-xs leading-relaxed text-muted">
      We respect your privacy. Your information is secure and will never be sold to third parties.
    </p>
  );
}

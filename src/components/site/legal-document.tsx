import type { ReactNode } from "react";
import { PageIntro } from "@/components/site/page-intro";
import {
  EMAIL,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  SITE_NAME,
  STREET_ADDRESS_PLACEHOLDER,
} from "@/lib/site";

export function LegalDocument({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  children: ReactNode;
}) {
  return (
    <main id="main">
      <PageIntro eyebrow={eyebrow} title={title} lede={lede} />
      <article className="mx-auto w-full max-w-3xl space-y-10 px-5 py-12 text-base leading-relaxed text-muted md:px-8 md:py-16">
        {children}
      </article>
    </main>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl text-ink md:text-3xl">{title}</h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

export function BusinessContact() {
  return (
    <address className="not-italic">
      <span className="text-ink">{SITE_NAME}</span>
      <br />
      <a className="text-ink underline decoration-line underline-offset-4" href={PHONE_HREF}>
        {PHONE_DISPLAY}
      </a>
      <br />
      <a className="text-ink underline decoration-line underline-offset-4" href={EMAIL_HREF}>
        {EMAIL}
      </a>
      <br />
      <span className="text-ink">{STREET_ADDRESS_PLACEHOLDER}</span>
    </address>
  );
}

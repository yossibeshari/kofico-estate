import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import { PageIntro } from "@/components/site/page-intro";
import { faqs } from "@/lib/site";

export const Route = createFileRoute("/_site/faq")({
  head: () => ({
    meta: [
      { title: "FAQ | KofiCo Estate" },
      {
        name: "description",
        content:
          "Answers about as-is cash sales, fees, timelines, tenants, violations, and where KofiCo Estate buys in New York City.",
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="FAQ"
        title="Straight answers before you share an address."
        lede="Fees, timing, tenants, violations, and what a cash offer is and is not. If your question is not here, call and ask it."
      />
      <section className="mx-auto w-full max-w-3xl px-5 py-12 md:px-8 md:py-16">
        {faqs.map((item) => (
          <details key={item.q} className="group border-b border-line">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold [&::-webkit-details-marker]:hidden">
              <span className="text-balance">{item.q}</span>
              <ChevronDown
                className="size-5 shrink-0 text-gold transition-transform duration-200 group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <p className="max-w-2xl pb-5 text-base leading-relaxed text-muted">{item.a}</p>
          </details>
        ))}
      </section>
      <CtaBand />
    </main>
  );
}

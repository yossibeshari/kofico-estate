import { createFileRoute } from "@tanstack/react-router";
import { OfferForm } from "@/components/site/offer-form";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

const points = [
  {
    title: "Free, and nothing to sign",
    body: "Requesting an offer does not obligate you to sell. If the number is wrong for you, decline it.",
  },
  {
    title: "As-is is enough",
    body: "You do not need repairs, a cleaned-out house, or an appraisal before we can talk.",
  },
  {
    title: "A person follows up",
    body: "We reply by phone, email, or text, usually within one business day, and confirm the details before pricing.",
  },
];

export const Route = createFileRoute("/_site/get-offer")({
  head: () => ({
    meta: [
      { title: "Get a Cash Offer | KofiCo Estate" },
      {
        name: "description",
        content:
          "Request a free, no-obligation cash offer from KofiCo Estate for a house in Brooklyn, Queens, or greater New York City.",
      },
    ],
  }),
  component: OfferPage,
});

function OfferPage() {
  return (
    <main id="main">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-14 md:px-8 lg:grid-cols-12 lg:py-20">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-widest text-gold">Get a cash offer</p>
          <h1 className="mt-3 text-4xl text-ink md:text-5xl">Tell us about the property.</h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Share the address and a few facts. We review the property and follow up with a no-obligation cash offer. There is nothing to prepare and nothing to sign to start.
          </p>
          <ol className="mt-8 space-y-5">
            {points.map((point, index) => (
              <li key={point.title} className="border-t border-line pt-5">
                <p className="font-display text-xl text-gold">0{index + 1}</p>
                <h2 className="mt-1 text-xl text-ink">{point.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{point.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-muted">
            Prefer to talk first? Call{" "}
            <a className="font-medium text-ink" href={PHONE_HREF}>
              {PHONE_DISPLAY}
            </a>
            .
          </p>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-7">
          <OfferForm />
        </div>
      </div>
    </main>
  );
}

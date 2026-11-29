import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/site/cta-band";
import { PageIntro } from "@/components/site/page-intro";
import { benefits, expectations, steps } from "@/lib/site";

export const Route = createFileRoute("/_site/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works | KofiCo Estate" },
      {
        name: "description",
        content:
          "From the first call to closing: how a direct cash sale with KofiCo Estate works in Brooklyn and Queens.",
      },
    ],
  }),
  component: HowItWorksPage,
});

function HowItWorksPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="How it works"
        title="From the first conversation to a closing date."
        lede="A direct sale is short on showings and long on clarity. Here is what actually happens, including the parts that stay your responsibility."
      />

      <section className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <ol className="space-y-0">
          {steps.map((step) => (
            <li key={step.n} className="grid gap-3 border-t border-line py-8 md:grid-cols-12 md:gap-8">
              <p className="font-display text-4xl text-gold md:col-span-2">{step.n}</p>
              <div className="md:col-span-10">
                <h2 className="text-2xl text-ink md:text-3xl">{step.title}</h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-ivory">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="text-3xl text-ink md:text-4xl">What to expect</h2>
          <dl className="mt-10 grid gap-8 md:grid-cols-2">
            {expectations.map((item) => (
              <div key={item.title} className="border-t-2 border-gold pt-5">
                <dt className="font-display text-2xl text-ink">{item.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <h2 className="max-w-xl text-3xl text-ink md:text-4xl">Why sellers choose a direct buyer</h2>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <li key={benefit.title}>
              <h3 className="text-xl text-ink">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{benefit.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid w-full max-w-6xl lg:grid-cols-2">
          <div className="bg-navy px-5 py-14 text-paper md:px-10 md:py-16">
            <h2 className="text-3xl text-paper">Direct cash sale</h2>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-paper/85">
              <li>Often closes in one to three weeks, or later if you prefer.</li>
              <li>Sold as-is. No repairs or staging required to get an offer.</li>
              <li>No showings. You deal with one buyer.</li>
              <li>Cash, without a mortgage contingency.</li>
              <li>The price reflects convenience and condition, so it is usually below a renovated retail sale.</li>
            </ul>
          </div>
          <div className="border-t border-line bg-paper px-5 py-14 md:px-10 md:py-16 lg:border-t-0 lg:border-l">
            <h2 className="text-3xl text-ink">Listing the home</h2>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-muted">
              <li>Often 60 to 90 days or more, plus prep time before it is shown.</li>
              <li>Buyers and appraisers expect the house to present well.</li>
              <li>Open houses and private showings are part of the process.</li>
              <li>The deal can depend on the buyer’s financing.</li>
              <li>A polished home with time on the market can net more.</li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready for a number?"
        lede="Tell us about the property. We will follow up with a cash offer you can accept, negotiate, or decline."
      />
    </main>
  );
}

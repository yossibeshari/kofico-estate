import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarCheck, Home, KeyRound, MessageSquare, ShieldCheck, Users } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import {
  benefits,
  btnPrimary,
  btnSecondary,
  jsonLd,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/site";

const benefitIcons = [Home, ShieldCheck, CalendarCheck, KeyRound, Users, MessageSquare];

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "KofiCo Estate | We Buy Houses for Cash in Brooklyn & Queens" },
      {
        name: "description",
        content:
          "We buy houses for cash in Brooklyn and Queens. As-is purchases, no commission, and a flexible closing. Request a free, no-obligation offer.",
      },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main id="main">
      <section className="border-b border-line">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-14 md:px-8 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-widest text-gold">
              Direct buyers · Brooklyn & Queens
            </p>
            <h1 className="mt-4 text-4xl text-ink sm:text-5xl lg:text-6xl">
              We Buy Houses for Cash in Brooklyn & Queens
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              KofiCo Estate purchases directly from owners. We buy as-is, charge no commission, and close on a date that fits a move, an estate, or a plan you already have.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/get-offer" className={btnPrimary}>
                Get a cash offer
              </Link>
              <Link to="/how-it-works" className={btnSecondary}>
                See how it works
              </Link>
            </div>
            <p className="mt-5 text-sm text-muted">
              Or call{" "}
              <a className="font-medium text-ink" href={PHONE_HREF}>
                {PHONE_DISPLAY}
              </a>
            </p>
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
              {["Free, no-obligation offer", "As-is purchase", "No commission to us", "Flexible closing"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="size-1 rounded-full bg-gold" aria-hidden />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <figure>
              <img
                src="/images/brooklyn-row.jpg"
                alt="A row of Brooklyn brownstone townhouses in late-afternoon light"
                width={1600}
                height={1067}
                fetchPriority="high"
                className="aspect-3/2 w-full rounded-lg object-cover"
              />
              <figcaption className="sr-only">Brooklyn brownstones</figcaption>
            </figure>
            <div className="relative z-10 -mt-10 ml-4 rounded-lg border border-line bg-card p-5 shadow-card sm:ml-8 sm:p-6 lg:-ml-12">
              <p className="text-xs font-medium uppercase tracking-widest text-gold">
                What a sale here looks like
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink">
                <li>You keep the property as it is. Repairs are our concern after closing.</li>
                <li>There is no agent commission paid to KofiCo Estate.</li>
                <li>You pick a closing date. Soon, or later if you need the time.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-widest text-gold">How it works</p>
            <h2 className="mt-3 text-3xl text-ink md:text-4xl">Three steps. No listing required.</h2>
          </div>
          <Link to="/how-it-works" className="text-sm font-medium text-navy">
            Read the full process
          </Link>
        </div>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            {
              n: "01",
              title: "Share the address",
              body: "Tell us where the property is, what type it is, and roughly how it shows. A form or a phone call is enough.",
            },
            {
              n: "02",
              title: "Review a cash offer",
              body: "We price a direct purchase from condition and nearby sales, then send a number you can accept or decline.",
            },
            {
              n: "03",
              title: "Close on your timeline",
              body: "If the offer works, we agree on a date. Many owners close within a few weeks. Longer is available.",
            },
          ].map((step) => (
            <li key={step.n} className="border-t-2 border-gold pt-5">
              <p className="font-display text-3xl text-navy">{step.n}</p>
              <h3 className="mt-3 text-2xl text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-ivory">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-widest text-gold">Why owners call</p>
            <h2 className="mt-3 text-3xl text-ink md:text-4xl">A direct sale, explained without the pitch.</h2>
          </div>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2">
            {benefits.map((benefit, index) => {
              const Icon = benefitIcons[index] ?? Home;
              return (
                <li key={benefit.title} className="flex gap-4">
                  <span className="mt-1 flex size-11 shrink-0 items-center justify-center rounded-md bg-paper text-gold">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-xl text-ink">{benefit.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{benefit.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-widest text-gold">A straight note</p>
          <h2 className="mt-3 text-3xl text-ink md:text-4xl">Cash is simpler. It is not always the highest price.</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            A direct offer trades some price for speed, certainty, and fewer repairs. If the home is updated and you have time to list it, a traditional sale may net more. We would rather say that before you ask.
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-ivory">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-widest text-gold">Where we buy</p>
              <h2 className="mt-3 text-3xl text-ink md:text-4xl">Brooklyn and Queens, block by block.</h2>
            </div>
            <Link to="/areas" className="text-sm font-medium text-navy">
              All service areas
            </Link>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-lg border border-line bg-card p-6 md:p-8">
              <p className="text-xs font-medium uppercase tracking-widest text-gold">Borough</p>
              <h3 className="mt-3 text-3xl text-ink">Brooklyn</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Townhouses, two-families, and mixed blocks. Most of our purchases are here.
              </p>
              <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-ink">
                {[
                  "Bedford-Stuyvesant",
                  "Crown Heights",
                  "Flatbush",
                  "East New York",
                  "Bushwick",
                  "Sunset Park",
                  "Bay Ridge",
                  "Park Slope",
                ].map((place) => (
                  <li key={place}>{place}</li>
                ))}
              </ul>
            </article>
            <article className="rounded-lg border border-line bg-card p-6 md:p-8">
              <p className="text-xs font-medium uppercase tracking-widest text-gold">Borough</p>
              <h3 className="mt-3 text-3xl text-ink">Queens</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Houses and small buildings, from the western neighborhoods out to Jamaica and the Rockaways.
              </p>
              <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-ink">
                {[
                  "Jamaica",
                  "Astoria",
                  "Flushing",
                  "Forest Hills",
                  "Ridgewood",
                  "St. Albans",
                  "Richmond Hill",
                  "Far Rockaway",
                ].map((place) => (
                  <li key={place}>{place}</li>
                ))}
              </ul>
            </article>
          </div>
          <p className="mt-6 text-sm text-muted">
            Greater New York City is reviewed case by case, including the Bronx, Manhattan, and Staten Island.
          </p>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}

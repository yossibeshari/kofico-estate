import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/site/cta-band";
import { PageIntro } from "@/components/site/page-intro";

const principles = [
  {
    title: "Direct",
    body: "You speak with the buyer. There is no listing agent on our side, and no commission paid to us.",
  },
  {
    title: "Local",
    body: "Brooklyn and Queens are the work. We know the building types, the blocks, and the attorney-led closings New York sellers expect.",
  },
  {
    title: "Plainspoken",
    body: "We say what we can pay and why. If listing the house is likely the better path, we will tell you.",
  },
  {
    title: "Optional",
    body: "An offer is information. You can decline it. Requesting one does not lock you into a sale.",
  },
];

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: [
      { title: "About | KofiCo Estate" },
      {
        name: "description",
        content:
          "KofiCo Estate is a direct buyer of houses in Brooklyn and Queens. Clear offers, as-is purchases, and no obligation to sell.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="About"
        title="A direct buyer for owners who want a clear path."
        lede="KofiCo Estate purchases houses in New York City, with day-to-day work centered on Brooklyn and Queens."
      />

      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 md:px-8 lg:grid-cols-2 lg:py-24">
        <div className="max-w-xl">
          <h2 className="text-3xl text-ink md:text-4xl">Who this is for</h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
            <p>
              Some owners want a listing, a renovation, and the widest possible set of buyers. Others want a single buyer, a written number, and a closing date they can plan around.
            </p>
            <p>
              We work with the second group. That includes inherited houses, homes that need repairs, properties with tenants, and situations where timing matters more than chasing the last dollar on the open market.
            </p>
            <p>
              We are not here to list your home. If a traditional sale is the better fit, a licensed broker is the right next call. If you want a direct cash purchase, that is the work we do.
            </p>
          </div>
        </div>
        <figure>
          <img
            src="/images/stoop.jpg"
            alt="Stone stoop and wood door of a Brooklyn brownstone"
            width={1400}
            height={1050}
            className="aspect-4/3 w-full rounded-lg object-cover"
            loading="lazy"
          />
          <figcaption className="mt-3 text-sm text-muted">
            Brownstones, two-families, and houses that need work are all part of the conversation.
          </figcaption>
        </figure>
      </section>

      <section className="border-t border-line bg-ivory">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="text-3xl text-ink md:text-4xl">How we hold the work</h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2">
            {principles.map((item) => (
              <li key={item.title} className="border-t-2 border-gold pt-5">
                <h3 className="text-2xl text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}

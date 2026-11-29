import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/site/cta-band";
import { PageIntro } from "@/components/site/page-intro";
import { boroughs, citywide } from "@/lib/site";

export const Route = createFileRoute("/_site/areas")({
  head: () => ({
    meta: [
      { title: "Areas We Serve | KofiCo Estate" },
      {
        name: "description",
        content:
          "KofiCo Estate buys houses in Brooklyn and Queens neighborhoods, and reviews properties across New York City.",
      },
    ],
  }),
  component: AreasPage,
});

function AreasPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="Areas we serve"
        title="Brooklyn and Queens first. The rest of the city, when it fits."
        lede="These are the neighborhoods we work in most often, not a hard boundary. If your block is missing, send the address anyway."
      />

      {boroughs.map((borough, index) => (
        <section
          key={borough.id}
          id={borough.id}
          className={index === 1 ? "border-t border-line bg-ivory" : "border-t border-line"}
        >
          <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-16 md:px-8 lg:grid-cols-2 lg:py-20">
            <img
              src={borough.image}
              alt={borough.imageAlt}
              width={borough.width}
              height={borough.height}
              className={`aspect-3/2 w-full rounded-lg object-cover ${index === 1 ? "lg:order-2" : ""}`}
              loading={index === 0 ? "eager" : "lazy"}
            />
            <div className={index === 1 ? "lg:order-1" : ""}>
              <p className="text-xs font-medium uppercase tracking-widest text-gold">Primary focus</p>
              <h2 className="mt-3 text-4xl text-ink">{borough.name}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{borough.lede}</p>
            </div>
          </div>
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-16 md:px-8 md:grid-cols-2 lg:pb-20">
            {borough.groups.map((group) => (
              <div key={group.name}>
                <h3 className="text-sm font-medium uppercase tracking-widest text-gold">{group.name}</h3>
                <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
                  {group.places.map((place) => (
                    <li key={place} className="text-sm text-ink">
                      {place}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="border-t border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <p className="text-xs font-medium uppercase tracking-widest text-gold">Greater NYC</p>
          <h2 className="mt-3 max-w-2xl text-3xl text-ink md:text-4xl">
            Outside Brooklyn and Queens, we still read the address.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {citywide.map((area) => (
              <article key={area.name} className="rounded-lg border border-line bg-card p-6">
                <h3 className="text-2xl text-ink">{area.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{area.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Send the address"
        lede="Neighborhood is context. The offer is about the property. Tell us where it is and we will tell you if we can buy it."
      />
    </main>
  );
}

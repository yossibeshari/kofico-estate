import { createFileRoute, Link } from "@tanstack/react-router";
import { ContactForm } from "@/components/site/contact-form";
import { PageIntro } from "@/components/site/page-intro";
import { EMAIL, EMAIL_HREF, HOURS, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export const Route = createFileRoute("/_site/contact")({
  head: () => ({
    meta: [
      { title: "Contact | KofiCo Estate" },
      {
        name: "description",
        content:
          "Call KofiCo Estate at (347) 709-3390 or email offers@koficoestate.com. Cash home buyers in Brooklyn and Queens.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="Contact"
        title="Call, email, or send a short note."
        lede="The fastest way to a price is the cash offer form. If you would rather talk first, we are easy to reach during the week."
      />

      <section className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <h2 className="text-sm font-medium uppercase tracking-widest text-gold">Phone</h2>
          <a href={PHONE_HREF} className="mt-2 inline-flex min-h-11 items-center text-2xl text-ink">
            {PHONE_DISPLAY}
          </a>

          <h2 className="mt-8 text-sm font-medium uppercase tracking-widest text-gold">Email</h2>
          <a href={EMAIL_HREF} className="mt-2 inline-flex min-h-11 items-center text-lg text-ink">
            {EMAIL}
          </a>

          <h2 className="mt-8 text-sm font-medium uppercase tracking-widest text-gold">Hours</h2>
          <dl className="mt-3 space-y-2 text-sm">
            {HOURS.map((row) => (
              <div key={row.days} className="flex justify-between gap-6 border-b border-line py-2">
                <dt className="text-muted">{row.days}</dt>
                <dd className="text-ink">{row.time}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 text-sm leading-relaxed text-muted">
            Asking about a house in Brooklyn, Queens, or elsewhere in New York City?{" "}
            <Link to="/get-offer" className="font-medium text-navy">
              Request a cash offer
            </Link>{" "}
            and include the address.
          </p>
        </div>
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}

import { Link } from "@tanstack/react-router";
import {
  EMAIL,
  EMAIL_HREF,
  HOURS,
  nav,
  PHONE_DISPLAY,
  PHONE_HREF,
  SITE_NAME,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ivory">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 md:px-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl text-ink">KofiCo</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-widest text-gold">
            Estate
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Direct cash buyers focused on Brooklyn and Queens, with reviews across New York City.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-medium uppercase tracking-widest text-gold">Explore</h2>
          <ul className="mt-3">
            <li>
              <Link to="/" className="inline-flex min-h-11 items-center text-sm text-ink">
                Home
              </Link>
            </li>
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="inline-flex min-h-11 items-center text-sm text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/get-offer" className="inline-flex min-h-11 items-center text-sm text-ink">
                Get a cash offer
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-medium uppercase tracking-widest text-gold">Contact</h2>
          <ul className="mt-3">
            <li>
              <a href={PHONE_HREF} className="inline-flex min-h-11 items-center text-sm text-ink">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={EMAIL_HREF} className="inline-flex min-h-11 items-center text-sm text-ink">
                {EMAIL}
              </a>
            </li>
          </ul>
          <dl className="mt-2 space-y-1 text-sm text-muted">
            {HOURS.map((row) => (
              <div key={row.days} className="flex justify-between gap-4">
                <dt>{row.days}</dt>
                <dd className="text-right text-ink">{row.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="text-sm font-medium uppercase tracking-widest text-gold">
            Service areas
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink">Brooklyn and Queens, first.</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            We also look at properties in the Bronx, Manhattan, and Staten Island when a direct sale makes sense.
          </p>
          <Link to="/areas" className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-navy">
            View neighborhoods
          </Link>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto w-full max-w-6xl space-y-3 px-5 py-6 md:px-8">
          <p className="max-w-4xl text-xs leading-relaxed text-muted">
            {SITE_NAME} buys properties directly from owners. Requesting an offer does not obligate you to sell, and an offer is not an appraisal. Typical New York seller costs, including your attorney and transfer taxes, still apply and are explained before you accept. Nothing on this site is legal, tax, or brokerage advice.
          </p>
          <p className="text-xs text-muted">© {new Date().getFullYear()} {SITE_NAME}</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
            <Link
              to="/privacy-policy"
              className="inline-flex min-h-11 items-center text-ink underline decoration-line underline-offset-4"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="inline-flex min-h-11 items-center text-ink underline decoration-line underline-offset-4"
            >
              Terms & Conditions
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

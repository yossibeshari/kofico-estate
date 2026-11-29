import { Link } from "@tanstack/react-router";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { btnPrimary } from "@/lib/site";

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <Header />
      <main id="main" className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-24 md:px-8">
        <p className="text-xs font-medium uppercase tracking-widest text-gold">404</p>
        <h1 className="mt-3 text-4xl text-ink md:text-5xl">That page is not here.</h1>
        <p className="mt-4 max-w-md text-lg text-muted">
          The address may have changed. You can go back home or request a cash offer.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className={btnPrimary}>
            Back to home
          </Link>
          <Link to="/get-offer" className="inline-flex min-h-11 items-center text-sm font-medium text-navy">
            Get a cash offer
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

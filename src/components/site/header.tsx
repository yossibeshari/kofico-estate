import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { btnPrimary, nav, PHONE_DISPLAY, PHONE_HREF, SITE_NAME } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="h-0.5 bg-gold" aria-hidden="true" />
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link to="/" className="flex min-h-11 items-center gap-2" aria-label={SITE_NAME}>
          <span className="font-display text-2xl tracking-tight text-ink">KofiCo</span>
          <span className="text-xs font-medium uppercase tracking-widest text-gold">
            Estate
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm font-medium transition-colors duration-200 ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={PHONE_HREF}
            className="hidden min-h-11 items-center text-sm font-medium text-ink xl:inline-flex"
          >
            {PHONE_DISPLAY}
          </a>
          <Link to="/get-offer" className={`${btnPrimary} px-4`}>
            <span className="sm:hidden">Cash offer</span>
            <span className="hidden sm:inline">Get a cash offer</span>
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-md border border-line text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-line bg-paper px-5 py-3 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col">
            {nav.map((item) => {
                const active = pathname === item.to;
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={`flex min-h-11 items-center text-base font-medium ${
                        active ? "text-ink" : "text-muted"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            <li>
              <a href={PHONE_HREF} className="flex min-h-11 items-center text-base font-medium text-ink">
                {PHONE_DISPLAY}
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

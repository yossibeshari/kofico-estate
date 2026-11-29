import { Link } from "@tanstack/react-router";
import { btnGhostOnDark, btnOnDark, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export function CtaBand({
  title = "Request a cash offer",
  lede = "Share the address and a few details. The offer is free, and you do not have to accept it.",
}: {
  title?: string;
  lede?: string;
}) {
  return (
    <section className="bg-navy-deep text-paper">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-16 md:px-8 md:py-20 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-widest text-gold-bright">
            No obligation
          </p>
          <h2 className="mt-3 text-3xl text-paper md:text-4xl">{title}</h2>
          <p className="mt-3 text-base leading-relaxed text-paper/80">{lede}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/get-offer" className={btnOnDark}>
            Get a cash offer
          </Link>
          <a href={PHONE_HREF} className={btnGhostOnDark}>
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}

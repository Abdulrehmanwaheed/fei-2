import { SITE, BUSINESS_UNITS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-brand-border/50 bg-brand-night text-text-inverse">
      <div className="content-width py-16">
        <div className="grid gap-8 md:grid-cols-4 md:gap-12">
          <div className="space-y-4">
            <span className="text-lg font-bold">{SITE.name}</span>
            <p className="text-sm leading-relaxed text-text-inverse/70">
              {SITE.fullName} has been powering Pakistan&apos;s food and beverage
              industry for over 6 decades.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-text-inverse/50">
              Business Units
            </h4>
            <ul className="space-y-2">
              {BUSINESS_UNITS.map((unit) => (
                <li key={unit.id}>
                  <a
                    href={unit.href}
                    className="text-sm text-text-inverse/70 transition-colors hover:text-text-inverse"
                  >
                    {unit.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-text-inverse/50">
              Contact
            </h4>
            <address className="space-y-2 not-italic text-sm text-text-inverse/70">
              <p>{SITE.address}</p>
              <p>
                <a
                  href={`tel:${SITE.phone}`}
                  className="block transition-colors hover:text-text-inverse"
                >
                  {SITE.phone}
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="block transition-colors hover:text-text-inverse"
                >
                  {SITE.email}
                </a>
              </p>
            </address>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-text-inverse/50">
              Subscribe
            </h4>
            <p className="text-sm text-text-inverse/70">
              Stay updated with our latest products and services.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm text-text-inverse placeholder:text-text-inverse/40 focus:border-accent-red focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-accent-red px-4 py-2 text-sm font-semibold text-text-inverse transition-colors hover:bg-accent-red-hover"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-text-inverse/50 md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE.fullName}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

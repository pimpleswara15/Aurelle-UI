export function FooterSection({ onScrollTo }) {
  const handleLink = (e, href) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    onScrollTo?.(href);
  };

  return (
    <footer className="relative overflow-hidden bg-plum pt-16 text-pearl sm:pt-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-champagne/25 pb-14 md:grid-cols-12 md:gap-10">
          {/* Maison Philosophy */}
          <div className="min-w-0 md:col-span-5">
            <p className="editorial-label text-[11px] text-champagne">
              The Art of Timeless Luxury
            </p>
            <p className="mt-4 max-w-sm font-display text-2xl font-light leading-snug text-pearl/95">
              Haute joaillerie forged in light, quiet proportion, and enduring Parisian savoir-faire.
            </p>

            <div className="mt-7 border-t border-champagne/20 pt-5">
              <p className="editorial-label text-[10px] text-champagne/85">
                Private-Client Inquiry
              </p>
              <a
                href="mailto:concierge@aurelle-maison.example"
                className="editorial-underline mt-2 inline-flex min-h-[44px] items-center font-sans text-[15px] font-light text-pearl/90 hover:text-champagne"
              >
                concierge@aurelle-maison.example
              </a>
              <p className="font-sans text-[13px] font-light text-pearl/60">
                22 Place Vendôme · 75001 Paris · By Private Appointment
              </p>
            </div>
          </div>

          {/* Explore Links */}
          <div className="min-w-0 md:col-span-2 md:col-start-7">
            <p className="editorial-label text-[10px] text-champagne">Explore</p>
            <ul className="mt-4 space-y-1">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Collections', href: '#collections' },
                { label: 'Masterpieces', href: '#masterpieces' },
                { label: 'Our Story', href: '#our-story' },
                { label: 'Craftsmanship', href: '#craftsmanship' },
                { label: 'Journal', href: '#journal' },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLink(e, item.href)}
                    className="editorial-underline inline-flex min-h-[44px] items-center font-sans text-[14px] font-light text-pearl/80 transition-colors hover:text-champagne"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div className="min-w-0 md:col-span-3">
            <p className="editorial-label text-[10px] text-champagne">Client Services</p>
            <ul className="mt-4 space-y-1">
              {[
                'Bespoke Commissions',
                'Care & Polishing',
                'GIA Provenance',
                'Insured Salon Delivery',
              ].map((label) => (
                <li key={label}>
                  <a
                    href="#craftsmanship"
                    onClick={(e) => handleLink(e, '#craftsmanship')}
                    className="editorial-underline inline-flex min-h-[44px] items-center font-sans text-[14px] font-light text-pearl/80 transition-colors hover:text-champagne"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="min-w-0 md:col-span-2">
            <p className="editorial-label text-[10px] text-champagne">Follow</p>
            <ul className="mt-4 space-y-1">
              {['Instagram', 'Pinterest', 'Editorial Press'].map((label) => (
                <li key={label}>
                  <a
                    href="#journal"
                    onClick={(e) => handleLink(e, '#journal')}
                    className="editorial-underline inline-flex min-h-[44px] items-center font-sans text-[14px] font-light text-pearl/80 transition-colors hover:text-champagne"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="flex flex-col justify-between gap-3 py-6 text-[13px] font-light text-pearl/60 sm:flex-row sm:items-center">
          <p>© 2026 AURELLE Haute Joaillerie. All rights reserved.</p>
          <p className="editorial-label text-[10px] text-champagne/75">
            Paris · Geneva · New York
          </p>
        </div>

        {/* Monumental Low-Contrast AURELLE Wordmark */}
        <div
          aria-hidden="true"
          className="select-none overflow-hidden pt-2 text-center font-display text-[clamp(2.8rem,14.2vw,14.5rem)] font-light uppercase leading-[0.84] tracking-[0.12em] text-pearl/[0.06]"
        >
          AURELLE
        </div>
      </div>
    </footer>
  );
}

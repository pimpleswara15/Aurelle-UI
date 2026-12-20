import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { COLLECTIONS } from '../data/aurelleData';
import { LUXURY_EASE } from './RevealText';
import { useFinePointer, useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections', hasMega: true },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Craftsmanship', href: '#craftsmanship' },
  { label: 'Journal', href: '#journal' },
];

const SPARKLE_VECTORS = [
  { id: 1, dx: -34, dy: -16, delay: 0 },
  { id: 2, dx: 36, dy: -18, delay: 0.04 },
  { id: 3, dx: -44, dy: 8, delay: 0.07 },
  { id: 4, dx: 46, dy: 6, delay: 0.05 },
  { id: 5, dx: -18, dy: 22, delay: 0.09 },
  { id: 6, dx: 20, dy: 20, delay: 0.03 },
];

export function Navbar({
  currency = 'USD',
  onChangeCurrency,
  wishlistCount,
  bagCount,
  onOpenSearch,
  onOpenWishlist,
  onOpenBag,
  onScrollTo,
  onSelectCollection,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileCollectionsOpen, setMobileCollectionsOpen] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [hoveredCol, setHoveredCol] = useState(COLLECTIONS[0]);
  const reduced = useReducedMotionSafe();
  const isFine = useFinePointer();
  const menuButtonRef = useRef(null);
  const megaTimerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock background scroll & Lenis while mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__aurelleLenis?.stop();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.__aurelleLenis?.start();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  // Close desktop mega-menu on Escape or outside pointerdown (supports touchscreens at lg+)
  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMegaOpen(false);
    };
    const onOutside = (e) => {
      if (!e.target?.closest?.('header')) {
        setMegaOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
    };
  }, [megaOpen]);

  const openMega = () => {
    if (!isFine) return;
    clearTimeout(megaTimerRef.current);
    setMegaOpen(true);
  };

  const closeMegaDelayed = () => {
    megaTimerRef.current = setTimeout(() => setMegaOpen(false), 160);
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    setMegaOpen(false);
    onScrollTo?.(href);
  };

  return (
    <>
      <header
        onMouseLeave={closeMegaDelayed}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ease-luxury ${
          scrolled || megaOpen
            ? 'border-b border-champagne/35 bg-pearl/95 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-pearl/60 via-pearl/25 to-transparent'
        }`}
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-1 px-2.5 sm:h-20 sm:gap-2 sm:px-8 lg:px-12">
          {/* Left: Mobile Menu Button + Desktop Primary Links */}
          <div className="flex min-w-0 items-center gap-6">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="flex h-11 w-11 shrink-0 items-center justify-center text-plum transition-colors hover:text-aged-gold lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.35} />
            </button>

            <nav aria-label="Primary navigation" className="hidden items-center gap-4 lg:flex xl:gap-7">
              {NAV_LINKS.slice(0, 3).map((item) =>
                item.hasMega ? (
                  <div
                    key={item.href}
                    onMouseEnter={openMega}
                    className="relative flex items-center gap-0.5"
                  >
                    <a
                      href={item.href}
                      onFocus={openMega}
                      onClick={(e) => handleNavClick(e, item.href)}
                      aria-expanded={megaOpen}
                      className="editorial-underline whitespace-nowrap py-2 font-sans text-[11px] font-normal uppercase tracking-[0.18em] text-plum transition-colors hover:text-aged-gold xl:tracking-[0.2em]"
                    >
                      {item.label}
                    </a>
                    {!isFine && (
                      <button
                        type="button"
                        onClick={() => setMegaOpen((prev) => !prev)}
                        aria-label="Toggle collections submenu"
                        aria-expanded={megaOpen}
                        className="flex h-11 w-8 items-center justify-center text-plum active:text-aged-gold"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-300 ${
                            megaOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>
                ) : (
                  <a
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setMegaOpen(false)}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="editorial-underline whitespace-nowrap py-2 font-sans text-[11px] font-normal uppercase tracking-[0.18em] text-plum transition-colors hover:text-aged-gold xl:tracking-[0.2em]"
                  >
                    {item.label}
                  </a>
                )
              )}
            </nav>
          </div>

          {/* Center: AURELLE Brand Wordmark + Tier 3.16 Logo Sparkle Burst */}
          <a
            href="#home"
            onClick={(e) => {
              if (!reduced) setBurstKey((k) => k + 1);
              handleNavClick(e, '#home');
            }}
            className="relative flex min-h-[44px] shrink-0 items-center gap-2 px-1 text-plum transition-opacity hover:opacity-80 sm:gap-2.5 sm:px-2"
            aria-label="AURELLE Home"
          >
            <svg
              viewBox="0 0 28 28"
              className="hidden h-4 w-4 text-champagne sm:block"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M14 4L21 24M14 4L7 24M9.5 17.5H18.5"
                stroke="currentColor"
                strokeWidth="1.25"
              />
            </svg>
            <span className="font-display text-[17px] font-normal uppercase tracking-[0.18em] sm:text-2xl sm:tracking-[0.3em]">
              AURELLE
            </span>

            {burstKey > 0 && !reduced && (
              <span
                key={burstKey}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                {SPARKLE_VECTORS.map((sp) => (
                  <motion.svg
                    key={sp.id}
                    viewBox="0 0 12 12"
                    className="absolute h-2.5 w-2.5 text-champagne"
                    initial={{ x: 0, y: 0, opacity: 0.95, scale: 0.5 }}
                    animate={{ x: sp.dx, y: sp.dy, opacity: 0, scale: 1.15 }}
                    transition={{ duration: 0.72, delay: sp.delay, ease: LUXURY_EASE }}
                  >
                    <path
                      d="M6 0L7 5L12 6L7 7L6 12L5 7L0 6L5 5L6 0Z"
                      fill="currentColor"
                    />
                  </motion.svg>
                ))}
              </span>
            )}
          </a>

          {/* Right: Remaining Links + Utility Actions */}
          <div className="flex min-w-0 items-center gap-1 sm:gap-3 lg:gap-4 xl:gap-7">
            <nav aria-label="Secondary navigation" className="hidden items-center gap-4 lg:flex xl:gap-7">
              {NAV_LINKS.slice(3).map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setMegaOpen(false)}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="editorial-underline whitespace-nowrap py-2 font-sans text-[11px] font-normal uppercase tracking-[0.18em] text-plum transition-colors hover:text-aged-gold xl:tracking-[0.2em]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-0 sm:gap-1.5">
              {/* Tier 3.17 Desktop/Laptop Currency Toggle (Illustrative Sample Rates, visible from lg 1024px+) */}
              <div
                className="mr-1 hidden items-center border-r border-champagne/35 pr-2 lg:flex xl:mr-2 xl:pr-3"
                role="group"
                aria-label="Display currency (illustrative sample rates)"
              >
                {['USD', 'EUR', 'INR'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeCurrency?.(code)}
                    aria-pressed={currency === code}
                    className={`min-h-[44px] px-1.5 font-sans text-[10px] tracking-[0.16em] transition-colors ${
                      currency === code ? 'text-plum underline underline-offset-4' : 'text-plum/55 hover:text-aged-gold'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search creations"
                className="flex h-11 w-11 items-center justify-center text-plum transition-colors hover:text-aged-gold"
              >
                <Search className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" strokeWidth={1.35} />
              </button>

              <button
                type="button"
                onClick={onOpenWishlist}
                aria-label={`Open wishlist (${wishlistCount} saved)`}
                className="relative flex h-11 w-11 items-center justify-center text-plum transition-colors hover:text-aged-gold"
              >
                <Heart className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" strokeWidth={1.35} />
                {wishlistCount > 0 && (
                  <span className="absolute right-1.5 top-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-champagne px-1 text-[9px] font-medium leading-none text-plum">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenBag}
                aria-label={`Open shopping bag (${bagCount} items)`}
                className="relative flex h-11 w-11 items-center justify-center text-plum transition-colors hover:text-aged-gold"
              >
                <ShoppingBag className="h-[17px] w-[17px] sm:h-[18px] sm:w-[18px]" strokeWidth={1.35} />
                {bagCount > 0 && (
                  <span
                    data-testid="bag-badge"
                    className="absolute right-1.5 top-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-champagne px-1 text-[9px] font-medium leading-none text-plum"
                  >
                    {bagCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* 9C.9 Desktop-Only Collections Mega-Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              onMouseEnter={openMega}
              onMouseLeave={closeMegaDelayed}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="hidden border-t border-champagne/30 bg-pearl/98 shadow-xl backdrop-blur-lg lg:block"
            >
              <div className="mx-auto grid max-w-[1440px] grid-cols-12 items-center gap-10 px-12 py-10">
                <div className="col-span-7">
                  <p className="editorial-label text-[10px] text-aged-gold">
                    Signature Collections · Paris Atelier
                  </p>
                  <div className="mt-5 divide-y divide-champagne/25">
                    {COLLECTIONS.map((col) => (
                      <button
                        key={col.id}
                        type="button"
                        onMouseEnter={() => setHoveredCol(col)}
                        onFocus={() => setHoveredCol(col)}
                        onClick={() => {
                          setMegaOpen(false);
                          onSelectCollection?.(col.title);
                        }}
                        className="group flex w-full items-center justify-between py-3.5 text-left transition-colors"
                      >
                        <div className="flex items-baseline gap-5">
                          <span className="font-sans text-[11px] tracking-[0.2em] text-aged-gold">
                            {col.number}
                          </span>
                          <span className="font-display text-3xl font-light text-plum transition-transform duration-300 group-hover:translate-x-2 group-hover:italic">
                            {col.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-plum/60 group-hover:text-aged-gold">
                          <span className="font-sans text-xs">{col.pieceCount}</span>
                          <ArrowRight className="h-4 w-4" strokeWidth={1.3} />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="col-span-5 flex items-center gap-6 border-l border-champagne/25 pl-10">
                  <img
                    src={hoveredCol.image}
                    alt={hoveredCol.title}
                    width={hoveredCol.width}
                    height={hoveredCol.height}
                    className="aspect-[4/5] h-64 w-52 shrink-0 object-cover"
                    style={{ objectPosition: hoveredCol.objectPosition }}
                  />
                  <div>
                    <p className="editorial-label text-[10px] text-aged-gold">
                      {hoveredCol.subtitle}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-light text-plum">
                      {hoveredCol.title}
                    </h3>
                    <p className="mt-2 font-sans text-sm font-light leading-relaxed text-plum/80">
                      {hoveredCol.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Full-Screen Deep Plum Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reduced ? { opacity: 0 } : { clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={
              reduced
                ? { opacity: 1 }
                : { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 0.7, ease: LUXURY_EASE } }
            }
            exit={
              reduced
                ? { opacity: 0 }
                : { clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.55, ease: LUXURY_EASE } }
            }
            className="fixed inset-0 z-[70] flex flex-col justify-between overflow-y-auto bg-plum px-6 pb-8 pt-4 text-pearl lg:hidden"
            style={{
              paddingTop: 'max(1rem, env(safe-area-inset-top))',
              paddingBottom: 'max(2rem, env(safe-area-inset-bottom))',
            }}
          >
            <div className="flex items-center justify-between border-b border-champagne/25 pb-4">
              <span className="font-display text-xl uppercase tracking-[0.28em] text-pearl">
                AURELLE
              </span>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  menuButtonRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center text-pearl transition-colors hover:text-champagne"
              >
                <X className="h-6 w-6" strokeWidth={1.35} />
              </button>
            </div>

            <nav aria-label="Mobile menu links" className="my-6 flex flex-col gap-2">
              {NAV_LINKS.map((item, idx) => (
                <div key={item.href} className="overflow-hidden border-b border-champagne/15 pb-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <motion.a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      initial={reduced ? { opacity: 0 } : { y: '100%', opacity: 0 }}
                      animate={
                        reduced
                          ? { opacity: 1 }
                          : {
                              y: '0%',
                              opacity: 1,
                              transition: {
                                duration: 0.75,
                                delay: 0.12 + idx * 0.06,
                                ease: LUXURY_EASE,
                              },
                            }
                      }
                      className="flex min-h-[48px] flex-1 items-baseline justify-between font-display text-3xl font-light text-pearl transition-colors active:text-champagne hover:text-champagne"
                    >
                      <span>{item.label}</span>
                      <span className="font-sans text-[11px] tracking-[0.24em] text-champagne/80">
                        0{idx + 1}
                      </span>
                    </motion.a>

                    {item.hasMega && (
                      <button
                        type="button"
                        onClick={() => setMobileCollectionsOpen((prev) => !prev)}
                        aria-expanded={mobileCollectionsOpen}
                        aria-label="Expand collections submenu"
                        className="flex h-11 w-11 shrink-0 items-center justify-center text-champagne active:opacity-75"
                      >
                        <ChevronDown
                          className={`h-5 w-5 transition-transform duration-300 ${
                            mobileCollectionsOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {item.hasMega && mobileCollectionsOpen && (
                    <div className="mt-2 space-y-1 border-l border-champagne/30 pl-4 pb-2">
                      {COLLECTIONS.map((col) => (
                        <button
                          key={col.id}
                          type="button"
                          onClick={() => {
                            setMenuOpen(false);
                            setMobileCollectionsOpen(false);
                            onSelectCollection?.(col.title);
                          }}
                          className="flex min-h-[44px] w-full items-center justify-between text-left font-display text-xl font-light text-lavender active:text-champagne"
                        >
                          <span>{col.title}</span>
                          <span className="font-sans text-[10px] uppercase tracking-[0.16em] text-champagne/80">
                            {col.pieceCount}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="space-y-4 border-t border-champagne/25 pt-5">
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenSearch();
                  }}
                  className="flex min-h-[44px] items-center gap-2 border border-champagne/35 px-4 text-xs uppercase tracking-[0.2em] text-pearl"
                >
                  <Search className="h-4 w-4 text-champagne" strokeWidth={1.35} />
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenWishlist();
                  }}
                  className="flex min-h-[44px] items-center gap-2 border border-champagne/35 px-4 text-xs uppercase tracking-[0.2em] text-pearl"
                >
                  <Heart className="h-4 w-4 text-champagne" strokeWidth={1.35} />
                  Wishlist ({wishlistCount})
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div
                  className="flex items-center gap-1"
                  role="group"
                  aria-label="Currency selector (sample rates)"
                >
                  <span className="mr-2 font-sans text-[10px] uppercase tracking-[0.16em] text-champagne">
                    Currency:
                  </span>
                  {['USD', 'EUR', 'INR'].map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => onChangeCurrency?.(code)}
                      aria-pressed={currency === code}
                      className={`min-h-[44px] min-w-[44px] border px-2 font-sans text-[11px] tracking-[0.14em] ${
                        currency === code
                          ? 'border-champagne bg-champagne text-plum'
                          : 'border-champagne/30 text-pearl/80'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>
              <p className="font-sans text-[13px] text-pearl/70">
                Private Salon · 22 Place Vendôme, Paris (Sample currency rates)
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

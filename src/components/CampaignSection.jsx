import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Plus, X } from 'lucide-react';
import { PRODUCTS } from '../data/aurelleData';
import { formatPrice } from '../utils/currency';
import { LUXURY_EASE, RevealLine } from './RevealText';
import { MagneticButton } from './MagneticButton';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const HOTSPOTS = [
  {
    id: 'earrings',
    productId: 'vespera-drop-earrings',
    desktopPos: 'lg:left-[75%] lg:top-[42%]',
    mobilePos: 'left-[74%] top-[24%]',
    tooltipAlign: 'right-0',
  },
  {
    id: 'necklace',
    productId: 'aurore-riviere-necklace',
    desktopPos: 'lg:left-[68%] lg:top-[64%]',
    mobilePos: 'left-[64%] top-[40%]',
    tooltipAlign: 'right-0 lg:right-0',
  },
];

/* 9B.2 Single Deep-Plum Dark Moment + 9C.4 Shop-the-Look Hotspots */
export function CampaignSection({ currency = 'USD', onDiscoverCampaign, onQuickView }) {
  const sectionRef = useRef(null);
  const reduced = useReducedMotionSafe();
  const [activeSpot, setActiveSpot] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['-6%', '6%']);

  useEffect(() => {
    if (!activeSpot) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveSpot(null);
    };
    const onDocPointerDown = (e) => {
      if (!e.target?.closest?.('[data-hotspot]')) {
        setActiveSpot(null);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDocPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDocPointerDown);
    };
  }, [activeSpot]);

  return (
    <section
      id="journal"
      ref={sectionRef}
      className="relative flex min-h-[88svh] items-end overflow-hidden bg-plum text-pearl lg:min-h-[96svh] lg:items-center"
    >
      {/* Full-Bleed Fashion Campaign Photograph with Scroll Parallax */}
      <motion.div
        style={{ y }}
        className="pointer-events-none absolute inset-[-6%_0] h-[112%] w-full"
        aria-hidden="true"
      >
        <img
          src="/images/campaign-hero.webp"
          alt="AURELLE autumn-winter high jewellery campaign portrait featuring diamond drop earrings and graduated rivière necklace"
          width={1344}
          height={756}
          loading="lazy"
          className="h-full w-full object-cover object-[76%_18%] lg:object-[72%_center]"
        />
      </motion.div>

      {/* Directional Deep Plum Scrim for Crisp WCAG AA Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum/95 via-plum/60 via-45% to-plum/20 lg:bg-gradient-to-r lg:from-plum/92 lg:via-plum/55 lg:via-45% lg:to-transparent"
      />

      {/* 9C.4 Shop-the-Look Champagne "+" Hotspots */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {HOTSPOTS.map((spot) => {
          const product = PRODUCTS.find((p) => p.id === spot.productId);
          if (!product) return null;
          const isOpen = activeSpot === spot.id;

          return (
            <div
              key={spot.id}
              data-hotspot="true"
              className={`pointer-events-auto absolute ${spot.mobilePos} ${spot.desktopPos}`}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveSpot((prev) => (prev === spot.id ? null : spot.id));
                }}
                aria-expanded={isOpen}
                aria-label={`Inspect ${product.name}`}
                className={`flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-champagne bg-plum/80 text-pearl backdrop-blur-sm transition-transform duration-300 active:scale-95 [@media(hover:hover)]:hover:scale-110 ${
                  isOpen ? 'ring-2 ring-champagne/60' : ''
                }`}
              >
                {isOpen ? (
                  <X className="h-3.5 w-3.5 text-champagne" strokeWidth={1.5} />
                ) : (
                  <Plus className="h-3.5 w-3.5 text-champagne" strokeWidth={1.5} />
                )}
              </button>

              {/* Desktop / Tablet Anchored Tooltip (sm+) */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.25, ease: LUXURY_EASE }}
                    className={`absolute top-6 z-30 hidden w-56 max-w-[calc(100vw-2rem)] border border-champagne/60 bg-pearl p-3.5 text-plum shadow-xl sm:block ${spot.tooltipAlign}`}
                  >
                    <p className="editorial-label text-[9px] text-aged-gold">{product.collection}</p>
                    <p className="mt-0.5 font-display text-lg font-normal text-plum">
                      {product.name}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <span className="font-sans text-xs tabular-nums text-plum/80">
                        {formatPrice(product.price, currency)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveSpot(null);
                          onQuickView?.(product);
                        }}
                        className="editorial-underline inline-flex min-h-[44px] items-center px-1 font-sans text-[10px] uppercase tracking-[0.18em] text-aged-gold hover:text-plum"
                      >
                        Inspect
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {/* Mobile Viewport-Clamped Hotspot Card (< sm) so tooltips never clip at 320px */}
        <AnimatePresence>
          {activeSpot &&
            (() => {
              const spot = HOTSPOTS.find((s) => s.id === activeSpot);
              const product = spot && PRODUCTS.find((p) => p.id === spot.productId);
              if (!product) return null;
              return (
                <motion.div
                  key={`mobile-${spot.id}`}
                  data-hotspot="true"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.25, ease: LUXURY_EASE }}
                  className="pointer-events-auto absolute inset-x-4 top-16 z-30 border border-champagne/70 bg-pearl/98 p-4 text-plum shadow-2xl sm:hidden"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="editorial-label text-[9px] text-aged-gold">
                        {product.collection}
                      </p>
                      <p className="mt-0.5 font-display text-xl font-normal text-plum">
                        {product.name}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveSpot(null)}
                      aria-label="Close look tooltip"
                      className="flex h-11 w-11 shrink-0 items-center justify-center text-plum active:opacity-70"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-3 border-t border-champagne/30 pt-2">
                    <span className="font-sans text-sm tabular-nums text-plum/85">
                      {formatPrice(product.price, currency)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveSpot(null);
                        onQuickView?.(product);
                      }}
                      className="inline-flex min-h-[44px] items-center bg-plum px-4 font-sans text-[10px] uppercase tracking-[0.18em] text-pearl active:bg-aged-gold"
                    >
                      Inspect
                    </button>
                  </div>
                </motion.div>
              );
            })()}
        </AnimatePresence>
      </div>

      {/* Magazine-Style Vertical Marginalia */}
      <span
        aria-hidden="true"
        className="editorial-label absolute right-4 top-8 text-[10px] tracking-[0.28em] text-champagne/85 [writing-mode:vertical-rl] sm:right-8 lg:right-12 lg:top-14"
      >
        AUTUMN — WINTER EDITION
      </span>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-12 pt-[50svh] sm:px-8 sm:pb-16 lg:px-12 lg:py-28">
        <div className="max-w-xl">
          <RevealLine>
            <p className="editorial-label small-caps flex items-center gap-3 text-champagne">
              <span>07 / Campaign N° 07</span>
              <span className="inline-block h-px w-8 bg-champagne/70" aria-hidden="true" />
              <span>Haute Joaillerie</span>
            </p>
          </RevealLine>

          <h2 className="display-monumental mt-5 font-display font-light text-pearl">
            <RevealLine delay={0.08}>
              <span>Beauty Beyond</span>
            </RevealLine>
            <RevealLine delay={0.16}>
              <span className="italic text-lavender">the Ordinary.</span>
            </RevealLine>
          </h2>

          <motion.p
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.2, ease: LUXURY_EASE }}
            className="mt-6 max-w-md font-sans text-[16px] font-light leading-relaxed text-pearl/85"
          >
            Photographed in Parisian twilight, our seasonal campaign explores how diamond light and
            ivory silk converse with quiet confidence.
          </motion.p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <MagneticButton
              onClick={onDiscoverCampaign}
              data-cursor="EXPLORE"
              className="group inline-flex min-h-[48px] items-center gap-4 border border-champagne/65 bg-plum/55 px-7 py-3.5 font-sans text-[11px] uppercase tracking-[0.22em] text-pearl backdrop-blur-sm transition-colors duration-300 hover:border-champagne hover:bg-champagne hover:text-plum"
            >
              <span>DISCOVER THE CAMPAIGN</span>
              <span className="flex items-center">
                <span className="h-px w-6 bg-current transition-all duration-300 group-hover:w-10" />
                <ArrowRight className="-ml-1 h-3.5 w-3.5" strokeWidth={1.5} />
              </span>
            </MagneticButton>
          </div>

          <p className="mt-10 border-t border-champagne/25 pt-4 font-display text-sm italic text-pearl/75">
            Tap &ldquo;+&rdquo; on the portrait to inspect the featured creations
          </p>
        </div>
      </div>
    </section>
  );
}

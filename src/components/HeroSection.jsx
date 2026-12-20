import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { LUXURY_EASE, RevealLine } from './RevealText';
import { MagneticButton } from './MagneticButton';
import { useFinePointer, useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export function HeroSection({ onExploreCollections, onDiscoverStory }) {
  const containerRef = useRef(null);
  const [pointer, setPointer] = useState({ x: 58, y: 45, px: 0, py: 0 });
  const isFine = useFinePointer();
  const reduced = useReducedMotionSafe();
  const interactive = isFine && !reduced;

  const handleMouseMove = (e) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({
      x: xPct,
      y: yPct,
      px: (xPct - 50) * -0.18,
      py: (yPct - 50) * -0.18,
    });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-pearl pt-16 sm:pt-20 lg:block"
    >
      {/* Desktop Full-Bleed Jewellery Backdrop (hidden below lg to avoid text-over-jewellery cramping) */}
      <div className="relative hidden lg:block lg:min-h-[100svh] lg:w-full">
        <div
          className="absolute inset-0 overflow-hidden"
          style={
            interactive
              ? {
                  transform: `translate3d(${pointer.px.toFixed(2)}px, ${pointer.py.toFixed(2)}px, 0)`,
                  transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
                }
              : undefined
          }
        >
          <motion.img
            src="/images/hero-jewellery.webp"
            alt="AURELLE 18k champagne gold diamond necklace and pear-cut diamond solitaire ring resting on lavender satin silk and white marble"
            width={1344}
            height={756}
            fetchPriority="high"
            initial={reduced ? { opacity: 1 } : { opacity: 0.4, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: LUXURY_EASE }}
            className={`h-full w-full object-cover object-[80%_center] xl:object-[68%_center] ${
              reduced ? '' : 'hero-ken-burns'
            }`}
          />

          {/* Subtle Left-Side Silk-Pearl Gradient Scrim for WCAG AA Contrast without obscuring jewellery */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-pearl/95 via-lavender/62 via-48% to-transparent"
          />

          {/* Cursor-Reactive Specular Light Sweep */}
          {interactive && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-500"
              style={{
                background: `radial-gradient(460px circle at ${pointer.x}% ${pointer.y}%, rgba(250, 248, 246, 0.32), rgba(198, 164, 108, 0.08) 42%, transparent 72%)`,
              }}
            />
          )}

          {/* Delicate Diamond Glints anchored over the pear diamond ring & pendant */}
          {!reduced && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <svg
                viewBox="0 0 24 24"
                className="glint-spark absolute left-[52.4%] top-[56.5%] h-5 w-5 text-pearl drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]"
              >
                <path
                  d="M12 0L13.6 10.4L24 12L13.6 13.6L12 24L10.4 13.6L0 12L10.4 10.4L12 0Z"
                  fill="currentColor"
                />
              </svg>
              <svg
                viewBox="0 0 24 24"
                style={{ animationDelay: '2.3s' }}
                className="glint-spark absolute left-[66.2%] top-[78.8%] h-4 w-4 text-pearl drop-shadow-[0_0_6px_rgba(255,255,255,0.85)]"
              >
                <path
                  d="M12 0L13.6 10.4L24 12L13.6 13.6L12 24L10.4 13.6L0 12L10.4 10.4L12 0Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Desktop Foreground Editorial Copy */}
        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-5rem)] max-w-[1440px] flex-col justify-between px-12 pb-10 pt-20">
          <div />

          <div className="max-w-xl">
            <RevealLine immediate delay={0.12}>
              <p className="editorial-label flex items-center gap-3 text-aged-gold">
                <span className="inline-block h-px w-8 bg-champagne" aria-hidden="true" />
                THE ART OF FINE JEWELLERY
              </p>
            </RevealLine>

            <h1 className="display-hero mt-6 font-display font-light text-plum">
              <RevealLine immediate delay={0.22}>
                <span>Elegance,</span>
              </RevealLine>
              <RevealLine immediate delay={0.32}>
                <span className="italic text-plum">Crafted to Last</span>
              </RevealLine>
              <RevealLine immediate delay={0.42}>
                <span>Forever.</span>
              </RevealLine>
            </h1>

            <RevealLine immediate delay={0.54}>
              <p className="mt-6 max-w-md font-sans text-base font-light leading-relaxed text-plum/85">
                Discover extraordinary pieces that celebrate timeless beauty, individuality, and the
                art of fine craftsmanship.
              </p>
            </RevealLine>

            <motion.div
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.68, ease: LUXURY_EASE }}
              className="mt-10 flex flex-wrap items-center gap-5"
            >
              <MagneticButton
                onClick={onExploreCollections}
                data-cursor="EXPLORE"
                className="group inline-flex min-h-[48px] items-center gap-3 bg-plum px-7 py-3.5 font-sans text-[11px] font-normal uppercase tracking-[0.22em] text-pearl transition-colors duration-300 hover:bg-aged-gold"
              >
                <span>EXPLORE COLLECTION</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-champagne transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </MagneticButton>

              <MagneticButton
                onClick={onDiscoverStory}
                className="editorial-underline inline-flex min-h-[48px] items-center px-2 py-3 font-sans text-[11px] font-normal uppercase tracking-[0.22em] text-plum transition-colors hover:text-aged-gold"
              >
                DISCOVER OUR STORY
              </MagneticButton>
            </motion.div>
          </div>

          {/* Bottom Editorial Scroll & Maison Marginalia */}
          <div className="flex items-end justify-between pt-8">
            <a
              href="#our-story"
              onClick={(e) => {
                e.preventDefault();
                onDiscoverStory?.();
              }}
              className="group flex items-center gap-4 text-plum/80 transition-colors hover:text-plum"
            >
              <span className="relative block h-10 w-px overflow-hidden bg-champagne/40">
                {!reduced && (
                  <motion.span
                    animate={{ y: ['-100%', '100%'] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="block h-1/2 w-full bg-aged-gold"
                  />
                )}
              </span>
              <span className="editorial-label text-[10px] text-aged-gold">
                Scroll to Discover
              </span>
            </a>

            <div className="text-right drop-shadow-[0_1px_8px_rgba(250,248,246,0.9)]">
              <p className="editorial-label text-[10px] text-plum">
                Sérénade &amp; Lumière High Jewellery
              </p>
              <p className="mt-0.5 font-display text-sm italic text-plum/90">
                18k Champagne Gold · Place Vendôme
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Art-Directed Hero Composition (< lg) */}
      <div className="flex min-h-[calc(100svh-4rem)] flex-col justify-between lg:hidden">
        {/* Jewellery Focal Frame */}
        <div className="relative w-full overflow-hidden bg-lavender/40">
          <div className="aspect-[4/3] max-h-[54svh] w-full sm:aspect-[16/10]">
            <motion.img
              src="/images/hero-jewellery.webp"
              alt="AURELLE 18k champagne gold diamond necklace and pear-cut diamond solitaire ring on lavender silk"
              width={1344}
              height={756}
              fetchPriority="high"
              initial={reduced ? { opacity: 1 } : { opacity: 0.5, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.15, ease: LUXURY_EASE }}
              className="h-full w-full object-cover object-[74%_54%]"
            />
          </div>
          {/* Soft Pearl Feather at Bottom Edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-pearl via-pearl/65 to-transparent"
          />
          <span className="editorial-label absolute bottom-4 left-4 right-4 truncate text-[10px] text-aged-gold sm:left-8">
            N° 01 · Haute Joaillerie · Paris
          </span>
        </div>

        {/* Mobile Editorial Typography & CTAs */}
        <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 pb-8 pt-4 sm:px-8 sm:pb-12">
          <RevealLine immediate delay={0.1}>
            <p className="editorial-label flex items-center gap-2.5 text-[11px] text-aged-gold">
              <span className="inline-block h-px w-6 bg-champagne" aria-hidden="true" />
              THE ART OF FINE JEWELLERY
            </p>
          </RevealLine>

          <h1 className="mt-4 font-display text-[clamp(2.2rem,9.2vw,3.6rem)] font-light leading-[0.98] tracking-[-0.015em] text-plum">
            <RevealLine immediate delay={0.18}>
              <span>Elegance,</span>
            </RevealLine>
            <RevealLine immediate delay={0.26}>
              <span className="italic">Crafted to Last</span>
            </RevealLine>
            <RevealLine immediate delay={0.34}>
              <span>Forever.</span>
            </RevealLine>
          </h1>

          <RevealLine immediate delay={0.44}>
            <p className="mt-4 font-sans text-[16px] font-light leading-relaxed text-plum/85">
              Discover extraordinary pieces that celebrate timeless beauty, individuality, and the
              art of fine craftsmanship.
            </p>
          </RevealLine>

          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.55, ease: LUXURY_EASE }}
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5"
          >
            <button
              type="button"
              onClick={onExploreCollections}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-plum px-6 py-3.5 font-sans text-[11px] font-normal uppercase tracking-[0.2em] text-pearl transition-all active:scale-[0.99] active:bg-aged-gold sm:w-auto"
            >
              <span>EXPLORE COLLECTION</span>
              <ArrowRight className="h-3.5 w-3.5 text-champagne" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={onDiscoverStory}
              className="inline-flex min-h-[48px] w-full items-center justify-center border border-champagne/60 px-6 py-3.5 font-sans text-[11px] font-normal uppercase tracking-[0.2em] text-plum transition-all active:scale-[0.99] active:border-plum sm:w-auto"
            >
              DISCOVER OUR STORY
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

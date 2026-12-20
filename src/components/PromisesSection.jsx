import { motion } from 'framer-motion';
import { BRAND_PROMISES } from '../data/aurelleData';
import { LUXURY_EASE, RevealLine } from './RevealText';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

function PromiseGlyph({ id, reduced }) {
  const pathProps = reduced
    ? {}
    : {
        initial: { pathLength: 0, opacity: 0.2 },
        whileInView: { pathLength: 1, opacity: 1 },
        viewport: { once: true, amount: 0.4 },
        transition: { duration: 1.2, ease: LUXURY_EASE },
      };

  if (id === 'craftsmanship') {
    return (
      <svg viewBox="0 0 48 48" className="h-11 w-11 text-aged-gold" fill="none" aria-hidden="true">
        <motion.path
          d="M24 6L38 18L24 42L10 18L24 6Z"
          stroke="currentColor"
          strokeWidth="1"
          {...pathProps}
        />
        <motion.path
          d="M10 18H38M17 18L24 42L31 18M24 6L17 18M24 6L31 18"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.7"
          {...pathProps}
        />
      </svg>
    );
  }

  if (id === 'timeless') {
    return (
      <svg viewBox="0 0 48 48" className="h-11 w-11 text-aged-gold" fill="none" aria-hidden="true">
        <motion.circle
          cx="24"
          cy="24"
          r="16"
          stroke="currentColor"
          strokeWidth="1"
          {...pathProps}
        />
        <motion.circle
          cx="24"
          cy="24"
          r="9"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.7"
          {...pathProps}
        />
        <motion.path
          d="M24 4V11M24 37V44M4 24H11M37 24H44"
          stroke="currentColor"
          strokeWidth="0.9"
          {...pathProps}
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" className="h-11 w-11 text-aged-gold" fill="none" aria-hidden="true">
      <motion.path
        d="M24 8C29 15 34 21 34 28C34 33.5228 29.5228 38 24 38C18.4772 38 14 33.5228 14 28C14 21 19 15 24 8Z"
        stroke="currentColor"
        strokeWidth="1"
        {...pathProps}
      />
      <motion.path
        d="M24 16V30M19 24H29"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.7"
        {...pathProps}
      />
    </svg>
  );
}

export function PromisesSection() {
  const reduced = useReducedMotionSafe();

  return (
    <section className="relative overflow-x-clip bg-pearl py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-champagne/35 pb-8 sm:flex-row sm:items-end">
          <div>
            <RevealLine>
              <p className="editorial-label small-caps text-aged-gold">08 / The House Standard</p>
            </RevealLine>
            <h2 className="display-section mt-3 font-display font-light text-plum">
              <RevealLine delay={0.08}>
                <span>Pillars of the</span>
              </RevealLine>
              <RevealLine delay={0.16}>
                <span className="italic">Maison</span>
              </RevealLine>
            </h2>
          </div>
          <p className="editorial-label text-[10px] text-plum/60">
            Guaranteed Provenance · Place Vendôme
          </p>
        </div>

        {/* Three Pillars Separated Solely by Thin Champagne Hairlines (No Cards) */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-champagne/35 lg:mt-16 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {BRAND_PROMISES.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, delay: idx * 0.1, ease: LUXURY_EASE }}
              className="py-8 first:pt-0 last:pb-0 lg:px-10 lg:py-4 lg:first:pl-0 lg:last:pr-0"
            >
              <div className="flex items-center justify-between">
                <PromiseGlyph id={pillar.id} reduced={reduced} />
                <span className="font-display text-2xl font-light text-champagne">
                  0{idx + 1}
                </span>
              </div>

              <h3 className="mt-7 font-display text-3xl font-light text-plum">{pillar.title}</h3>
              <p className="mt-3 font-sans text-[16px] font-light leading-[1.7] text-plum/80">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

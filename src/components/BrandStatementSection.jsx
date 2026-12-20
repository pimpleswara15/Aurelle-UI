import { motion } from 'framer-motion';
import { ClipRevealPlate, LUXURY_EASE, RevealLine } from './RevealText';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export function BrandStatementSection() {
  const reduced = useReducedMotionSafe();

  return (
    <section
      id="our-story"
      className="relative overflow-x-clip bg-ivory py-20 sm:py-28 lg:py-36"
    >
      {/* Subtle Monogram Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-4%] top-12 select-none font-display text-[14rem] font-light leading-none text-plum/[0.035] sm:right-8 sm:text-[22rem] lg:text-[28rem]"
      >
        A
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Top Editorial Eyebrow & Animated Champagne Rule */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <RevealLine>
            <p className="editorial-label small-caps text-aged-gold">
              02 / La Maison Aurelle · Depuis 1928
            </p>
          </RevealLine>
          <motion.div
            initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease: LUXURY_EASE }}
            style={{ originX: 0 }}
            className="h-px w-full max-w-md bg-champagne/55 sm:w-64 lg:w-96"
          />
        </div>

        {/* Main Asymmetric 12-Column Spread */}
        <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Oversized Serif Typography & Poetic Narrative */}
          <div className="min-w-0 lg:col-span-5 lg:pt-8">
            <h2 className="display-section font-display font-light text-plum">
              <RevealLine>
                <span>More Than</span>
              </RevealLine>
              <RevealLine delay={0.08}>
                <span className="italic">Jewellery.</span>
              </RevealLine>
              <RevealLine delay={0.16}>
                <span>A Legacy of</span>
              </RevealLine>
              <RevealLine delay={0.24}>
                <span>Elegance.</span>
              </RevealLine>
            </h2>

            <motion.div
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, delay: 0.25, ease: LUXURY_EASE }}
              className="mt-8 space-y-5 font-sans text-[16px] font-light leading-[1.75] text-plum/85"
            >
              <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[3.5rem] first-letter:font-light first-letter:leading-[0.78] first-letter:text-aged-gold">
                Born in the hush of Place Vendôme, AURELLE treats precious metal and rare gemstones
                not as ornament, but as sculpted light. Each silhouette begins as a gouache study on
                cotton rag before meeting flame, file, and diamond.
              </p>
              <p>
                Draped in soft lavender velvet and finished in our signature 18k champagne alloy, our
                creations whisper rather than proclaim — destined to mark life’s quietest, most
                unforgettable thresholds.
              </p>
            </motion.div>

            {/* Editorial Signature Footnote */}
            <div className="mt-10 border-t border-champagne/40 pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <p className="font-display text-xl italic text-plum">
                    &ldquo;Light held in silence.&rdquo;
                  </p>
                  <p className="mt-1 editorial-label text-[10px] text-aged-gold">
                    Maison Philosophy · Paris Atelier
                  </p>
                </div>
                <span className="font-display text-3xl font-light text-champagne">48°52&apos;N</span>
              </div>
            </div>
          </div>

          {/* Right Column: Overlapping Asymmetric Plates */}
          <div className="min-w-0 lg:col-span-7">
            <div className="relative grid grid-cols-12 items-start gap-4 sm:gap-6">
              {/* Primary Tall Plate with Arch Gem-Cut Mask & Desktop Marble Reflection */}
              <div className="col-span-9 sm:col-span-8 lg:col-start-2 lg:col-span-7">
                <p className="mb-2.5 editorial-label small-caps text-[10px] text-aged-gold">
                  Plate I · Travertine &amp; 18k Champagne Gold
                </p>
                <ClipRevealPlate className="overflow-hidden">
                  <div className="gem-arch overflow-hidden">
                    <img
                      src="/images/brand-story-1.webp"
                      alt="18k champagne gold pear-cut diamond ring balanced on an ivory travertine plinth against lavender silk"
                      width={864}
                      height={1152}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover object-center"
                    />
                  </div>
                </ClipRevealPlate>
                {/* 9C.6 Subtle Desktop Marble Reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden h-16 overflow-hidden opacity-60 lg:block"
                >
                  <img
                    src="/images/brand-story-1.webp"
                    alt=""
                    width={864}
                    height={1152}
                    className="marble-reflection h-full w-full object-cover object-bottom"
                  />
                </div>
              </div>

              {/* Overlapping Atelier Sketch Plate */}
              <div className="col-span-8 col-start-5 -mt-14 sm:col-span-6 sm:col-start-7 sm:-mt-32 lg:col-span-6 lg:col-start-7 lg:-mt-40">
                <ClipRevealPlate
                  delay={0.18}
                  className="overflow-hidden border-l-4 border-t-4 border-ivory sm:border-l-8 sm:border-t-8"
                >
                  <img
                    src="/images/brand-story-2.webp"
                    alt="Parisian haute joaillerie workbench with loose pear diamonds, brass calipers, and gouache ring sketches"
                    width={864}
                    height={1152}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover object-center"
                  />
                </ClipRevealPlate>
                <p className="mt-3 text-right editorial-label text-[10px] text-plum/70">
                  Plate II · Gouache Studies &amp; Loose Parcels
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

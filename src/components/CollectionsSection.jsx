import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, X } from 'lucide-react';
import { COLLECTIONS } from '../data/aurelleData';
import { ClipRevealPlate, LUXURY_EASE, RevealLine } from './RevealText';
import { useFinePointer, useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export function CollectionsSection({ onSelectCollection }) {
  const reduced = useReducedMotionSafe();
  const isFine = useFinePointer();
  const listRef = useRef(null);
  const mobileDirRef = useRef(null);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [tappedPreviewId, setTappedPreviewId] = useState(null);
  const [previewPos, setPreviewPos] = useState({ x: 0, y: 0 });
  const [diamondEdit, goldenHeirlooms, pearlReverie, eternalElegance] = COLLECTIONS;

  const canHoverPreview = isFine && !reduced;

  // Outside-tap dismissal for mobile tap-to-preview directory
  useEffect(() => {
    if (!tappedPreviewId) return;
    const onOutside = (e) => {
      if (mobileDirRef.current && !mobileDirRef.current.contains(e.target)) {
        setTappedPreviewId(null);
      }
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') setTappedPreviewId(null);
    };
    document.addEventListener('pointerdown', onOutside);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('pointerdown', onOutside);
      window.removeEventListener('keydown', onEsc);
    };
  }, [tappedPreviewId]);

  const handleListMove = (e) => {
    if (!canHoverPreview || !listRef.current) return;
    const rect = listRef.current.getBoundingClientRect();
    setPreviewPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section id="collections" className="relative overflow-x-clip bg-pearl py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-champagne/35 pb-8 lg:flex-row lg:items-end">
          <div>
            <RevealLine>
              <p className="editorial-label small-caps text-aged-gold">03 / Signature Collections</p>
            </RevealLine>
            <h2 className="display-section mt-3 font-display font-light text-plum">
              <RevealLine delay={0.08}>
                <span>Four Studies in</span>
              </RevealLine>
              <RevealLine delay={0.16}>
                <span className="italic">Quiet Brilliance</span>
              </RevealLine>
            </h2>
          </div>

          <p className="max-w-sm font-sans text-[15px] font-light leading-relaxed text-plum/80">
            Curated seasonal editions uniting architectural diamond cutting, satin-brushed gold,
            and luminous South Sea pearls.
          </p>
        </div>

        {/* 9C.3 Desktop-Only Oversized Serif Hover-List With Cursor-Following Preview */}
        <div
          ref={listRef}
          onMouseMove={handleListMove}
          onMouseLeave={() => setHoveredItem(null)}
          className="relative mt-10 hidden border-b border-champagne/35 pb-10 lg:block"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="editorial-label small-caps text-[10px] text-aged-gold">
              Editorial Directory · Hover to Preview
            </span>
            <span className="editorial-label text-[10px] text-plum/55">04 Editions</span>
          </div>

          <div className="divide-y divide-champagne/25">
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                onMouseEnter={() => setHoveredItem(col)}
                onClick={() => onSelectCollection?.(col.title)}
                data-cursor="EXPLORE"
                className="group flex w-full items-baseline justify-between py-4 text-left transition-colors"
              >
                <div className="flex items-baseline gap-6">
                  <span className="font-sans text-[11px] tracking-[0.22em] text-aged-gold">
                    {col.number}
                  </span>
                  <span className="font-display text-4xl font-light text-plum transition-all duration-500 ease-luxury group-hover:translate-x-3 group-hover:italic xl:text-5xl">
                    {col.title}
                  </span>
                </div>
                <div className="flex items-center gap-6">
                  <span className="font-display text-lg italic text-plum/70">{col.subtitle}</span>
                  <span className="editorial-label text-[10px] text-aged-gold">{col.pieceCount}</span>
                  <ArrowUpRight className="h-4 w-4 text-aged-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </button>
            ))}
          </div>

          {/* Cursor-Following Preview Plate */}
          {canHoverPreview && hoveredItem && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-30 h-64 w-52 overflow-hidden border border-champagne/45 bg-pearl shadow-2xl"
              style={{
                transform: `translate3d(${(previewPos.x + 28).toFixed(1)}px, ${(
                  previewPos.y - 120
                ).toFixed(1)}px, 0)`,
                transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <img
                src={hoveredItem.image}
                alt=""
                width={hoveredItem.width}
                height={hoveredItem.height}
                className="h-full w-full object-cover"
                style={{ objectPosition: hoveredItem.objectPosition }}
              />
            </div>
          )}
        </div>

        {/* Mobile & Tablet Tap-to-Preview Editorial Directory (< lg) */}
        <div ref={mobileDirRef} className="mt-8 border-b border-champagne/35 pb-6 lg:hidden">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="editorial-label small-caps text-[10px] text-aged-gold">
              Editorial Directory · Tap to Preview
            </span>
            <span className="editorial-label text-[10px] text-plum/60">04 Editions</span>
          </div>

          <div className="divide-y divide-champagne/25">
            {COLLECTIONS.map((col) => {
              const isExpanded = tappedPreviewId === col.id;
              return (
                <div key={col.id} className="py-2">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setTappedPreviewId((prev) => (prev === col.id ? null : col.id))
                    }
                    className="flex min-h-[48px] w-full items-center justify-between gap-3 py-2 text-left active:opacity-80"
                  >
                    <div className="flex min-w-0 items-baseline gap-3">
                      <span className="font-sans text-[11px] tracking-[0.2em] text-aged-gold">
                        {col.number}
                      </span>
                      <span
                        className={`truncate font-display text-2xl font-light text-plum ${
                          isExpanded ? 'italic text-aged-gold' : ''
                        }`}
                      >
                        {col.title}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-aged-gold transition-transform duration-300 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        animate={
                          reduced ? { opacity: 1 } : { opacity: 1, height: 'auto' }
                        }
                        exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.32, ease: LUXURY_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="mt-2 mb-3 grid grid-cols-12 items-center gap-4 border border-champagne/35 bg-ivory p-3">
                          <img
                            src={col.image}
                            alt={`${col.title} preview`}
                            width={col.width}
                            height={col.height}
                            className="col-span-5 aspect-[4/5] w-full object-cover"
                            style={{ objectPosition: col.objectPosition }}
                          />
                          <div className="col-span-7 min-w-0">
                            <div className="flex items-start justify-between gap-1">
                              <p className="editorial-label text-[9px] text-aged-gold">
                                {col.subtitle}
                              </p>
                              <button
                                type="button"
                                onClick={() => setTappedPreviewId(null)}
                                aria-label={`Close ${col.title} preview`}
                                className="-mr-1 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center text-plum/70 active:text-plum"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <p className="mt-1 font-sans text-[13px] font-light leading-snug text-plum/85">
                              {col.description}
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                setTappedPreviewId(null);
                                onSelectCollection?.(col.title);
                              }}
                              className="mt-3 inline-flex min-h-[44px] items-center gap-2 bg-plum px-4 font-sans text-[10px] uppercase tracking-[0.18em] text-pearl active:bg-aged-gold"
                            >
                              <span>Explore</span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-champagne" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* 01 — Full-Bleed Horizontal Editorial Banner */}
        <article className="mt-12 lg:mt-16">
          <button
            type="button"
            onClick={() => onSelectCollection?.(diamondEdit.title)}
            data-cursor="EXPLORE"
            className="group block w-full text-left active:opacity-90"
          >
            <ClipRevealPlate className="relative overflow-hidden bg-lavender/40">
              <div className="aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
                <img
                  src={diamondEdit.image}
                  alt={`${diamondEdit.title} — sculptural diamond collar necklace and pear solitaire`}
                  width={diamondEdit.width}
                  height={diamondEdit.height}
                  loading="lazy"
                  style={{ objectPosition: diamondEdit.objectPosition }}
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-luxury [@media(hover:hover)]:group-hover:scale-[1.035]"
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-plum/0 transition-colors duration-700 ease-luxury [@media(hover:hover)]:group-hover:bg-plum/20"
              />
            </ClipRevealPlate>

            <div className="mt-5 flex flex-col justify-between gap-4 border-b border-champagne/30 pb-6 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <div className="flex items-center gap-4">
                  <span className="font-display text-2xl font-light text-champagne">
                    {diamondEdit.number}
                  </span>
                  <span className="editorial-label small-caps text-[10px] text-aged-gold">
                    {diamondEdit.subtitle} · {diamondEdit.pieceCount}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-3xl font-light text-plum transition-transform duration-500 ease-luxury sm:text-4xl [@media(hover:hover)]:group-hover:translate-x-2">
                  {diamondEdit.title}
                </h3>
              </div>

              <div className="flex max-w-md items-end justify-between gap-6">
                <p className="font-sans text-[15px] font-light text-plum/80">
                  {diamondEdit.description}
                </p>
                <ArrowUpRight
                  className="h-5 w-5 shrink-0 text-aged-gold transition-transform duration-300 [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5"
                  strokeWidth={1.35}
                />
              </div>
            </div>
          </button>
        </article>

        {/* Staggered Asymmetric Sequence for 02, 03, 04 (Gem-Cut Masks Mixed With Rectangles) */}
        <div className="mt-14 grid grid-cols-1 gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          {/* 02 — Golden Heirlooms (Pear-Drop Gem-Cut Mask) */}
          <article className="min-w-0 lg:col-span-5">
            <button
              type="button"
              onClick={() => onSelectCollection?.(goldenHeirlooms.title)}
              data-cursor="EXPLORE"
              className="group block w-full text-left active:opacity-90"
            >
              <ClipRevealPlate className="relative overflow-hidden bg-pearl">
                <div className="gem-pear aspect-[4/5] w-full overflow-hidden bg-ivory">
                  <img
                    src={goldenHeirlooms.image}
                    alt={`${goldenHeirlooms.title} — brushed 18k champagne gold cuff and heirloom bands`}
                    width={goldenHeirlooms.width}
                    height={goldenHeirlooms.height}
                    loading="lazy"
                    style={{ objectPosition: goldenHeirlooms.objectPosition }}
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-luxury [@media(hover:hover)]:group-hover:scale-[1.04]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="gem-pear pointer-events-none absolute inset-0 bg-plum/0 transition-colors duration-700 ease-luxury [@media(hover:hover)]:group-hover:bg-plum/18"
                />
              </ClipRevealPlate>

              <div className="mt-5 border-t border-champagne/35 pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="editorial-label small-caps text-[10px] text-aged-gold">
                    {goldenHeirlooms.number} · {goldenHeirlooms.subtitle}
                  </span>
                  <span className="editorial-label text-[10px] text-plum/60">
                    {goldenHeirlooms.pieceCount}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-3xl font-light text-plum transition-transform duration-500 ease-luxury [@media(hover:hover)]:group-hover:translate-x-1.5">
                  {goldenHeirlooms.title}
                </h3>
                <p className="mt-2 font-sans text-[15px] font-light leading-relaxed text-plum/80">
                  {goldenHeirlooms.description}
                </p>
              </div>
            </button>
          </article>

          {/* 03 — Pearl Reverie (Oval Gem-Cut Mask) */}
          <article className="min-w-0 lg:col-span-3 lg:mt-28">
            <button
              type="button"
              onClick={() => onSelectCollection?.(pearlReverie.title)}
              data-cursor="EXPLORE"
              className="group block w-full text-left active:opacity-90"
            >
              <ClipRevealPlate delay={0.12} className="relative overflow-hidden bg-pearl">
                <div className="gem-oval aspect-[3/4] w-full overflow-hidden bg-lavender/30">
                  <img
                    src={pearlReverie.image}
                    alt={`${pearlReverie.title} — South Sea pearl and diamond drop earrings over marble`}
                    width={pearlReverie.width}
                    height={pearlReverie.height}
                    loading="lazy"
                    style={{ objectPosition: pearlReverie.objectPosition }}
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-luxury [@media(hover:hover)]:group-hover:scale-[1.04]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="gem-oval pointer-events-none absolute inset-0 bg-plum/0 transition-colors duration-700 ease-luxury [@media(hover:hover)]:group-hover:bg-plum/18"
                />
              </ClipRevealPlate>

              <div className="mt-4 border-t border-champagne/35 pt-4">
                <span className="editorial-label small-caps text-[10px] text-aged-gold">
                  {pearlReverie.number} · {pearlReverie.subtitle}
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-light text-plum transition-transform duration-500 ease-luxury sm:text-3xl [@media(hover:hover)]:group-hover:translate-x-1.5">
                  {pearlReverie.title}
                </h3>
                <p className="mt-2 font-sans text-[15px] font-light leading-relaxed text-plum/80">
                  {pearlReverie.description}
                </p>
              </div>
            </button>
          </article>

          {/* 04 — Eternal Elegance (Sharp Editorial Portrait 3:4) */}
          <article className="min-w-0 lg:col-span-4 lg:-mt-8">
            <button
              type="button"
              onClick={() => onSelectCollection?.(eternalElegance.title)}
              data-cursor="EXPLORE"
              className="group block w-full text-left active:opacity-90"
            >
              <ClipRevealPlate delay={0.18} className="relative overflow-hidden bg-lavender/35">
                <div className="aspect-[3/4] w-full">
                  <img
                    src={eternalElegance.image}
                    alt={`${eternalElegance.title} — model wearing graduated champagne gold diamond rivière necklace`}
                    width={eternalElegance.width}
                    height={eternalElegance.height}
                    loading="lazy"
                    style={{ objectPosition: eternalElegance.objectPosition }}
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-luxury [@media(hover:hover)]:group-hover:scale-[1.04]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-plum/0 transition-colors duration-700 ease-luxury [@media(hover:hover)]:group-hover:bg-plum/18"
                />
                <span className="editorial-label absolute right-3 top-4 bg-plum/40 px-1.5 py-1 text-[10px] text-pearl/95 backdrop-blur-[2px] [writing-mode:vertical-rl] sm:right-4 sm:top-5 sm:bg-transparent sm:p-0 sm:backdrop-blur-none sm:drop-shadow">
                  On The Silhouette
                </span>
              </ClipRevealPlate>

              <motion.div
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: LUXURY_EASE }}
                className="mt-5 border-t border-champagne/35 pt-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="editorial-label small-caps text-[10px] text-aged-gold">
                    {eternalElegance.number} · {eternalElegance.subtitle}
                  </span>
                  <span className="editorial-label text-[10px] text-plum/60">
                    {eternalElegance.pieceCount}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-3xl font-light text-plum transition-transform duration-500 ease-luxury [@media(hover:hover)]:group-hover:translate-x-1.5">
                  {eternalElegance.title}
                </h3>
                <p className="mt-2 font-sans text-[15px] font-light leading-relaxed text-plum/80">
                  {eternalElegance.description}
                </p>
              </motion.div>
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}

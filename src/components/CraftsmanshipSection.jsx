import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CRAFTSMANSHIP_CHAPTERS } from '../data/aurelleData';
import { JewellersLoupe } from './JewellersLoupe';
import { ClipRevealPlate, LUXURY_EASE, RevealLine } from './RevealText';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const ANATOMY_LABELS = [
  { id: 'table', label: 'Table', x: '50%', y: '37%', lineEnd: '50%,45%', note: 'Upper flat facet admitting ambient light' },
  { id: 'crown', label: 'Crown', x: '22%', y: '44%', lineEnd: '38%,47%', note: 'Angled upper facets framing brilliance' },
  { id: 'prongs', label: 'Prongs', x: '77%', y: '50%', lineEnd: '65%,53%', note: 'Whisper-fine 18k champagne gold claws' },
  { id: 'pavilion', label: 'Pavilion', x: '24%', y: '74%', lineEnd: '41%,68%', note: 'Lower prism facets reflecting fire upward' },
];

/* Tier 2.9 — Journey of a Masterpiece (Inspiration -> Sketch -> Cutting & Setting -> Finished Piece)
   + Tier 3.15 — Gem Anatomy Diagram inside Stage 03 */
function JourneyVisualOverlay({ stageIndex, reduced }) {
  const [selectedTerm, setSelectedTerm] = useState(ANATOMY_LABELS[0]);

  if (stageIndex === 1) {
    // Stage 02: Sketch — Self-drawing SVG line-art ring & pear outline
    return (
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-ivory/78 backdrop-blur-[2px]">
        <svg viewBox="0 0 320 240" className="h-4/5 w-4/5 text-plum" fill="none">
          <motion.path
            d="M160 34 C178 62, 206 94, 206 118 C206 142, 185 162, 160 162 C135 162, 114 142, 114 118 C114 94, 142 62, 160 34 Z"
            stroke="currentColor"
            strokeWidth="1.15"
            initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.35, ease: LUXURY_EASE }}
          />
          <motion.ellipse
            cx="160"
            cy="158"
            rx="72"
            ry="32"
            stroke="#7D5E2F"
            strokeWidth="1"
            strokeDasharray="4 4"
            initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, delay: 0.25, ease: LUXURY_EASE }}
          />
          <motion.path
            d="M160 14 L160 226 M74 118 L246 118"
            stroke="#C6A46C"
            strokeOpacity="0.45"
            strokeWidth="0.8"
            initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, delay: 0.4, ease: LUXURY_EASE }}
          />
        </svg>
        <span className="editorial-label absolute bottom-4 left-4 bg-pearl/90 px-3 py-1 text-[10px] text-aged-gold">
          Illustrative Gouache Line Study · Visual Preview
        </span>
      </div>
    );
  }

  if (stageIndex === 2) {
    // Stage 03: Cutting & Setting + Interactive Gem Anatomy Diagram (Crown, Table, Pavilion, Prongs)
    return (
      <div className="absolute inset-0 z-20 flex flex-col justify-between bg-plum/72 p-4 text-pearl backdrop-blur-[2px]">
        <div className="flex items-center justify-between gap-2">
          <span className="editorial-label text-[10px] text-champagne">
            Gem Anatomy · Tap Term to Inspect
          </span>
          <span className="font-display text-xs italic text-pearl/80">
            Illustrative Facet Diagram
          </span>
        </div>

        <div className="relative mx-auto my-auto h-48 w-64 sm:h-56 sm:w-72">
          <svg viewBox="0 0 240 190" className="h-full w-full" fill="none">
            {/* Pear Stone Silhouette */}
            <motion.path
              d="M120 22 C142 52, 168 86, 168 112 C168 140, 146 162, 120 162 C94 162, 72 140, 72 112 C72 86, 98 52, 120 22 Z"
              stroke="#FAF8F6"
              strokeWidth="1.2"
              initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.0, ease: LUXURY_EASE }}
            />
            {/* Inner Table & Facet Lines */}
            <motion.path
              d="M120 46 L146 88 L138 134 L102 134 L94 88 Z M120 22 L120 46 M168 112 L138 134 M72 112 L102 134 M120 162 L120 134"
              stroke="#C6A46C"
              strokeWidth="0.9"
              initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.15, delay: 0.2, ease: LUXURY_EASE }}
            />
            {/* Prong Claws */}
            <circle cx="88" cy="84" r="3" fill="#C6A46C" />
            <circle cx="152" cy="84" r="3" fill="#C6A46C" />
            <circle cx="96" cy="144" r="3" fill="#C6A46C" />
            <circle cx="144" cy="144" r="3" fill="#C6A46C" />
          </svg>

          {ANATOMY_LABELS.map((item) => {
            const active = selectedTerm.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTerm(item);
                }}
                style={{ left: item.x, top: item.y }}
                className="group absolute flex min-h-[44px] min-w-[44px] -translate-x-1/2 -translate-y-1/2 items-center justify-center"
              >
                <span
                  className={`border px-2 py-0.5 font-sans text-[9px] uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? 'border-champagne bg-champagne text-plum'
                      : 'border-champagne/60 bg-plum/90 text-pearl [@media(hover:hover)]:group-hover:border-champagne'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        <p className="border-t border-champagne/30 pt-2.5 text-center font-sans text-xs text-pearl/90">
          <span className="text-champagne">{selectedTerm.label}:</span> {selectedTerm.note}
        </p>
      </div>
    );
  }

  return null;
}

export function CraftsmanshipSection() {
  const [activeChapter, setActiveChapter] = useState(0);
  const chapterRefs = useRef([]);
  const reduced = useReducedMotionSafe();

  useEffect(() => {
    const els = chapterRefs.current.filter(Boolean);
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-chapter-idx'));
            if (!Number.isNaN(idx)) {
              setActiveChapter(idx);
            }
          }
        });
      },
      {
        rootMargin: '-38% 0px -45% 0px',
        threshold: 0.05,
      }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current = CRAFTSMANSHIP_CHAPTERS[activeChapter] || CRAFTSMANSHIP_CHAPTERS[0];
  const progressPct = ((activeChapter + 1) / CRAFTSMANSHIP_CHAPTERS.length) * 100;

  return (
    <section
      id="craftsmanship"
      className="relative overflow-x-clip bg-pearl py-20 text-plum sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-champagne/35 pb-8 lg:flex-row lg:items-end">
          <div>
            <RevealLine>
              <p className="editorial-label small-caps text-aged-gold">
                05 / The Journey of a Masterpiece
              </p>
            </RevealLine>
            <h2 className="display-section mt-3 font-display font-light text-plum">
              <RevealLine delay={0.08}>
                <span>Every Detail</span>
              </RevealLine>
              <RevealLine delay={0.16}>
                <span className="italic text-aged-gold">Tells a Story.</span>
              </RevealLine>
            </h2>
          </div>

          <p className="max-w-sm font-sans text-[15px] font-light leading-relaxed text-plum/80">
            Inspiration → Sketch → Cutting &amp; Setting → Finished Piece. Illustrative stages
            paired with our 2.2× atelier loupe.
          </p>
        </div>

        {/* Desktop Sticky Documentary Layout (lg+) */}
        <div className="mt-14 hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Column: Scrolling Chapters */}
          <div className="lg:col-span-5">
            <div className="space-y-12">
              {CRAFTSMANSHIP_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeChapter;
                return (
                  <article
                    key={chapter.number}
                    ref={(el) => {
                      chapterRefs.current[idx] = el;
                    }}
                    data-chapter-idx={idx}
                    onClick={() => setActiveChapter(idx)}
                    className={`cursor-pointer border-l pl-8 transition-all duration-500 ease-luxury ${
                      isActive
                        ? 'border-champagne opacity-100'
                        : 'border-champagne/25 opacity-45 hover:opacity-75'
                    } ${idx === CRAFTSMANSHIP_CHAPTERS.length - 1 ? 'pb-12' : 'pb-24'}`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-5xl font-light text-champagne">
                        {chapter.number}
                      </span>
                      <span className="editorial-label small-caps text-[11px] text-aged-gold">
                        {chapter.stage}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-light text-plum">
                      {chapter.atelierHeading}
                    </h3>

                    <p className="mt-4 font-sans text-[16px] font-light leading-[1.75] text-plum/85">
                      {chapter.description}
                    </p>

                    <p className="mt-5 editorial-label text-[10px] text-aged-gold">
                      {chapter.note}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right Column: Sticky Macro Plate + Journey Stage SVG + Loupe 2.0 */}
          <div className="lg:sticky lg:top-28 lg:col-span-7">
            <div className="mb-5 flex items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <span className="editorial-label text-[10px] text-aged-gold">
                  Stage {current.number} / 04
                </span>
                <span className="font-display text-sm italic text-plum/85">
                  {current.stage} — {current.atelierHeading}
                </span>
              </div>
              <span className="editorial-label text-[10px] text-plum/60">
                {activeChapter === 0 || activeChapter === 3
                  ? 'Move cursor for 2.2× Loupe'
                  : 'Illustrative Diagram'}
              </span>
            </div>

            <div className="mb-6 h-px w-full bg-champagne/25">
              <motion.div
                className="h-full bg-champagne"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: reduced ? 0.15 : 0.65, ease: LUXURY_EASE }}
              />
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory">
              {CRAFTSMANSHIP_CHAPTERS.map((chap, idx) => {
                const isActive = idx === activeChapter;
                return (
                  <div
                    key={chap.number}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-700 ease-luxury ${
                      isActive ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
                    }`}
                  >
                    <JewellersLoupe
                      src={chap.image}
                      alt={`Stage ${chap.number}: ${chap.stage} — ${chap.atelierHeading}`}
                      width={chap.width}
                      height={chap.height}
                      detailText={chap.loupeDetail}
                      className="h-full w-full"
                    >
                      {isActive && <JourneyVisualOverlay stageIndex={idx} reduced={reduced} />}
                    </JewellersLoupe>
                  </div>
                );
              })}
            </div>

            {/* Stage Selector Strip */}
            <div className="mt-5 grid grid-cols-4 gap-4 border-t border-champagne/30 pt-4">
              {CRAFTSMANSHIP_CHAPTERS.map((chap, idx) => (
                <button
                  key={chap.number}
                  type="button"
                  onClick={() => {
                    setActiveChapter(idx);
                    chapterRefs.current[idx]?.scrollIntoView({
                      behavior: reduced ? 'auto' : 'smooth',
                      block: 'center',
                    });
                  }}
                  className={`min-h-[44px] text-left transition-colors ${
                    idx === activeChapter ? 'text-aged-gold' : 'text-plum/55 hover:text-plum'
                  }`}
                >
                  <span className="block font-sans text-[10px] uppercase tracking-[0.2em]">
                    {chap.number}
                  </span>
                  <span className="font-display text-lg font-light">{chap.stage}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Clean Vertical Sequence (< lg) with Tap-to-Zoom Loupe */}
        <div className="mt-10 space-y-14 lg:hidden">
          {CRAFTSMANSHIP_CHAPTERS.map((chapter, idx) => (
            <article key={chapter.number} className="border-t border-champagne/30 pt-8">
              <div className="flex items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-4xl font-light text-champagne">
                    {chapter.number}
                  </span>
                  <span className="editorial-label small-caps text-[11px] text-aged-gold">
                    {chapter.stage}
                  </span>
                </div>
                <span className="editorial-label text-[10px] text-plum/60">
                  {idx === 0 || idx === 3 ? 'Tap for 2.2×' : 'Visual Stage'}
                </span>
              </div>

              <ClipRevealPlate className="mt-5 overflow-hidden">
                <JewellersLoupe
                  src={chapter.image}
                  alt={`Stage ${chapter.number}: ${chapter.stage} — ${chapter.atelierHeading}`}
                  width={chapter.width}
                  height={chapter.height}
                  detailText={chapter.loupeDetail}
                  enableMobileZoom={idx === 0 || idx === 3}
                  className="aspect-[4/3] w-full"
                >
                  {(idx === 1 || idx === 2) && (
                    <JourneyVisualOverlay stageIndex={idx} reduced={reduced} />
                  )}
                </JewellersLoupe>
              </ClipRevealPlate>

              <h3 className="mt-5 font-display text-2xl font-light text-plum sm:text-3xl">
                {chapter.atelierHeading}
              </h3>
              <p className="mt-3 font-sans text-[16px] font-light leading-relaxed text-plum/85">
                {chapter.description}
              </p>
              <p className="mt-4 editorial-label text-[10px] text-aged-gold">{chapter.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

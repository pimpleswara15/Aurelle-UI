import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

/* 9B.6 Thin Champagne Scroll-Progress Bar Under Nav */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotionSafe();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-16 z-50 h-[1.5px] bg-transparent sm:top-20"
    >
      <motion.div
        style={{ scaleX: reduced ? scrollYProgress : scaleX, transformOrigin: '0% 50%' }}
        className="h-full bg-gradient-to-r from-champagne/60 via-champagne to-aged-gold/80"
      />
    </div>
  );
}

/* 9B.1 Single Thin Champagne SVG Gold Thread Drawing With Scroll (Hidden < 768px) */
export function GoldThread() {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotionSafe();

  if (reduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-0 left-6 top-24 z-30 hidden w-4 md:block lg:left-8"
    >
      <svg
        viewBox="0 0 16 1000"
        preserveAspectRatio="none"
        className="h-full w-full overflow-visible"
        fill="none"
      >
        <path
          d="M8 0 C 12 180, 4 360, 8 520 C 12 680, 4 840, 8 1000"
          stroke="#C6A46C"
          strokeOpacity="0.16"
          strokeWidth="0.75"
        />
        <motion.path
          d="M8 0 C 12 180, 4 360, 8 520 C 12 680, 4 840, 8 1000"
          stroke="#C6A46C"
          strokeOpacity="0.55"
          strokeWidth="0.95"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>
    </div>
  );
}

/* 9C.11 Back-to-Top Ring (44px Touch Target, Fills With Champagne on Scroll) */
export function BackToTopRing() {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  const [pct, setPct] = useState(0);
  const reduced = useReducedMotionSafe();

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setPct(v);
      setVisible(v > 0.14);
    });
  }, [scrollYProgress]);

  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - pct);

  const handleTop = () => {
    if (window.__aurelleLenis && !reduced) {
      window.__aurelleLenis.scrollTo(0, { duration: 1.3 });
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={handleTop}
      aria-label="Return to top"
      className="fixed bottom-5 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-pearl/90 text-plum shadow-sm backdrop-blur-sm transition-transform duration-300 hover:-translate-y-0.5 sm:bottom-8 sm:right-8"
      style={{
        marginBottom: 'env(safe-area-inset-bottom)',
        marginRight: 'env(safe-area-inset-right)',
      }}
    >
      <svg viewBox="0 0 44 44" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#C6A46C"
          strokeOpacity="0.24"
          strokeWidth="1.2"
        />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#C6A46C"
          strokeWidth="1.4"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
      </svg>
      <ArrowUp className="relative h-4 w-4 text-plum" strokeWidth={1.4} />
    </button>
  );
}

/* 9C.5 Soft SVG Silk-Fold Wave Seam Between Adjacent Sections */
export function SilkFoldDivider({ fromColor = '#FAF8F6', toColor = '#F4EFE8', flip = false }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative -my-px w-full overflow-hidden leading-none"
      style={{ backgroundColor: fromColor }}
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className={`block h-8 w-full sm:h-12 ${flip ? '-scale-x-100' : ''}`}
      >
        <path
          d="M0,18 C320,52 640,2 960,28 C1180,46 1340,24 1440,12 L1440,56 L0,56 Z"
          fill={toColor}
        />
        <path
          d="M0,18 C320,52 640,2 960,28 C1180,46 1340,24 1440,12"
          fill="none"
          stroke="#C6A46C"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

/* Tier 1.4 Delicate 1px Champagne Hairline With Centered Diamond Ornament */
export function ChampagneDiamondDivider({ bgColor = '#FAF8F6' }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none flex w-full items-center justify-center px-6 py-2 sm:px-12"
      style={{ backgroundColor: bgColor }}
    >
      <div className="flex w-full max-w-[1440px] items-center gap-4">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-champagne/45 to-champagne/65" />
        <span className="h-2 w-2 rotate-45 border border-champagne/80 bg-pearl" />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-champagne/45 to-champagne/65" />
      </div>
    </div>
  );
}

/* 9B.7 Slow Italic Serif Maison Ticker */
export function MaisonTicker() {
  const reduced = useReducedMotionSafe();
  const phrase = 'Haute Joaillerie · Maison AURELLE · Est. 1987 · Crafted by Hand';

  return (
    <div className="maison-marquee-wrap overflow-x-clip border-y border-champagne/30 bg-ivory py-4 text-plum">
      {reduced ? (
        <p className="px-4 text-center font-display text-lg italic text-plum/85 sm:text-xl">
          {phrase}
        </p>
      ) : (
        <div className="maison-marquee-track items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="mx-8 whitespace-nowrap font-display text-lg italic tracking-[0.04em] text-plum/85 sm:mx-12 sm:text-2xl"
                >
                  {phrase}
                </span>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

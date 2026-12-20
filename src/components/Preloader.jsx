import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LUXURY_EASE } from './RevealText';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

/* 9C.1 Ring-Box Reveal (replaces curtain lift; single continuous <= 2.2s sequence) */
export function Preloader({ onComplete }) {
  const reduced = useReducedMotionSafe();
  const [shouldShow, setShouldShow] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('skipLoader') === '1') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    if (sessionStorage.getItem('aurelle_preloader_seen') === '1') return false;
    return true;
  });

  const [count, setCount] = useState(0);
  const [splitting, setSplitting] = useState(false);

  useEffect(() => {
    if (!shouldShow || reduced) {
      setShouldShow(false);
      onComplete?.();
      return;
    }

    sessionStorage.setItem('aurelle_preloader_seen', '1');
    const start = performance.now();
    const duration = 1150;
    let rafId;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setSplitting(true);
        setTimeout(() => {
          setShouldShow(false);
          onComplete?.();
        }, 850);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [shouldShow, reduced, onComplete]);

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          key="aurelle-ringbox-preloader"
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center"
          aria-hidden="true"
        >
          {/* Upper Lavender-Plum Velvet Ring-Box Lid */}
          <motion.div
            initial={{ y: '0%' }}
            animate={splitting ? { y: '-102%' } : { y: '0%' }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
            className="absolute inset-x-0 top-0 h-1/2 border-b border-champagne/40 bg-gradient-to-b from-plum via-[#341c3b] to-plum shadow-2xl"
          />

          {/* Lower Lavender-Plum Velvet Ring-Box Base */}
          <motion.div
            initial={{ y: '0%' }}
            animate={splitting ? { y: '102%' } : { y: '0%' }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
            className="absolute inset-x-0 bottom-0 h-1/2 border-t border-champagne/40 bg-gradient-to-t from-plum via-[#341c3b] to-plum shadow-2xl"
          />

          {/* Center Clasp Emblem + Counter (fades as lid splits) */}
          <motion.div
            animate={splitting ? { opacity: 0, scale: 0.96 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: LUXURY_EASE }}
            className="relative z-10 flex w-full max-w-xs flex-col items-center justify-center gap-5 px-6 text-pearl"
          >
            <svg
              viewBox="0 0 80 80"
              className="h-12 w-12 text-champagne"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                d="M40 12L58 64M40 12L22 64M27.5 48H52.5"
                stroke="currentColor"
                strokeWidth="1.15"
                strokeLinecap="square"
                initial={{ pathLength: 0, opacity: 0.2 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: LUXURY_EASE }}
              />
              <motion.path
                d="M40 4L42.5 7.5L40 11L37.5 7.5L40 4Z"
                stroke="currentColor"
                strokeWidth="1"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.3, ease: LUXURY_EASE }}
              />
            </svg>

            <motion.div
              initial={{ opacity: 0, letterSpacing: '0.45em' }}
              animate={{ opacity: 1, letterSpacing: '0.32em' }}
              transition={{ duration: 0.85, ease: LUXURY_EASE }}
              className="font-display text-3xl font-light uppercase text-pearl sm:text-4xl"
            >
              AURELLE
            </motion.div>

            <div className="mt-2 flex w-full items-center justify-between border-t border-champagne/30 pt-3 text-[11px] tracking-[0.22em] text-lavender/85">
              <span>PLACE VENDÔME</span>
              <span className="tabular-nums text-champagne">
                {String(count).padStart(2, '0')}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export const LUXURY_EASE = [0.22, 1, 0.36, 1];

function useReliableReveal(immediate) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.01 });
  const [revealed, setRevealed] = useState(Boolean(immediate));

  useEffect(() => {
    if (immediate || inView) {
      setRevealed(true);
      return;
    }
    const checkPosition = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      // Reveal if visible OR already scrolled past above the viewport
      if (rect.top <= window.innerHeight * 0.98) {
        setRevealed(true);
      }
    };
    checkPosition();
    window.addEventListener('scroll', checkPosition, { passive: true });
    return () => window.removeEventListener('scroll', checkPosition);
  }, [immediate, inView]);

  return { ref, revealed };
}

export function RevealLine({
  children,
  delay = 0,
  duration = 0.95,
  className = '',
  as = 'div',
  immediate = false,
}) {
  const reduced = useReducedMotionSafe();
  const { ref, revealed } = useReliableReveal(immediate);
  const Tag = motion[as] || motion.div;

  if (reduced) {
    return (
      <div ref={ref} className={className}>
        <Tag
          initial={{ opacity: 0 }}
          animate={revealed ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          {children}
        </Tag>
      </div>
    );
  }

  return (
    <div ref={ref} className="overflow-hidden pb-[0.12em] -mb-[0.12em]">
      <Tag
        className={className}
        initial={{ y: '105%', opacity: 0 }}
        animate={revealed ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
        transition={{
          duration,
          delay,
          ease: LUXURY_EASE,
        }}
      >
        {children}
      </Tag>
    </div>
  );
}

export function ClipRevealPlate({
  children,
  delay = 0,
  duration = 1.1,
  className = '',
}) {
  const reduced = useReducedMotionSafe();
  const { ref, revealed } = useReliableReveal(false);

  if (reduced) {
    return (
      <motion.div
        ref={ref}
        className={className}
        initial={{ opacity: 0 }}
        animate={revealed ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ clipPath: 'inset(8% 0% 8% 0%)', opacity: 0.3 }}
      animate={
        revealed
          ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
          : { clipPath: 'inset(8% 0% 8% 0%)', opacity: 0.3 }
      }
      transition={{
        duration,
        delay,
        ease: LUXURY_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

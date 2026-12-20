import { useEffect, useRef, useState } from 'react';
import { useFinePointer, useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export function CustomCursor() {
  const isFine = useFinePointer();
  const reduced = useReducedMotionSafe();
  const cursorRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const target = useRef({ x: -100, y: -100 });
  const [cursorLabel, setCursorLabel] = useState('');
  const [visible, setVisible] = useState(false);

  const enabled = isFine && !reduced;

  useEffect(() => {
    if (!enabled) return;

    let rafId;
    const onMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);

      const el = e.target?.closest?.('[data-cursor]');
      const label = el ? el.getAttribute('data-cursor') || '' : '';
      setCursorLabel((prev) => (prev === label ? prev : label));
    };

    const onLeave = () => setVisible(false);

    const render = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.16;
      pos.current.y += (target.current.y - pos.current.y) * 0.16;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled, visible]);

  if (!enabled || !visible) return null;

  const isExpanded = Boolean(cursorLabel);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full transition-[width,height,background-color,border-color] duration-300 ease-luxury ${
        isExpanded
          ? 'h-16 w-16 border border-champagne/80 bg-plum/85 text-pearl backdrop-blur-sm'
          : 'h-4 w-4 border border-champagne/75 bg-transparent'
      }`}
    >
      {isExpanded && (
        <span className="font-sans text-[9px] font-normal tracking-[0.22em] text-pearl">
          {cursorLabel}
        </span>
      )}
    </div>
  );
}

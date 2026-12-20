import { useRef, useState } from 'react';
import { useFinePointer, useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export function MagneticButton({
  children,
  className = '',
  strength = 0.22,
  onClick,
  type = 'button',
  as = 'button',
  href,
  ariaLabel,
  ...rest
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const isFine = useFinePointer();
  const reduced = useReducedMotionSafe();
  const active = isFine && !reduced;

  const handleMove = (e) => {
    if (!active || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({
      x: (e.clientX - cx) * strength,
      y: (e.clientY - cy) * strength,
    });
  };

  const handleLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  const style = active
    ? {
        transform: `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0)`,
        transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
      }
    : undefined;

  if (as === 'a') {
    return (
      <a
        ref={ref}
        href={href}
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        aria-label={ariaLabel}
        style={style}
        className={className}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      aria-label={ariaLabel}
      style={style}
      className={className}
      {...rest}
    >
      {children}
    </button>
  );
}

import { useRef, useState } from 'react';
import { ZoomIn, ZoomOut } from 'lucide-react';
import { useFinePointer, useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

/* Tier 2.8 — Jeweller's Loupe 2.0 (2.2x optical + prismatic pointer fire + mobile tap-to-zoom) */
export function JewellersLoupe({
  src,
  alt,
  width,
  height,
  detailText = '2.2x Optical Atelier Inspection',
  objectPosition = 'center center',
  className = '',
  imgClassName = '',
  enableMobileZoom = false,
  children,
}) {
  const containerRef = useRef(null);
  const isFine = useFinePointer();
  const reduced = useReducedMotionSafe();
  const active = isFine && !reduced;

  const [mobileZoomed, setMobileZoomed] = useState(false);
  const [tapOrigin, setTapOrigin] = useState('50% 50%');

  const [loupe, setLoupe] = useState({
    visible: false,
    x: 0,
    y: 0,
    bgX: 50,
    bgY: 50,
    containerWidth: 400,
    containerHeight: 400,
  });

  const handleMove = (e) => {
    if (!active || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const bgX = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const bgY = Math.max(0, Math.min(100, (y / rect.height) * 100));

    setLoupe({
      visible: true,
      x,
      y,
      bgX,
      bgY,
      containerWidth: rect.width,
      containerHeight: rect.height,
    });
  };

  const handleLeave = () => {
    setLoupe((prev) => (prev.visible ? { ...prev, visible: false } : prev));
  };

  const handleTouchTap = (e) => {
    if (active || !enableMobileZoom || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const xPct = Math.max(15, Math.min(85, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(15, Math.min(85, ((e.clientY - rect.top) / rect.height) * 100));
    setTapOrigin(`${xPct.toFixed(0)}% ${yPct.toFixed(0)}%`);
    setMobileZoomed((prev) => !prev);
  };

  const zoom = 2.2;
  const loupeSize = 156;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={handleTouchTap}
      data-cursor={active ? 'LOUPE' : undefined}
      className={`relative overflow-hidden ${className}`}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        style={{
          objectPosition,
          transformOrigin: tapOrigin,
          transform: !active && mobileZoomed ? 'scale(1.95)' : undefined,
        }}
        className={`h-full w-full object-cover transition-transform duration-500 ease-luxury ${imgClassName}`}
      />

      {children}

      {/* Mobile Tap-to-Zoom Accessible Control */}
      {!active && enableMobileZoom && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setTapOrigin('50% 50%');
            setMobileZoomed((prev) => !prev);
          }}
          aria-pressed={mobileZoomed}
          aria-label={mobileZoomed ? 'Reset 2.2x zoom' : 'Tap to inspect 2.2x detail'}
          className="absolute bottom-3 right-3 z-20 inline-flex min-h-[44px] items-center gap-1.5 border border-champagne/70 bg-plum/85 px-3 text-[10px] uppercase tracking-[0.18em] text-pearl backdrop-blur-sm"
        >
          {mobileZoomed ? (
            <>
              <ZoomOut className="h-3.5 w-3.5 text-champagne" />
              <span>Reset</span>
            </>
          ) : (
            <>
              <ZoomIn className="h-3.5 w-3.5 text-champagne" />
              <span>2.2× Zoom</span>
            </>
          )}
        </button>
      )}

      {/* Desktop Optical 2.2x Loupe + Prismatic Fire Highlight */}
      {active && loupe.visible && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-30 rounded-full border border-champagne/90 shadow-[0_14px_40px_rgba(41,21,47,0.3)]"
          style={{
            width: `${loupeSize}px`,
            height: `${loupeSize}px`,
            left: `${loupe.x}px`,
            top: `${loupe.y}px`,
            transform: 'translate(-50%, -50%)',
            backgroundImage: `url(${src})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: `${loupe.containerWidth * zoom}px ${loupe.containerHeight * zoom}px`,
            backgroundPosition: `${
              loupeSize / 2 - (loupe.x / loupe.containerWidth) * loupe.containerWidth * zoom
            }px ${
              loupeSize / 2 - (loupe.y / loupe.containerHeight) * loupe.containerHeight * zoom
            }px`,
          }}
        >
          {/* Prismatic Gem-Fire Pointer Highlight inside Lens */}
          <div
            className="absolute inset-0 rounded-full opacity-55 mix-blend-screen"
            style={{
              background: `radial-gradient(circle at ${loupe.bgX}% ${loupe.bgY}%, rgba(250,248,246,0.48), rgba(233,224,242,0.22) 32%, rgba(198,164,108,0.14) 55%, transparent 74%)`,
            }}
          />

          {/* Sparkle Response Over Bright Lens Edge */}
          <svg
            viewBox="0 0 16 16"
            className="absolute right-4 top-4 h-3 w-3 text-pearl opacity-85"
            style={{
              transform: `rotate(${(loupe.bgX * 1.4).toFixed(0)}deg)`,
            }}
          >
            <path d="M8 0L9.2 6.8L16 8L9.2 9.2L8 16L6.8 9.2L0 8L6.8 6.8L8 0Z" fill="currentColor" />
          </svg>

          {/* Optical Bezel Inner Ring & Crosshair */}
          <div className="absolute inset-1 rounded-full border border-champagne/45" />
          <div className="absolute left-1/2 top-3 h-2 w-px -translate-x-1/2 bg-champagne/80" />
          <div className="absolute bottom-3 left-1/2 h-2 w-px -translate-x-1/2 bg-champagne/80" />
          <div className="absolute left-3 top-1/2 h-px w-2 -translate-y-1/2 bg-champagne/80" />
          <div className="absolute right-3 top-1/2 h-px w-2 -translate-y-1/2 bg-champagne/80" />

          {/* Magnification & Gemological Readout */}
          <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-plum/92 px-2.5 py-0.5 font-sans text-[9px] uppercase tracking-[0.18em] text-pearl backdrop-blur-sm">
            2.2× · {detailText}
          </div>
        </div>
      )}
    </div>
  );
}

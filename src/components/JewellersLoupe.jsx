import { useEffect, useId, useRef, useState } from 'react';
import { ZoomIn, ZoomOut } from 'lucide-react';
import { useFinePointer, useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

/* Tier 2.8 — Jeweller's Loupe 2.0 (2.2x optical + prismatic pointer fire + touch drag/tap loupe) */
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
  onInspect,
  inspectLabel,
  children,
}) {
  const instanceId = useId();
  const containerRef = useRef(null);
  const isFine = useFinePointer();
  const reduced = useReducedMotionSafe();
  const hoverActive = isFine && !reduced;

  const [touchMode, setTouchMode] = useState(false);

  const [loupe, setLoupe] = useState({
    visible: false,
    x: 150,
    y: 120,
    bgX: 50,
    bgY: 50,
    containerWidth: 320,
    containerHeight: 240,
  });

  const loupeSize = hoverActive ? 156 : 128;
  const zoom = 2.2;

  // Ensure only one touch loupe is active at a time & outside tap dismisses it cleanly
  useEffect(() => {
    if (hoverActive || !touchMode) return;

    const onOtherLoupe = (e) => {
      if (e.detail !== instanceId) {
        setTouchMode(false);
        setLoupe((prev) => ({ ...prev, visible: false }));
      }
    };

    const onOutsidePointerDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setTouchMode(false);
        setLoupe((prev) => ({ ...prev, visible: false }));
      }
    };

    window.addEventListener('aurelle:loupe-open', onOtherLoupe);
    document.addEventListener('pointerdown', onOutsidePointerDown);
    return () => {
      window.removeEventListener('aurelle:loupe-open', onOtherLoupe);
      document.removeEventListener('pointerdown', onOutsidePointerDown);
    };
  }, [hoverActive, touchMode, instanceId]);

  const updateLoupeAtPoint = (clientX, clientY) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const rawX = clientX - rect.left;
    const rawY = clientY - rect.top;
    const pad = hoverActive ? 0 : loupeSize / 2 + 4;
    const x = Math.max(pad, Math.min(rect.width - pad, rawX));
    const y = Math.max(pad, Math.min(rect.height - pad, rawY));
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

  const handleMouseMove = (e) => {
    if (!hoverActive) return;
    updateLoupeAtPoint(e.clientX, e.clientY);
  };

  const handleMouseLeave = () => {
    if (!hoverActive) return;
    setLoupe((prev) => (prev.visible ? { ...prev, visible: false } : prev));
  };

  const toggleTouchLoupe = (e) => {
    e.stopPropagation();
    if (!containerRef.current) return;
    if (touchMode) {
      setTouchMode(false);
      setLoupe((prev) => ({ ...prev, visible: false }));
    } else {
      window.dispatchEvent(new CustomEvent('aurelle:loupe-open', { detail: instanceId }));
      const rect = containerRef.current.getBoundingClientRect();
      setTouchMode(true);
      setLoupe({
        visible: true,
        x: rect.width / 2,
        y: rect.height / 2,
        bgX: 50,
        bgY: 50,
        containerWidth: rect.width,
        containerHeight: rect.height,
      });
    }
  };

  const handleTouchStart = (e) => {
    if (hoverActive || !touchMode || !e.touches?.[0]) return;
    updateLoupeAtPoint(e.touches[0].clientX, e.touches[0].clientY);
  };

  const handleTouchMove = (e) => {
    if (hoverActive || !touchMode || !e.touches?.[0]) return;
    updateLoupeAtPoint(e.touches[0].clientX, e.touches[0].clientY);
  };

  const handleImageAreaClick = (e) => {
    if (!hoverActive && touchMode) {
      updateLoupeAtPoint(e.clientX, e.clientY);
      return;
    }
    onInspect?.();
  };

  const showLens = (hoverActive && loupe.visible) || (!hoverActive && touchMode && loupe.visible);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      data-cursor={hoverActive ? 'LOUPE' : undefined}
      style={{ touchAction: !hoverActive && touchMode ? 'none' : 'pan-y' }}
      className={`relative overflow-hidden ${className}`}
    >
      {onInspect ? (
        <button
          type="button"
          onClick={handleImageAreaClick}
          aria-label={inspectLabel || `Inspect ${alt}`}
          className="block h-full w-full cursor-pointer text-left active:opacity-95 focus-visible:outline-offset-4"
        >
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            style={{ objectPosition }}
            className={`h-full w-full object-cover ${imgClassName}`}
          />
        </button>
      ) : (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          onClick={!hoverActive && touchMode ? handleImageAreaClick : undefined}
          style={{ objectPosition }}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}

      {children}

      {/* Mobile Touch Loupe Toggle Button (keeps page scroll normal until toggled ON) */}
      {!hoverActive && enableMobileZoom && (
        <button
          type="button"
          onClick={toggleTouchLoupe}
          aria-pressed={touchMode}
          aria-label={touchMode ? 'Exit 2.2x loupe inspection' : 'Activate 2.2x touch loupe'}
          className={`absolute bottom-3 left-3 z-20 inline-flex min-h-[44px] items-center gap-1.5 border px-3 text-[10px] uppercase tracking-[0.16em] backdrop-blur-sm transition-colors ${
            touchMode
              ? 'border-champagne bg-champagne text-plum'
              : 'border-champagne/75 bg-plum/88 text-pearl active:bg-plum'
          }`}
        >
          {touchMode ? (
            <>
              <ZoomOut className="h-3.5 w-3.5" />
              <span>Done · Drag Lens</span>
            </>
          ) : (
            <>
              <ZoomIn className="h-3.5 w-3.5 text-champagne" />
              <span>2.2× Loupe</span>
            </>
          )}
        </button>
      )}

      {/* Optical 2.2x Loupe + Prismatic Fire Highlight */}
      {showLens && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-20 rounded-full border border-champagne/90 shadow-[0_14px_40px_rgba(41,21,47,0.32)]"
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
          <div
            className="absolute inset-0 rounded-full opacity-55 mix-blend-screen"
            style={{
              background: `radial-gradient(circle at ${loupe.bgX}% ${loupe.bgY}%, rgba(250,248,246,0.48), rgba(233,224,242,0.22) 32%, rgba(198,164,108,0.14) 55%, transparent 74%)`,
            }}
          />

          <svg
            viewBox="0 0 16 16"
            className="absolute right-3.5 top-3.5 h-3 w-3 text-pearl opacity-85"
            style={{ transform: `rotate(${(loupe.bgX * 1.4).toFixed(0)}deg)` }}
          >
            <path d="M8 0L9.2 6.8L16 8L9.2 9.2L8 16L6.8 9.2L0 8L6.8 6.8L8 0Z" fill="currentColor" />
          </svg>

          <div className="absolute inset-1 rounded-full border border-champagne/45" />
          <div className="absolute left-1/2 top-2.5 h-2 w-px -translate-x-1/2 bg-champagne/80" />
          <div className="absolute bottom-2.5 left-1/2 h-2 w-px -translate-x-1/2 bg-champagne/80" />
          <div className="absolute left-2.5 top-1/2 h-px w-2 -translate-y-1/2 bg-champagne/80" />
          <div className="absolute right-2.5 top-1/2 h-px w-2 -translate-y-1/2 bg-champagne/80" />

          <div
            className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap bg-plum/92 px-2.5 py-0.5 font-sans text-[9px] uppercase tracking-[0.16em] text-pearl backdrop-blur-sm ${
              hoverActive ? '-bottom-7' : '-top-7'
            }`}
          >
            2.2× · {detailText}
          </div>
        </div>
      )}
    </div>
  );
}

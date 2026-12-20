import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Calendar, Check, Heart, ShoppingBag, Sparkles, X } from 'lucide-react';
import { formatPrice } from '../utils/currency';
import { JewellersLoupe } from './JewellersLoupe';
import { LUXURY_EASE } from './RevealText';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const METAL_FINISHES = [
  {
    id: 'champagne',
    label: '18k Champagne Gold',
    swatch: '#C6A46C',
    filter: 'none',
    tint: 'transparent',
  },
  {
    id: 'rose',
    label: '18k Rose Gold',
    swatch: '#D4A59A',
    filter: 'sepia(0.14) saturate(1.12) hue-rotate(-14deg)',
    tint: 'rgba(217, 191, 199, 0.14)',
  },
  {
    id: 'white',
    label: '18k White Gold',
    swatch: '#E5E2DC',
    filter: 'saturate(0.35) brightness(1.03) contrast(1.04)',
    tint: 'rgba(233, 224, 242, 0.12)',
  },
];

const NECKLACE_LENGTHS = [
  { id: '16"', dropY: 42, curveY: 36, label: '16" Collar' },
  { id: '18"', dropY: 56, curveY: 48, label: '18" Princess' },
  { id: '20"', dropY: 70, curveY: 60, label: '20" Matinée' },
];

export function QuickViewModal({
  product,
  currency = 'USD',
  isOpen,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToBag,
}) {
  const [selectedSize, setSelectedSize] = useState('');
  const [metal, setMetal] = useState(METAL_FINISHES[0]);
  const [necklaceLength, setNecklaceLength] = useState('18"');
  const [engraving, setEngraving] = useState('');
  const [justAdded, setJustAdded] = useState(false);
  const [viewingBooked, setViewingBooked] = useState(false);
  const [privateMode, setPrivateMode] = useState(false);
  const [privateTab, setPrivateTab] = useState('details');
  const closeRef = useRef(null);
  const panelRef = useRef(null);
  const triggerRef = useRef(null);
  const reduced = useReducedMotionSafe();

  const supportedMetals = product
    ? METAL_FINISHES.filter((m) => product.supportedMetals?.includes(m.id))
    : [METAL_FINISHES[0]];

  const isNecklace = product?.category === 'Necklaces';

  useEffect(() => {
    if (product) {
      const firstMetal =
        METAL_FINISHES.find((m) => product.supportedMetals?.includes(m.id)) || METAL_FINISHES[0];
      setSelectedSize(product.sizes[0] || 'Standard');
      setMetal(firstMetal);
      setNecklaceLength('18"');
      setEngraving('');
      setJustAdded(false);
      setViewingBooked(false);
      setPrivateMode(false);
      setPrivateTab('details');
    }
  }, [product]);

  useEffect(() => {
    if (!isOpen) return;
    triggerRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__aurelleLenis?.stop();

    const timer = setTimeout(() => closeRef.current?.focus(), 80);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.__aurelleLenis?.start();
      window.removeEventListener('keydown', onKeyDown);
      if (triggerRef.current instanceof HTMLElement) {
        triggerRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  const handleAdd = () => {
    if (!product) return;
    const parts = [selectedSize];
    if (isNecklace) parts.push(necklaceLength);
    if (engraving.trim()) parts.push(`"${engraving.trim().toUpperCase()}"`);
    onAddToBag(product, parts.join(' · '));
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const activeLen =
    NECKLACE_LENGTHS.find((l) => l.id === necklaceLength) || NECKLACE_LENGTHS[1];

  return (
    <AnimatePresence>
      {isOpen && product && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-3 sm:p-6"
          role="presentation"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.15 : 0.4, ease: LUXURY_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-plum/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Dialog */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={
              privateMode
                ? `${product.name} Private Viewing`
                : `${product.name} Quick View`
            }
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: reduced ? 0.2 : 0.55, ease: LUXURY_EASE }}
            className={`relative z-10 w-full border transition-colors duration-500 ${
              privateMode
                ? 'max-w-5xl border-champagne/50 bg-plum text-pearl'
                : 'max-w-4xl border-champagne/40 bg-pearl text-plum'
            } shadow-2xl`}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close Quick View"
              className={`absolute right-3 top-3 z-40 flex h-11 w-11 items-center justify-center shadow-sm transition-colors ${
                privateMode
                  ? 'bg-plum/90 text-pearl hover:text-champagne'
                  : 'bg-pearl/95 text-plum hover:text-aged-gold'
              }`}
            >
              <X className="h-5 w-5" strokeWidth={1.35} />
            </button>

            {/* Tier 2.11 — Private Viewing Cinematic Presentation Mode */}
            {privateMode ? (
              <div className="grid max-h-[92dvh] grid-cols-1 overflow-y-auto overscroll-contain lg:grid-cols-12">
                <div className="relative bg-plum lg:col-span-7">
                  <JewellersLoupe
                    src={product.image}
                    alt={`${product.name} private viewing`}
                    width={product.width}
                    height={product.height}
                    detailText={product.loupeDetail}
                    objectPosition={product.objectPosition}
                    enableMobileZoom
                    className="aspect-[4/3] h-full w-full lg:aspect-auto"
                  />
                  <span className="editorial-label pointer-events-none absolute left-4 top-4 z-20 bg-plum/85 px-3 py-1 text-[10px] text-champagne backdrop-blur-sm">
                    Private Viewing Salon · Place Vendôme
                  </span>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                  <div>
                    <button
                      type="button"
                      onClick={() => setPrivateMode(false)}
                      className="inline-flex min-h-[44px] items-center gap-2 font-sans text-[11px] uppercase tracking-[0.18em] text-champagne hover:text-pearl"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Back to Summary</span>
                    </button>

                    <p className="mt-4 editorial-label text-[10px] text-champagne/85">
                      {product.collection} · Private Presentation
                    </p>
                    <h2 className="mt-1.5 font-display text-3xl font-light text-pearl sm:text-4xl">
                      {product.name}
                    </h2>
                    <p className="mt-2 font-display text-2xl font-light text-lavender">
                      {formatPrice(product.price, currency)}
                    </p>

                    <p className="mt-5 font-sans text-[15px] font-light leading-relaxed text-pearl/85">
                      {product.poeticNote}
                    </p>

                    {/* Optional Details / Care / Certificate Tabs (Marked Sample content) */}
                    <div className="mt-6 border-t border-champagne/25 pt-4">
                      <div className="flex gap-5 border-b border-champagne/20 pb-2">
                        {[
                          { id: 'details', label: 'Details' },
                          { id: 'care', label: 'Care' },
                          { id: 'certificate', label: 'Certificate' },
                        ].map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setPrivateTab(tab.id)}
                            className={`min-h-[44px] border-b pb-1 font-sans text-[11px] uppercase tracking-[0.18em] transition-colors ${
                              privateTab === tab.id
                                ? 'border-champagne text-champagne'
                                : 'border-transparent text-pearl/60 hover:text-pearl'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      <div className="mt-4 text-[14px] font-light leading-relaxed text-pearl/80">
                        {privateTab === 'details' && (
                          <p>
                            <span className="text-champagne">Materials:</span> {product.materials}
                          </p>
                        )}
                        {privateTab === 'care' && (
                          <p>
                            <span className="text-champagne">Sample content:</span> Store wrapped
                            in soft silk inside your lavender-velvet case away from direct perfume or
                            ultrasonic heat; bring annually to the atelier for complimentary
                            polishing.
                          </p>
                        )}
                        {privateTab === 'certificate' && (
                          <p>
                            <span className="text-champagne">Sample content:</span> Accompanied by
                            an AURELLE Place Vendôme house dossier noting piece title ({product.name}
                            ) and signature finish ({product.subtitle}).
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 border-t border-champagne/25 pt-5">
                    <p className="font-display text-lg italic text-lavender">
                      Private Salon Invitation — Request an intimate one-on-one viewing with our
                      senior gemologist (Sample content).
                    </p>
                    <button
                      type="button"
                      onClick={handleAdd}
                      className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-champagne px-6 font-sans text-[11px] uppercase tracking-[0.2em] text-plum transition-colors hover:bg-pearl"
                    >
                      <ShoppingBag className="h-4 w-4" strokeWidth={1.4} />
                      <span>{justAdded ? 'Added to Bag' : 'Add to Bag'}</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Standard Quick View + Signature Creation Visual Preview */
              <div className="grid max-h-[92dvh] grid-cols-1 overflow-y-auto overscroll-contain md:grid-cols-12">
                {/* Left Visual Plate with Metal Tint & Engraving Script Overlay */}
                <div className="relative overflow-hidden bg-ivory md:col-span-6">
                  <img
                    src={product.image}
                    alt={`${product.name} in ${metal.label}`}
                    width={product.width}
                    height={product.height}
                    className="aspect-[16/10] h-full w-full object-cover transition-[filter] duration-500 ease-luxury md:aspect-auto"
                    style={{
                      objectPosition: product.objectPosition,
                      filter: metal.filter,
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-colors duration-500"
                    style={{ backgroundColor: metal.tint }}
                  />

                  {/* Visual Preview Tag */}
                  <span className="editorial-label absolute left-3 top-3 bg-pearl/90 px-2.5 py-1 text-[9px] text-aged-gold backdrop-blur-sm">
                    Visual preview
                  </span>

                  {/* Live Engraving Script Preview Overlay */}
                  {engraving.trim() && (
                    <div className="pointer-events-none absolute bottom-4 left-4 border border-champagne/60 bg-pearl/90 px-4 py-2 backdrop-blur-sm">
                      <span className="block font-sans text-[9px] uppercase tracking-[0.2em] text-aged-gold">
                        Visual preview · Engraving
                      </span>
                      <span className="font-display text-2xl italic tracking-[0.14em] text-plum">
                        {engraving.trim().toUpperCase()}
                      </span>
                    </div>
                  )}
                </div>

                {/* Right Editorial Details */}
                <div className="flex flex-col justify-between p-5 sm:p-8 md:col-span-6 lg:p-9">
                  <div>
                    <p className="editorial-label text-[10px] text-aged-gold">
                      {product.collection} · {product.category}
                    </p>
                    <h2 className="mt-1.5 font-display text-3xl font-light text-plum sm:text-4xl">
                      {product.name}
                    </h2>
                    <p className="mt-0.5 font-sans text-sm font-light text-plum/75">
                      {product.subtitle}
                    </p>
                    <p className="mt-3 font-display text-2xl font-normal text-plum">
                      {formatPrice(product.price, currency)}
                    </p>

                    <div className="my-4 h-px bg-champagne/35" />

                    <p className="font-sans text-[15px] font-light leading-relaxed text-plum/85">
                      {product.poeticNote}
                    </p>

                    {/* Supported Metal Switcher (Visual preview) */}
                    {supportedMetals.length > 1 && (
                      <div className="mt-5">
                        <span className="editorial-label text-[10px] text-aged-gold">
                          Visual preview · <span className="text-plum">{metal.label}</span>
                        </span>
                        <div className="mt-2 flex items-center gap-3">
                          {supportedMetals.map((m) => {
                            const active = metal.id === m.id;
                            return (
                              <button
                                key={m.id}
                                type="button"
                                onClick={() => setMetal(m)}
                                aria-label={m.label}
                                aria-pressed={active}
                                className={`flex h-11 w-11 items-center justify-center border transition-colors ${
                                  active ? 'border-plum' : 'border-champagne/35 hover:border-plum/60'
                                }`}
                              >
                                <span
                                  className="h-6 w-6 rounded-full border border-plum/20"
                                  style={{ backgroundColor: m.swatch }}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Tier 2.10 Necklace Length Selector (Only for Necklaces & Pendants) */}
                    {isNecklace && (
                      <div className="mt-5 border-t border-champagne/25 pt-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="editorial-label text-[10px] text-aged-gold">
                            Visual preview · Length ({activeLen.label})
                          </span>
                        </div>
                        <div className="mt-2.5 flex items-center gap-4">
                          <div className="flex gap-2">
                            {NECKLACE_LENGTHS.map((len) => {
                              const active = necklaceLength === len.id;
                              return (
                                <button
                                  key={len.id}
                                  type="button"
                                  onClick={() => setNecklaceLength(len.id)}
                                  className={`min-h-[44px] min-w-[44px] border px-3 font-sans text-xs transition-colors ${
                                    active
                                      ? 'border-plum bg-plum text-pearl'
                                      : 'border-champagne/45 text-plum hover:border-plum'
                                  }`}
                                >
                                  {len.id}
                                </button>
                              );
                            })}
                          </div>

                          {/* SVG Neckline Silhouette */}
                          <svg
                            viewBox="0 0 88 78"
                            className="h-14 w-16 shrink-0 text-plum/45"
                            fill="none"
                            aria-hidden="true"
                          >
                            {/* Collarbone & Shoulders */}
                            <path
                              d="M30 8 L30 22 Q28 30 6 38 M58 8 L58 22 Q60 30 82 38"
                              stroke="currentColor"
                              strokeWidth="1"
                            />
                            {/* Animated Chain & Pendant Position */}
                            <path
                              d={`M30 22 Q44 ${activeLen.curveY} 58 22`}
                              stroke="#C6A46C"
                              strokeWidth="1.15"
                            />
                            <circle cx="44" cy={activeLen.dropY - 8} r="2.6" fill="#C6A46C" />
                          </svg>
                        </div>
                      </div>
                    )}

                    {/* Size / Length Selector */}
                    <div className="mt-5">
                      <span className="editorial-label text-[10px] text-aged-gold">
                        Atelier Sizing
                      </span>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {product.sizes.map((size) => {
                          const active = selectedSize === size;
                          return (
                            <button
                              key={size}
                              type="button"
                              onClick={() => setSelectedSize(size)}
                              className={`min-h-[44px] min-w-[44px] border px-3.5 font-sans text-xs tracking-wider transition-colors ${
                                active
                                  ? 'border-plum bg-plum text-pearl'
                                  : 'border-champagne/45 text-plum hover:border-plum'
                              }`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Engraving Preview Input (16px+ on mobile, Visual preview) */}
                    <div className="mt-5">
                      <label
                        htmlFor="engraving-initials"
                        className="editorial-label block text-[10px] text-aged-gold"
                      >
                        Visual preview · Engraving Initials (Up to 3)
                      </label>
                      <input
                        id="engraving-initials"
                        type="text"
                        maxLength={3}
                        value={engraving}
                        onChange={(e) => setEngraving(e.target.value)}
                        placeholder="e.g. A.M"
                        className="mt-1.5 min-h-[44px] w-36 border-b border-champagne/55 bg-transparent font-display text-[18px] italic uppercase tracking-[0.2em] text-plum placeholder:text-plum/40 focus:border-plum focus:outline-none"
                        style={{ fontSize: 'max(16px, 1.125rem)' }}
                      />
                    </div>
                  </div>

                  {/* Actions + Private Viewing Mode Trigger */}
                  <div className="mt-7 space-y-3">
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={handleAdd}
                        className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2.5 bg-plum px-6 py-3 font-sans text-[11px] uppercase tracking-[0.2em] text-pearl transition-colors hover:bg-aged-gold"
                      >
                        {justAdded ? (
                          <>
                            <Check className="h-4 w-4 text-champagne" strokeWidth={1.5} />
                            <span>Added to Bag</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-4 w-4 text-champagne" strokeWidth={1.4} />
                            <span>Add to Bag</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleWishlist(product.id)}
                        aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-champagne/60 px-5 font-sans text-[11px] uppercase tracking-[0.2em] text-plum transition-colors hover:border-plum"
                      >
                        <Heart
                          className={`h-4 w-4 ${
                            isWishlisted ? 'fill-champagne text-champagne' : 'text-plum'
                          }`}
                          strokeWidth={1.4}
                        />
                        <span>{isWishlisted ? 'Saved' : 'Save'}</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-champagne/25 pt-3 text-[12px] text-plum/75">
                      <button
                        type="button"
                        onClick={() => setPrivateMode(true)}
                        className="editorial-underline inline-flex min-h-[44px] items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.16em] text-plum hover:text-aged-gold"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-champagne" strokeWidth={1.4} />
                        <span>Experience this piece</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setViewingBooked(true)}
                        className="editorial-underline inline-flex min-h-[44px] items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.16em] text-aged-gold hover:text-plum"
                      >
                        <Calendar className="h-3.5 w-3.5" strokeWidth={1.35} />
                        <span>
                          {viewingBooked ? 'Salon Viewing Noted' : 'Book a private viewing'}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

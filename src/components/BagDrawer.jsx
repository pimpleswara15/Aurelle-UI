import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Gift, Minus, Plus, Trash2, X } from 'lucide-react';
import { formatPrice } from '../utils/currency';
import { LUXURY_EASE } from './RevealText';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const RIBBON_OPTIONS = [
  { id: 'champagne', label: 'Champagne', hex: '#C6A46C' },
  { id: 'plum', label: 'Deep Plum', hex: '#29152F' },
  { id: 'rose', label: 'Dusty Rose', hex: '#D9BFC7' },
];

export function BagDrawer({
  isOpen,
  items,
  currency = 'USD',
  onClose,
  onUpdateQty,
  onRemoveItem,
}) {
  const closeRef = useRef(null);
  const drawerRef = useRef(null);
  const triggerRef = useRef(null);
  const [inquirySent, setInquirySent] = useState(false);

  // Tier 3.14 Art of Gifting (Demonstration)
  const [giftingOpen, setGiftingOpen] = useState(false);
  const [packagingStyle, setPackagingStyle] = useState('Lavender Velvet Box');
  const [ribbon, setRibbon] = useState(RIBBON_OPTIONS[0]);
  const [recipient, setRecipient] = useState('');
  const [giftNote, setGiftNote] = useState('');

  const reduced = useReducedMotionSafe();

  useEffect(() => {
    if (!isOpen) return;
    setInquirySent(false);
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
      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll(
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

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[85] flex justify-end" role="presentation">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.15 : 0.4, ease: LUXURY_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-plum/50 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.aside
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            initial={reduced ? { opacity: 0 } : { x: '100%' }}
            animate={reduced ? { opacity: 1 } : { x: '0%' }}
            exit={reduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: reduced ? 0.2 : 0.55, ease: LUXURY_EASE }}
            className="relative z-10 flex h-full max-h-[100dvh] w-full max-w-md flex-col border-l border-champagne/35 bg-pearl text-plum shadow-2xl"
            style={{
              paddingTop: 'env(safe-area-inset-top)',
              paddingBottom: 'env(safe-area-inset-bottom)',
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-champagne/35 px-6 py-5">
              <div>
                <p className="editorial-label text-[10px] text-aged-gold">Private Salon Selection</p>
                <h2 className="mt-1 font-display text-2xl font-light text-plum">Your Bag</h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="flex h-11 w-11 items-center justify-center text-plum transition-colors hover:text-aged-gold"
              >
                <X className="h-5 w-5" strokeWidth={1.35} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <p className="font-display text-2xl italic text-plum/80">
                    Your bag awaits its first piece.
                  </p>
                  <p className="mt-2 max-w-xs font-sans text-[14px] font-light text-plum/70">
                    Select any signature creation from the Featured Masterpieces to preview it in
                    your private selection.
                  </p>
                </div>
              ) : (
                <>
                  <ul className="divide-y divide-champagne/25">
                    {items.map((item) => (
                      <li
                        key={`${item.product.id}-${item.size}`}
                        className="flex gap-4 py-5 first:pt-0"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          width={item.product.width}
                          height={item.product.height}
                          className="h-24 w-20 shrink-0 object-cover"
                          style={{ objectPosition: item.product.objectPosition }}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-xl font-normal text-plum">
                              {item.product.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.product.id, item.size)}
                              aria-label={`Remove ${item.product.name}`}
                              className="flex h-11 w-11 shrink-0 items-center justify-center text-plum/55 transition-colors active:text-plum [@media(hover:hover)]:hover:text-plum"
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={1.3} />
                            </button>
                          </div>
                          <p className="font-sans text-[13px] font-light text-plum/75">
                            {item.product.subtitle} · {item.size}
                          </p>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-champagne/45">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                                aria-label="Decrease quantity"
                                className="flex h-11 w-11 items-center justify-center text-plum active:bg-ivory [@media(hover:hover)]:hover:bg-ivory"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="min-w-[28px] text-center font-sans text-xs tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                                aria-label="Increase quantity"
                                className="flex h-11 w-11 items-center justify-center text-plum active:bg-ivory [@media(hover:hover)]:hover:bg-ivory"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <span className="font-sans text-[15px] font-normal tabular-nums text-plum">
                              {formatPrice(item.product.price * item.quantity, currency)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Tier 3.14 Art of Gifting Optional Step (Demonstration) */}
                  <div className="mt-4 border-t border-champagne/30 pt-4">
                    <button
                      type="button"
                      onClick={() => setGiftingOpen((prev) => !prev)}
                      aria-expanded={giftingOpen}
                      className="flex min-h-[44px] w-full items-center justify-between text-left"
                    >
                      <span className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.18em] text-aged-gold">
                        <Gift className="h-4 w-4 text-champagne" strokeWidth={1.35} />
                        <span>Art of Gifting · Demonstration</span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-plum transition-transform ${
                          giftingOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {giftingOpen && (
                      <div className="mt-4 space-y-4 border-t border-champagne/20 pt-4">
                        {/* Live SVG Gift Box Preview */}
                        <div className="flex items-center gap-4 bg-ivory p-3.5">
                          <svg viewBox="0 0 64 56" className="h-14 w-16 shrink-0" aria-hidden="true">
                            <rect
                              x="8"
                              y="18"
                              width="48"
                              height="32"
                              fill={
                                packagingStyle === 'Lavender Velvet Box' ? '#E9E0F2' : '#FAF8F6'
                              }
                              stroke="#C6A46C"
                              strokeWidth="1"
                            />
                            <rect
                              x="6"
                              y="12"
                              width="52"
                              height="9"
                              fill={
                                packagingStyle === 'Lavender Velvet Box' ? '#D9CCE8' : '#F4EFE8'
                              }
                              stroke="#C6A46C"
                              strokeWidth="1"
                            />
                            <rect x="29" y="12" width="6" height="38" fill={ribbon.hex} />
                            <path
                              d="M32 12 C24 4, 18 10, 28 12 M32 12 C40 4, 46 10, 36 12"
                              fill="none"
                              stroke={ribbon.hex}
                              strokeWidth="2"
                            />
                          </svg>
                          <div className="min-w-0 text-xs">
                            <p className="font-display text-base text-plum">{packagingStyle}</p>
                            <p className="text-plum/70">Ribbon: {ribbon.label}</p>
                            {recipient && (
                              <p className="truncate font-display italic text-aged-gold">
                                For {recipient}
                              </p>
                            )}
                          </div>
                        </div>

                        <div>
                          <span className="editorial-label text-[9px] text-aged-gold">
                            Packaging Style
                          </span>
                          <div className="mt-1.5 flex flex-wrap gap-2">
                            {['Lavender Velvet Box', 'Ivory Atelier Case'].map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setPackagingStyle(opt)}
                                className={`min-h-[44px] border px-3 font-sans text-[11px] ${
                                  packagingStyle === opt
                                    ? 'border-plum bg-plum text-pearl'
                                    : 'border-champagne/40 text-plum'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="editorial-label text-[9px] text-aged-gold">
                            Silk Ribbon
                          </span>
                          <div className="mt-1.5 flex gap-2.5">
                            {RIBBON_OPTIONS.map((r) => (
                              <button
                                key={r.id}
                                type="button"
                                onClick={() => setRibbon(r)}
                                aria-label={r.label}
                                className={`flex h-11 w-11 items-center justify-center border ${
                                  ribbon.id === r.id ? 'border-plum' : 'border-champagne/35'
                                }`}
                              >
                                <span
                                  className="h-5 w-5 rounded-full"
                                  style={{ backgroundColor: r.hex }}
                                />
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="gift-recipient"
                            className="editorial-label block text-[9px] text-aged-gold"
                          >
                            Recipient Name
                          </label>
                          <input
                            id="gift-recipient"
                            type="text"
                            value={recipient}
                            onChange={(e) => setRecipient(e.target.value)}
                            placeholder="Optional recipient"
                            className="mt-1 min-h-[44px] w-full border-b border-champagne/45 bg-transparent text-[16px] font-light text-plum focus:border-plum focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="gift-message"
                            className="editorial-label block text-[9px] text-aged-gold"
                          >
                            Personal Card Message
                          </label>
                          <textarea
                            id="gift-message"
                            rows={2}
                            value={giftNote}
                            onChange={(e) => setGiftNote(e.target.value)}
                            placeholder="Write a brief note (demonstration)"
                            className="mt-1 w-full border-b border-champagne/45 bg-transparent py-2 text-[16px] font-light text-plum focus:border-plum focus:outline-none"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-champagne/35 bg-ivory px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="editorial-label text-[11px] text-aged-gold">
                    Estimated Total
                  </span>
                  <span className="font-display text-2xl font-normal tabular-nums text-plum">
                    {formatPrice(subtotal, currency)}
                  </span>
                </div>
                <p className="mt-1.5 font-sans text-[13px] font-light text-plum/70">
                  {currency !== 'USD'
                    ? 'Illustrative sample exchange rate · Complimentary insured courier.'
                    : 'Complimentary insured courier & bespoke Place Vendôme presentation box.'}
                </p>

                {inquirySent ? (
                  <div className="mt-4 border border-champagne bg-pearl px-4 py-3 text-center font-sans text-xs uppercase tracking-[0.16em] text-plum">
                    Private Salon Request Noted — Concierge Demonstration
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setInquirySent(true)}
                    className="mt-4 flex min-h-[48px] w-full items-center justify-center bg-plum px-6 font-sans text-[11px] uppercase tracking-[0.22em] text-pearl transition-colors hover:bg-aged-gold"
                  >
                    Reserve Private Acquisition
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

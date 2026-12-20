import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Heart, X } from 'lucide-react';
import { PRODUCTS } from '../data/aurelleData';
import { formatPrice } from '../utils/currency';
import { LUXURY_EASE } from './RevealText';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export function WishlistDrawer({
  isOpen,
  currency = 'USD',
  wishlistIds,
  onClose,
  onToggleWishlist,
  onQuickView,
}) {
  const closeRef = useRef(null);
  const reduced = useReducedMotionSafe();

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__aurelleLenis?.stop();

    const timer = setTimeout(() => closeRef.current?.focus(), 80);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.__aurelleLenis?.start();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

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
            role="dialog"
            aria-modal="true"
            aria-label="Wishlist"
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
            <div className="flex items-center justify-between border-b border-champagne/35 px-6 py-5">
              <div>
                <p className="editorial-label text-[10px] text-aged-gold">Your Private Collection</p>
                <h2 className="mt-1 font-display text-2xl font-light text-plum">Wishlist</h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close wishlist"
                className="flex h-11 w-11 items-center justify-center text-plum transition-colors hover:text-aged-gold"
              >
                <X className="h-5 w-5" strokeWidth={1.35} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-6">
              {savedProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <Heart className="h-6 w-6 text-champagne" strokeWidth={1.2} />
                  <p className="mt-4 font-display text-2xl italic text-plum/80">
                    No saved creations yet.
                  </p>
                  <p className="mt-2 max-w-xs font-sans text-[14px] font-light text-plum/70">
                    Tap the heart on any creation to compose your private viewing list.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-champagne/25">
                  {savedProducts.map((product) => (
                    <li key={product.id} className="flex gap-4 py-5 first:pt-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        width={product.width}
                        height={product.height}
                        className="h-24 w-20 shrink-0 object-cover"
                        style={{ objectPosition: product.objectPosition }}
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-xl font-normal text-plum">
                          {product.name}
                        </h3>
                        <p className="font-sans text-[13px] font-light text-plum/75">
                          {product.subtitle} · {formatPrice(product.price, currency)}
                        </p>
                        <div className="mt-3 flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onQuickView(product);
                            }}
                            className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.18em] text-plum hover:text-aged-gold"
                          >
                            <span>Inspect</span>
                            <ArrowRight className="h-3.5 w-3.5 text-champagne" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleWishlist(product.id)}
                            className="min-h-[44px] font-sans text-[11px] uppercase tracking-[0.18em] text-plum/60 hover:text-plum"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

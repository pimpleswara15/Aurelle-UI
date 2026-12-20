import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/aurelleData';
import { formatPrice } from '../utils/currency';
import { LUXURY_EASE } from './RevealText';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const TRENDING_TERMS = [
  'Pear Solitaire',
  'Rivière Necklace',
  'Amethyst',
  'South Sea Pearl',
];

/* 9C.10 Full-Screen Lavender Blur Search Overlay with Focus Trap & Trending Now */
export function SearchOverlay({ isOpen, currency = 'USD', onClose, onSelectProduct }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const dialogRef = useRef(null);
  const reduced = useReducedMotionSafe();

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__aurelleLenis?.stop();

    const timer = setTimeout(() => inputRef.current?.focus(), 100);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button, [href], input, [tabindex]:not([tabindex="-1"])'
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
    window.addEventListener('keydown', onKey);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.__aurelleLenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Search AURELLE creations"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: reduced ? 0.2 : 0.45, ease: LUXURY_EASE } }}
          exit={{ opacity: 0, transition: { duration: 0.3, ease: LUXURY_EASE } }}
          className="fixed inset-0 z-[80] overflow-y-auto overscroll-contain bg-lavender/95 px-4 py-6 backdrop-blur-xl sm:px-10 sm:py-10"
        >
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center justify-between border-b border-plum/20 pb-4">
              <span className="editorial-label small-caps text-aged-gold">Atelier Archive Search</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-11 w-11 items-center justify-center text-plum transition-colors hover:text-aged-gold"
              >
                <X className="h-5 w-5" strokeWidth={1.35} />
              </button>
            </div>

            <div className="relative mt-8 border-b border-plum/35 pb-3">
              <Search
                className="pointer-events-none absolute left-0 top-1/2 h-5 w-5 -translate-y-1/2 text-aged-gold"
                strokeWidth={1.3}
              />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by piece, gemstone, or collection..."
                className="w-full bg-transparent pl-9 pr-4 font-display text-2xl font-light text-plum placeholder:text-plum/45 focus:outline-none sm:text-4xl"
                style={{ fontSize: 'max(16px, 1.65rem)' }}
              />
            </div>

            {/* Italic "Trending now" Visual Suggestions */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="font-display text-base italic text-aged-gold">Trending now:</span>
              {TRENDING_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="min-h-[44px] border-b border-transparent font-display text-lg italic text-plum/80 transition-colors hover:border-plum hover:text-plum"
                >
                  {term}
                </button>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProduct(product);
                  }}
                  className="group flex min-h-[44px] items-center gap-4 border-b border-plum/15 pb-4 text-left transition-colors hover:border-aged-gold"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    width={product.width}
                    height={product.height}
                    className="h-20 w-16 shrink-0 object-cover"
                    style={{ objectPosition: product.objectPosition }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="editorial-label text-[10px] text-aged-gold">{product.collection}</p>
                    <h3 className="mt-0.5 truncate font-display text-xl font-normal text-plum group-hover:text-aged-gold">
                      {product.name}
                    </h3>
                    <p className="text-[13px] text-plum/75">
                      {product.subtitle} · {formatPrice(product.price, currency)}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-aged-gold transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.35}
                  />
                </button>
              ))}
              {results.length === 0 && (
                <p className="col-span-full py-10 text-center font-display text-2xl italic text-plum/70">
                  No creations match &ldquo;{query}&rdquo; — explore our six signature masterpieces below.
                </p>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

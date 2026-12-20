import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Eye, Heart } from 'lucide-react';
import { GEMSTONE_PROFILES, PRODUCTS } from '../data/aurelleData';
import { formatPrice } from '../utils/currency';
import { JewellersLoupe } from './JewellersLoupe';
import { ClipRevealPlate, LUXURY_EASE, RevealLine } from './RevealText';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

const FILTER_OPTIONS = ['All', 'The Diamond Edit', 'Golden Heirlooms', 'Pearl Reverie', 'Eternal Elegance'];

function EditorialPiece({
  product,
  index,
  currency,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  className = '',
  aspectOverride,
}) {
  const reduced = useReducedMotionSafe();

  return (
    <motion.article
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.85, delay: (index % 3) * 0.08, ease: LUXURY_EASE }}
      className={`group min-w-0 ${className}`}
    >
      {/* Pure Photography Plate — Zero Box, Zero Border, Zero Card Shadow */}
      <div className="relative">
        <ClipRevealPlate>
          <div
            role="button"
            tabIndex={0}
            onClick={() => onQuickView(product)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onQuickView(product);
              }
            }}
            aria-label={`Inspect ${product.name}`}
            className="block w-full cursor-pointer text-left focus-visible:outline-offset-4"
          >
            <JewellersLoupe
              src={product.image}
              alt={`${product.name} — ${product.subtitle}`}
              width={product.width}
              height={product.height}
              detailText={product.loupeDetail}
              objectPosition={product.objectPosition}
              className={`w-full bg-pearl ${aspectOverride || product.aspectClass}`}
              imgClassName="transition-transform duration-[1100ms] ease-luxury [@media(hover:hover)]:group-hover:scale-[1.03]"
            />
          </div>
        </ClipRevealPlate>

        {/* Minimal Floating Wishlist Action (44x44 touch target, fills Champagne Gold) */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={isWishlisted}
          className="absolute right-2 top-2 z-20 flex h-11 w-11 items-center justify-center bg-pearl/85 text-plum backdrop-blur-sm transition-colors hover:bg-pearl"
        >
          <Heart
            className={`h-4 w-4 transition-colors duration-300 ${
              isWishlisted ? 'fill-champagne text-champagne' : 'text-plum/80'
            }`}
            strokeWidth={1.45}
          />
        </button>
      </div>

      {/* Editorial Plain Typography Caption Separated by Thin Champagne Hairline */}
      <div className="mt-4 border-t border-champagne/35 pt-3.5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="editorial-label text-[10px] text-aged-gold">
            0{index + 1} · {product.collection}
          </span>
          <span className="font-sans text-[15px] font-normal tabular-nums text-plum">
            {formatPrice(product.price, currency)}
          </span>
        </div>

        <h3 className="mt-1.5 font-display text-2xl font-normal text-plum sm:text-[1.75rem]">
          {product.name}
        </h3>
        <p className="mt-0.5 font-sans text-[14px] font-light text-plum/75">{product.subtitle}</p>

        <div className="mt-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="editorial-underline inline-flex min-h-[44px] items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-plum transition-colors hover:text-aged-gold"
          >
            <Eye className="h-3.5 w-3.5 text-aged-gold" strokeWidth={1.4} />
            <span>Quick View</span>
          </button>

          <span className="hidden font-display text-xs italic text-plum/60 lg:inline">
            Hover for 2.2× Loupe
          </span>
          <span className="font-display text-xs italic text-plum/65 lg:hidden">
            Tap to inspect · 2.2× Loupe
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export function MasterpiecesSection({
  currency = 'USD',
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  activeCollectionFilter,
  onChangeCollectionFilter,
}) {
  const sectionRef = useRef(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const outlineX = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['4%', '-6%']);

  const [selectedGemId, setSelectedGemId] = useState(GEMSTONE_PROFILES[0].id);
  const [localFilter, setLocalFilter] = useState('All');
  const currentFilter = activeCollectionFilter ?? localFilter;

  const setFilter = (val) => {
    setLocalFilter(val);
    onChangeCollectionFilter?.(val);
  };

  const activeGem =
    GEMSTONE_PROFILES.find((g) => g.id === selectedGemId) || GEMSTONE_PROFILES[0];
  const gemProduct = PRODUCTS.find((p) => p.id === activeGem.productId) || PRODUCTS[0];

  const visibleProducts =
    currentFilter === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.collection === currentFilter);

  return (
    <section
      id="masterpieces"
      ref={sectionRef}
      className="relative overflow-x-clip bg-ivory py-20 sm:py-28 lg:py-36"
    >
      {/* 9C.7 Oversized Outline Text (Desktop Only, Safely Clipped) */}
      <motion.div
        aria-hidden="true"
        style={{
          x: outlineX,
          WebkitTextStroke: '1px rgba(198, 164, 108, 0.24)',
          color: 'transparent',
        }}
        className="pointer-events-none absolute left-0 top-52 hidden select-none whitespace-nowrap font-display text-[12rem] font-light uppercase leading-none tracking-[0.08em] md:block lg:text-[17rem]"
      >
        ÉCLAT · AURORE
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Header & Editorial Filter Line */}
        <div className="flex flex-col justify-between gap-6 border-b border-champagne/40 pb-8 lg:flex-row lg:items-end">
          <div>
            <RevealLine>
              <p className="editorial-label small-caps text-aged-gold">04 / Featured Masterpieces</p>
            </RevealLine>
            <h2 className="display-section mt-3 font-display font-light text-plum">
              <RevealLine delay={0.08}>
                <span>The Curated</span>
              </RevealLine>
              <RevealLine delay={0.16}>
                <span className="italic">Atelier Index</span>
              </RevealLine>
            </h2>
          </div>

          {/* Filter Pills — Plain Hairline Editorial Tabs */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {FILTER_OPTIONS.map((option) => {
              const active = currentFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFilter(option)}
                  className={`min-h-[44px] border-b pb-1 font-sans text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    active
                      ? 'border-plum text-plum'
                      : 'border-transparent text-plum/60 hover:text-aged-gold'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tier 2.7 — Gemstone Discovery (No Boxed Card Grid; Hairline Editorial Spotlight) */}
        <div className="mt-10 border-b border-champagne/35 pb-12 lg:mt-14 lg:pb-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-5">
              <p className="editorial-label small-caps text-[10px] text-aged-gold">
                Gemstone Discovery · Editorial Selection
              </p>
              <h3 className="mt-2 font-display text-3xl font-light text-plum sm:text-4xl">
                Explore by <span className="italic">Stone</span>
              </h3>

              {/* Tappable Chips / Horizontal Rail on Mobile */}
              <div
                role="tablist"
                aria-label="Discover by gemstone"
                className="mt-5 flex flex-wrap gap-2.5 sm:gap-3"
              >
                {GEMSTONE_PROFILES.map((gem) => {
                  const selected = gem.id === selectedGemId;
                  return (
                    <button
                      key={gem.id}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => setSelectedGemId(gem.id)}
                      className={`inline-flex min-h-[44px] items-center gap-2.5 border px-4 py-2 font-sans text-[11px] uppercase tracking-[0.18em] transition-colors ${
                        selected
                          ? 'border-plum bg-plum text-pearl'
                          : 'border-champagne/50 bg-pearl/70 text-plum hover:border-plum'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 rounded-full border border-champagne/60"
                        style={{ background: gem.swatch }}
                      />
                      <span>{gem.name}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGem.id}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: reduced ? 0.2 : 0.45, ease: LUXURY_EASE }}
                  className="mt-6 border-t border-champagne/30 pt-5"
                >
                  <p className="font-display text-xl italic text-plum/90">
                    &ldquo;{activeGem.editorialMood}&rdquo;
                  </p>
                  <p className="mt-1.5 font-sans text-[13px] font-light text-plum/75">
                    {activeGem.cutNote}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Cross-fading Featured Gemstone Piece */}
            <div className="min-w-0 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={gemProduct.id}
                  initial={reduced ? { opacity: 0 } : { opacity: 0.2 }}
                  animate={{ opacity: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0.2 }}
                  transition={{ duration: reduced ? 0.2 : 0.5, ease: LUXURY_EASE }}
                  className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12"
                >
                  <div className="sm:col-span-6">
                    <button
                      type="button"
                      onClick={() => onQuickView(gemProduct)}
                      data-cursor="VIEW"
                      className="block w-full overflow-hidden text-left"
                    >
                      <img
                        src={gemProduct.image}
                        alt={`${gemProduct.name} — ${activeGem.name} spotlight`}
                        width={gemProduct.width}
                        height={gemProduct.height}
                        className="aspect-[4/3] w-full object-cover sm:aspect-[4/5]"
                        style={{ objectPosition: gemProduct.objectPosition }}
                      />
                    </button>
                  </div>

                  <div className="min-w-0 sm:col-span-6">
                    <p className="editorial-label text-[10px] text-aged-gold">
                      {activeGem.name} Highlight · {gemProduct.collection}
                    </p>
                    <h4 className="mt-2 font-display text-3xl font-light text-plum">
                      {gemProduct.name}
                    </h4>
                    <p className="mt-1 font-sans text-[15px] tabular-nums text-plum/85">
                      {formatPrice(gemProduct.price, currency)} · {gemProduct.subtitle}
                    </p>
                    <p className="mt-4 font-sans text-[15px] font-light leading-relaxed text-plum/80">
                      {gemProduct.poeticNote}
                    </p>
                    <button
                      type="button"
                      onClick={() => onQuickView(gemProduct)}
                      className="editorial-underline mt-5 inline-flex min-h-[44px] items-center gap-2 font-sans text-[11px] uppercase tracking-[0.2em] text-plum hover:text-aged-gold"
                    >
                      <span>Inspect {gemProduct.name}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-champagne" strokeWidth={1.5} />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Asymmetric Editorial Spread Layout (Never a uniform 3-column grid) */}
        {currentFilter === 'All' ? (
          <div className="mt-12 space-y-16 lg:mt-16 lg:space-y-24">
            {/* Spread 1: Hero Pear Solitaire (Large Left) + Éclat Pendant (Offset Right) */}
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
              <EditorialPiece
                product={PRODUCTS[0]}
                index={0}
                currency={currency}
                isWishlisted={wishlistIds.includes(PRODUCTS[0].id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                className="lg:col-span-6"
              />
              <EditorialPiece
                product={PRODUCTS[4]}
                index={4}
                currency={currency}
                isWishlisted={wishlistIds.includes(PRODUCTS[4].id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                className="lg:col-span-4 lg:col-start-8 lg:mt-24"
              />
            </div>

            {/* Spread 2: Wide Rivière Necklace (7 cols) + Square Sculptural Cuff (4 cols) */}
            <div className="grid grid-cols-1 items-end gap-12 border-t border-champagne/25 pt-14 lg:grid-cols-12 lg:gap-12 lg:pt-20">
              <EditorialPiece
                product={PRODUCTS[2]}
                index={2}
                currency={currency}
                isWishlisted={wishlistIds.includes(PRODUCTS[2].id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                className="lg:col-span-7"
                aspectOverride="aspect-[4/3] lg:aspect-[16/10]"
              />
              <EditorialPiece
                product={PRODUCTS[3]}
                index={3}
                currency={currency}
                isWishlisted={wishlistIds.includes(PRODUCTS[3].id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                className="lg:col-span-4 lg:col-start-9"
              />
            </div>

            {/* Spread 3: Vespera Pearl Earrings (Offset Left) + Nocturne Amethyst Ring (Dramatic Right) */}
            <div className="grid grid-cols-1 items-start gap-12 border-t border-champagne/25 pt-14 lg:grid-cols-12 lg:gap-12 lg:pt-20">
              <EditorialPiece
                product={PRODUCTS[1]}
                index={1}
                currency={currency}
                isWishlisted={wishlistIds.includes(PRODUCTS[1].id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                className="lg:col-span-4 lg:col-start-2 lg:mt-14"
              />
              <EditorialPiece
                product={PRODUCTS[5]}
                index={5}
                currency={currency}
                isWishlisted={wishlistIds.includes(PRODUCTS[5].id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                className="lg:col-span-5 lg:col-start-7"
              />
            </div>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
            {visibleProducts.map((product, idx) => (
              <EditorialPiece
                key={product.id}
                product={product}
                index={PRODUCTS.findIndex((p) => p.id === product.id)}
                currency={currency}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                className={idx % 2 === 0 ? 'lg:col-span-6' : 'lg:col-span-5 lg:col-start-8 lg:mt-16'}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

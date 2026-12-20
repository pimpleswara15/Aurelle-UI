import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { SearchOverlay } from './components/SearchOverlay';
import { HeroSection } from './components/HeroSection';
import { BrandStatementSection } from './components/BrandStatementSection';
import { CollectionsSection } from './components/CollectionsSection';
import { MasterpiecesSection } from './components/MasterpiecesSection';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { CampaignSection } from './components/CampaignSection';
import { PromisesSection } from './components/PromisesSection';
import { NewsletterSection } from './components/NewsletterSection';
import { FooterSection } from './components/FooterSection';
import { QuickViewModal } from './components/QuickViewModal';
import { BagDrawer } from './components/BagDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import {
  BackToTopRing,
  ChampagneDiamondDivider,
  GoldThread,
  MaisonTicker,
  ScrollProgressBar,
  SilkFoldDivider,
} from './components/AtmosphereOverlays';
import { useFinePointer, useReducedMotionSafe } from './hooks/useReducedMotionSafe';

export default function App() {
  const reduced = useReducedMotionSafe();
  const isFine = useFinePointer();

  const [searchOpen, setSearchOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [collectionFilter, setCollectionFilter] = useState('All');
  const [currency, setCurrency] = useState('USD');

  const [wishlistIds, setWishlistIds] = useState([]);
  const [bagItems, setBagItems] = useState([]);

  // Initialize Lenis smooth wheel scrolling on desktop fine-pointer devices only;
  // touch devices retain native momentum scrolling with zero scroll-hijacking
  useEffect(() => {
    if (reduced || !isFine) {
      window.__aurelleLenis = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    window.__aurelleLenis = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.__aurelleLenis = null;
    };
  }, [reduced, isFine]);

  const scrollToSection = useCallback(
    (selector) => {
      // Ensure body scroll & Lenis are unlocked if triggered immediately on drawer/menu close
      document.body.style.overflow = '';
      window.__aurelleLenis?.start();

      requestAnimationFrame(() => {
        const el = document.querySelector(selector);
        if (!el) return;
        if (window.__aurelleLenis) {
          window.__aurelleLenis.scrollTo(el, { offset: -12 });
        } else {
          el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        }
      });
    },
    [reduced]
  );

  const handleToggleWishlist = useCallback((productId) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  }, []);

  const handleAddToBag = useCallback((product, size) => {
    setBagItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === size
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
  }, []);

  const handleUpdateBagQty = useCallback((productId, size, delta) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveBagItem = useCallback((productId, size) => {
    setBagItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size))
    );
  }, []);

  const handleSelectCollection = useCallback(
    (title) => {
      setCollectionFilter(title);
      scrollToSection('#masterpieces');
    },
    [scrollToSection]
  );

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="film-grain-surface relative min-h-[100svh] bg-pearl text-plum">
        {/* Shared SVG Object-Bounding-Box Pear-Drop Gem ClipPath */}
        <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
          <defs>
            <clipPath id="aurelle-pear-cut" clipPathUnits="objectBoundingBox">
              <path d="M 0.5 0.02 C 0.68 0.24, 0.94 0.52, 0.94 0.72 C 0.94 0.90, 0.74 0.99, 0.5 0.99 C 0.26 0.99, 0.06 0.90, 0.06 0.72 C 0.06 0.52, 0.32 0.24, 0.5 0.02 Z" />
            </clipPath>
          </defs>
        </svg>

        <Preloader />
        <CustomCursor />
        <ScrollProgressBar />
        <GoldThread />
        <BackToTopRing />

        {/* Section 01 — Navigation + Desktop Mega-Menu */}
        <Navbar
          currency={currency}
          onChangeCurrency={setCurrency}
          wishlistCount={wishlistIds.length}
          bagCount={totalBagCount}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenWishlist={() => setWishlistOpen(true)}
          onOpenBag={() => setBagOpen(true)}
          onScrollTo={scrollToSection}
          onSelectCollection={handleSelectCollection}
        />

        <main>
          {/* Section 02 — Cinematic Hero (Pearl / Lavender Silk) */}
          <HeroSection
            onExploreCollections={() => scrollToSection('#collections')}
            onDiscoverStory={() => scrollToSection('#our-story')}
          />

          <SilkFoldDivider fromColor="#FAF8F6" toColor="#F4EFE8" />

          {/* Section 03 — Brand Statement (Ivory) */}
          <BrandStatementSection />

          <SilkFoldDivider fromColor="#F4EFE8" toColor="#FAF8F6" flip />

          {/* Section 04 — Signature Collections (Pearl) */}
          <CollectionsSection onSelectCollection={handleSelectCollection} />

          <ChampagneDiamondDivider bgColor="#F4EFE8" />

          {/* Section 05 — Featured Masterpieces (Ivory) */}
          <MasterpiecesSection
            currency={currency}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onQuickView={(product) => setQuickViewProduct(product)}
            activeCollectionFilter={collectionFilter}
            onChangeCollectionFilter={setCollectionFilter}
          />

          <SilkFoldDivider fromColor="#F4EFE8" toColor="#FAF8F6" />

          {/* Section 06 — Craftsmanship Documentary & Jeweller's Loupe (Pearl) */}
          <CraftsmanshipSection />

          <SilkFoldDivider fromColor="#FAF8F6" toColor="#29152F" flip />

          {/* Section 07 — Editorial Campaign (The Single Deep-Plum Dark Moment) */}
          <CampaignSection
            currency={currency}
            onDiscoverCampaign={() => scrollToSection('#masterpieces')}
            onQuickView={(product) => setQuickViewProduct(product)}
          />

          {/* Section 08 — Brand Promises (Pearl) */}
          <PromisesSection />

          {/* 9B.7 Slow Italic Serif Maison Ticker */}
          <MaisonTicker />

          {/* Section 09 — Newsletter (Soft Lavender) */}
          <NewsletterSection />
        </main>

        {/* Section 10 — Footer (Deep Plum) */}
        <FooterSection onScrollTo={scrollToSection} />

        {/* Interactive Overlays & Drawers */}
        <SearchOverlay
          isOpen={searchOpen}
          currency={currency}
          onClose={() => setSearchOpen(false)}
          onSelectProduct={(product) => setQuickViewProduct(product)}
        />

        <QuickViewModal
          product={quickViewProduct}
          currency={currency}
          isOpen={Boolean(quickViewProduct)}
          isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
          onClose={() => setQuickViewProduct(null)}
          onToggleWishlist={handleToggleWishlist}
          onAddToBag={handleAddToBag}
        />

        <WishlistDrawer
          isOpen={wishlistOpen}
          currency={currency}
          wishlistIds={wishlistIds}
          onClose={() => setWishlistOpen(false)}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(product) => setQuickViewProduct(product)}
        />

        <BagDrawer
          isOpen={bagOpen}
          currency={currency}
          items={bagItems}
          onClose={() => setBagOpen(false)}
          onUpdateQty={handleUpdateBagQty}
          onRemoveItem={handleRemoveBagItem}
        />
      </div>
    </MotionConfig>
  );
}

# AURELLE — Project Notes & Creative Decisions

## 1. Project Inspection Summary
- Workspace `c:\UI design` was initially empty (no `package.json`, no `public/images`, and not a Git repository — skipping Git commits per Git safety rules).
- Environment: Windows, Node.js `v24.13.0`, npm `11.6.2`.
- Stack to scaffold: React + Vite + Tailwind CSS + Framer Motion + `lucide-react` + `lenis` (smooth scrolling).
- Image Generation: Since `/public/images` did not exist initially, using the built-in `image-generator` capability to create original, cohesive haute joaillerie photography in AURELLE's art direction (lavender velvet/silk, pearl #FAF8F6, ivory #F4EFE8, champagne #C6A46C, plum #29152F).

## 2. Design & Creative Decisions
- **Palette**: Pearl `#FAF8F6` base, Ivory `#F4EFE8` warm editorial surfaces, Soft Lavender `#E9E0F2` & Rose `#D9BFC7` accents, Deep Plum `#29152F` primary dark ink & nocturnal surfaces, Champagne `#C6A46C` hairlines & luminous details, Aged Gold `#7D5E2F` accessible light-background accents.
- **Typography**: `Cormorant Garamond` (weights 300, 400, 500, 600 + italics) for oversized editorial display; `Jost` (weights 300, 400, 500) for clean body & wide-tracked uppercase labels.
- **Strict No-Card Rule**: Zero boxed product cards, zero rounded cards, zero drop-shadow grid cards. Editorial compositions rely on generous whitespace, thin 1px champagne hairlines, asymmetric spreads, and overlapping plates.
- **Motion Language**: Slow, weighted luxury easing `cubic-bezier(0.22, 1, 0.36, 1)` (0.8s–1.3s), line-by-line clip-mask reveals, Lenis smooth scrolling, Jeweller's Loupe 2.2x optical magnification on desktop, full `prefers-reduced-motion` compliance.

## 3. Image Mapping (`public/images/`)
All local assets are WebP (quality 92) derived from 13 custom-generated haute joaillerie master plates in our lavender-silk, pearl-marble, champagne-gold, and nocturnal-plum art direction, plus 5 high-resolution editorial crops (due to image-gen quota reached after 13 images):
- **Hero**: `/images/hero-jewellery.webp` (1344×756) — Full-bleed pear-cut diamond solitaire & necklace on lavender-pearl satin silk & marble plinth.
- **Brand Statement**: `/images/brand-story-1.webp` (864×1152) & `/images/brand-story-2.webp` (864×1152) — Travertine plinth ring & Parisian atelier bench with sketches/calipers.
- **Collections**:
  - The Diamond Edit: `/images/collection-diamond-edit.webp` (1344×756)
  - Golden Heirlooms: `/images/collection-golden-heirlooms.webp` (864×1152)
  - Pearl Reverie: `/images/collection-pearl-reverie.webp` (864×1152)
  - Eternal Elegance: `/images/collection-eternal-elegance.webp` (864×1152)
- **Featured Masterpieces**:
  - Sérénade Pear Solitaire: `/images/product-serenade-ring.webp` (864×1152)
  - Vespera Drop Earrings: `/images/product-vespera-earrings.webp` (864×1152)
  - Aurore Rivière Necklace: `/images/product-aurore-necklace.webp` (724×543, dedicated collarbone crop from Eternal Elegance master)
  - Solstice Cuff Bracelet: `/images/product-solstice-cuff.webp` (510×510, dedicated square cuff crop from Golden Heirlooms master)
  - Éclat Pendant: `/images/product-eclat-pendant.webp` (864×1152)
  - Nocturne Amethyst Ring: `/images/product-nocturne-ring.webp` (864×1152)
- **Craftsmanship Chapters**:
  - 01 Sourcing: `/images/craft-01-sourcing.webp` (824×618, macro crop of loose pear diamonds & brass calipers)
  - 02 Cutting: `/images/craft-02-cutting.webp` (1152×864, extreme macro pear diamond on plum obsidian)
  - 03 Setting: `/images/craft-03-setting.webp` (560×420, macro prong & pavé halo detail)
  - 04 Finishing: `/images/craft-04-finishing.webp` (560×420, macro champagne gold polish & stone reflection)
- **Editorial Campaign**: `/images/campaign-hero.webp` (1344×756)
- **Social Preview**: `/og-preview.jpg` (1200×630, composed from hero master)

## 4. Implemented Interactions & Technical Verification
- **Preloader**: SVG monogram stroke reveal + 00–100 counter + curtain lift (`Preloader.jsx`), plays once per session via `sessionStorage`, skipped automatically under `prefers-reduced-motion: reduce` or `?skipLoader=1`.
- **Smooth Scrolling & Sticky Storytelling**: `Lenis` initialized cleanly when reduced motion is off; `overflow-x: clip` used throughout so `CraftsmanshipSection` sticky macro panel holds cleanly (`top=112px` verified across scroll positions).
- **Jeweller's Loupe (`JewellersLoupe.jsx`)**: 152px circular 2.2× optical magnifier with champagne bezel, crosshair markers, and gemological detail readout on desktop `(hover: hover) and (pointer: fine)`; automatically disabled on touch/reduced motion.
- **Interactive Salon Flows**: Search overlay (`SearchOverlay.jsx`), Quick View modal (`QuickViewModal.jsx`) with focus trapping, `Esc`/backdrop close, size selector & Add to Bag, Wishlist toggle & drawer (`WishlistDrawer.jsx`), Shopping Bag drawer (`BagDrawer.jsx`) with quantity controls & live navbar badge, Collection-to-Masterpieces filtering, and Newsletter subscription validation (`NewsletterSection.jsx`).
- **Automated & Visual QA Results (`qa_full_check.mjs`)**:
  - Verified `document.documentElement.scrollWidth <= clientWidth` with `0` horizontal overflow offenders and `0` broken images across all 7 widths: `320`, `375`, `390`, `430`, `768`, `1280`, `1536`.
  - Zero console or page errors (fonts `Cormorant Garamond` and `Jost` self-hosted as local `.woff2` in `public/fonts/`).
  - Visually inspected full-page and section screenshots on desktop (`1280px`) and mobile (`320px`, `375px`), plus Mobile Menu, Quick View modal, and Bag drawer.

## 5. Gate 5 Refinements & Hackathon Signature Experiences (9B Status)

### Tier 1 — Visual Cohesion
- **1. Consistent light sweeps**: `BUILT` — Subtle pointer-reactive specular sweep and occasional `8.8s` diamond glints in `HeroSection.jsx` (disabled under reduced motion and touch).
- **2. Consistent image reveals**: `BUILT` — Unified `ClipRevealPlate` & `RevealLine` (`cubic-bezier(0.22, 1, 0.36, 1)`) in `RevealText.jsx`.
- **3. Gem-cut image masks**: `BUILT` — Arch (`.gem-arch` on Brand Statement Plate I), Pear-Drop (`.gem-pear` via `#aurelle-pear-cut` SVG `clipPath` on Collections *Golden Heirlooms*), and Oval (`.gem-oval` on Collections *Pearl Reverie*) mixed with sharp rectangles.
- **4. Champagne dividers**: `BUILT` — `ChampagneDiamondDivider` (`1px` champagne hairline + centered diamond ornament) between Collections and Masterpieces.
- **5. Background transitions**: `BUILT` — Pearl (`#FAF8F6`), Ivory (`#F4EFE8`), and Lavender (`#E9E0F2`) rhythm with `SilkFoldDivider` transitions, reserving deep Plum (`#29152F`) for Editorial Campaign.
- **6. Typography system**: `BUILT` — Small-caps numbered labels (`02 / ...`), italic accents, drop cap in Brand Statement.

### Tier 2 — Signature Experiences
- **7. Gemstone Discovery**: `BUILT` — Integrated inside `MasterpiecesSection.jsx` (*Diamond*, *Amethyst*, *Pearl* mapped strictly to existing local photography, prices, and editorial mood notes; zero fabricated specs).
- **8. Jeweller's Loupe 2.0**: `BUILT` — `2.2×` label, pointer-reactive prismatic gem-fire highlight inside the lens on desktop, and accessible tap-to-zoom fallback on mobile (`JewellersLoupe.jsx`).
- **9. The Journey of a Masterpiece**: `BUILT` — `Inspiration → Sketch → Cutting & Setting → Finished Piece` in `CraftsmanshipSection.jsx` with self-drawing SVG line-art in Stage 02 and interactive facet geometry in Stage 03.
- **10. Signature Creation (Quick View Extension)**: `BUILT` — Supported-metal swatches per product, live 3-initial engraving preview (`>= 16px` mobile input), and `16" / 18" / 20"` SVG neckline length selector for necklaces/pendants (`QuickViewModal.jsx`), explicitly labeled `Visual preview`.
- **11. Private Viewing Mode (Quick View Extension)**: `BUILT` — `"Experience this piece"` expands `QuickViewModal.jsx` into a deep-plum salon presentation with `Details / Care / Certificate` tabs marked `Sample content`.
- **12. Shop-the-look**: `BUILT` — Champagne `+` hotspots on `CampaignSection.jsx` (*Vespera Drop Earrings*, *Aurore Rivière Necklace*) with touch support, outside-click dismissal, and `Escape` key.
- **13. Collections Previews**: `BUILT` — Oversized desktop serif directory with cursor-following preview inside `CollectionsSection.jsx`; stacked editorial imagery below `1024px`.

### Tier 3 — Delight & Polish
- **14. Art of Gifting**: `BUILT` — Collapsible gifting step inside `BagDrawer.jsx` with packaging style, silk ribbon colour, recipient/message (`>= 16px` inputs), and live SVG gift-box preview (labeled `Demonstration`).
- **14b. Add-to-bag Velvet Box Animation**: `SKIPPED` — Kept instant `Added to Bag` feedback + Bag drawer opening to respect the attention budget and avoid redundant motion.
- **14c. Wishlist & Bag States**: `BUILT` — Champagne-gold wishlist heart fill, `"Your Private Collection"` wishlist drawer, running total, and `"Your bag awaits its first piece."` empty state.
- **15. Gem Anatomy Diagram**: `BUILT` — Interactive SVG pear anatomy diagram (*Crown*, *Table*, *Pavilion*, *Prongs*) integrated inside Stage 03 of `CraftsmanshipSection.jsx`.
- **16. Logo Sparkle Burst**: `BUILT` — 6 subtle fading champagne SVG sparkles on clicking/tapping `AURELLE` in `Navbar.jsx` (disabled under reduced motion).
- **17. Currency Toggle**: `BUILT` — `USD / EUR / INR` toggle (`src/utils/currency.js`) using illustrative sample rates and updating prices across all sections, modals, and drawers.

### Tier 4 — Optional Showpieces & Finishing Details
- **18. Day / Evening Theme Toggle**: `SKIPPED` — Omitted to preserve the Editorial Campaign's status as the single intentional deep-plum visual moment and avoid contrast/regression risk across 10 sections.
- **19. Gold Thread**: `BUILT` — Subtle champagne SVG scroll-progress thread (`GoldThread` in `AtmosphereOverlays.jsx`), hidden `< 768px` and under reduced motion.
- **20. Mobile Navigation Refinement**: `BUILT` — Deep-plum full-screen mobile menu with staggered serif links, scroll lock, `44px` close target, `Escape` dismissal, and focus restoration.
- **21. Finishing Details**: `BUILT` — `1.5px` champagne scroll-progress bar under nav and `44px` `BackToTopRing` progress button.

### Verification Summary (Final — 10-Width Parity & Touch Audit)
- **Git check**: Verified `origin` remote (`https://github.com/pimpleswara15/Aurelle-UI.git`) and clean initial status prior to mobile parity edits.
- **10-Width Responsive & Overflow Check**: Verified `scrollWidth === clientWidth`, `0` overflow offenders, `0` broken images, and `0` console/page errors across `320`, `375`, `390`, `430`, `768`, `820`, `1024`, `1280`, `1440`, and `1536` px, plus mobile landscape (`667×375`).
- **Desktop–Mobile Parity & Touch Fixes Applied**:
  - Updated `Navbar.jsx` so the `USD / EUR / INR` currency toggle appears cleanly from `1024px+` (`lg:flex`) with single-line `whitespace-nowrap` nav links, while remaining inside the deep-plum mobile drawer below `1024px`.
  - Upgraded `JewellersLoupe.jsx` with a touch-capable `2.2× Loupe` mode (`touch-action: none` finger drag when active, clamped lens inside container, `bottom-left` toggle so it never collides with top-right modal close or wishlist buttons).
  - Updated `QuickViewModal.jsx` with `z-40` pinned close button and `JewellersLoupe` touch support inside Private Viewing mode.
  - Updated `Preloader.jsx` ring-box opening sequence to `~1.4s` total duration (`<= 1.5s`).
  - Added mobile parity labels in `HeroSection.jsx`, `CollectionsSection.jsx` (*On The Silhouette*), and `MasterpiecesSection.jsx` (*Tap to inspect · 2.2× Loupe*).
- **Touch & 4× CPU Throttling Check**: Tested mobile menu, `INR` currency switch persisting into Quick View & Bag Drawer, `2.2×` touch loupe, Campaign hotspots, Private Viewing, and landscape orientation under 4× CPU throttling (`375px`), and visually inspected `375px`, `390px`, `1024px`, and `1440px` screenshots.

## 6. Post-Deployment TODOs
- Update the absolute `og:image` and `twitter:image` base URL in `index.html` from the placeholder `https://aurelle-joaillerie.example.com/og-preview.jpg` to the live production domain after deployment.

# AURELLE — The Art of Timeless Luxury

**AURELLE** is an editorial haute joaillerie web experience built for a 6-hour UI design and frontend engineering challenge. Conceived as a luxury fashion magazine in motion rather than a conventional e-commerce grid, it combines bespoke jewellery photography, restrained Parisian typography, and tactile micro-interactions across desktop, tablet, and mobile viewports.

---

## About the Project & Objective

Traditional online jewellery storefronts rely on boxed product grids and template layouts that flatten the craftsmanship of fine jewellery. AURELLE reimagines the digital flagship of an international haute joaillerie maison through asymmetric magazine spreads, thin champagne-gold hairlines, soft lavender-silk lighting, and interactive atelier inspections.

The project is built as a pure frontend showcase with simulated salon interactions (Quick View, Private Viewing, Gemstone Discovery, Jeweller's Loupe, Wishlist, Shopping Bag, and Art of Gifting) requiring no backend server.

---

## Key Features & Interactive Experiences

- **Session Preloader**: A ~1.4-second plum-gradient split-panel entrance (`Preloader.jsx`) featuring a champagne `A` monogram SVG stroke reveal, spaced `AURELLE` wordmark, `PLACE VENDÔME` caption, and an eased `00–100` counter before the top and bottom panels part. Plays once per browser session (`sessionStorage`) and skips automatically with `?skipLoader=1` or `prefers-reduced-motion`.
- **Jeweller's Loupe 2.0**: `2.2×` optical magnifier with pointer-following prismatic fire highlights on desktop (`@media (hover: hover)`), paired with an accessible tap-and-drag `2.2× Loupe` mode on touchscreens.
- **Gemstone Discovery**: Interactive *Diamond*, *Amethyst*, and *Pearl* spotlight integrated into Featured Masterpieces, cross-fading matching local product imagery, pricing, and editorial mood notes.
- **The Journey of a Masterpiece & Gem Anatomy**: Four-stage documentary progression (*Inspiration → Sketch → Cutting & Setting → Finished Piece*) featuring a self-drawing SVG line-art study, an interactive *Crown / Table / Pavilion / Prongs* SVG facet diagram, and sticky-scroll storytelling on desktop (`lg+`).
- **Quick View & Private Viewing Mode**:
  - **Visual Preview Controls**: Supported-metal finish swatches (*Champagne Gold*, *Rose Gold*, *White Gold*), 3-initial live script engraving preview, and an SVG neckline silhouette selector (`16" / 18" / 20"`) for necklaces and pendants.
  - **Private Viewing Salon**: Expands Quick View into a deep-plum presentation with *Details*, *Care*, and *Certificate* tabs (sample demonstration content).
- **Shop-the-Look Campaign Hotspots**: Interactive champagne `+` hotspots on the Editorial Campaign portrait with touch support, outside-click dismissal, and `Escape` key closing.
- **Shopping Bag & Art of Gifting**: Slide-over salon drawer with quantity management, live navbar badge updates, `"Your bag awaits its first piece."` empty state, and a demonstration *Art of Gifting* panel with live SVG gift-box preview.
- **Full-Screen Lavender Search & Desktop Mega-Menu**: Focus-trapped archive search with italic *Trending now* suggestions, plus a desktop-only Collections mega-menu and a full-screen deep-plum mobile navigation drawer.
- **Illustrative Currency Switcher**: Frontend-only `USD / EUR / INR` price toggle using illustrative sample exchange rates across all sections, modals, and drawers.

---

## The Ten Website Sections

| Order | Section | Component | Composition & Highlight |
| :--- | :--- | :--- | :--- |
| **01** | **Navigation** | `Navbar.jsx` | Transparent header over hero transitioning to blurred Pearl; desktop Collections mega-menu; deep-plum mobile drawer (`44px+` touch targets) |
| **02** | **Cinematic Hero** | `HeroSection.jsx` | Full-bleed `100svh` jewellery still life with Ken Burns reveal, pointer-reactive light sweep, diamond glints, and dedicated mobile/landscape framing |
| **03** | **Brand Statement** | `BrandStatementSection.jsx` | Asymmetric split with drop cap, `A` monogram watermark, Arch-masked travertine ring plate, and overlapping atelier sketch plate |
| **04** | **Signature Collections** | `CollectionsSection.jsx` | Desktop oversized serif hover-list with cursor preview, full-bleed *The Diamond Edit* banner, and staggered Pear-Drop, Oval, and portrait spreads |
| **05** | **Featured Masterpieces** | `MasterpiecesSection.jsx` | *Explore by Stone* discovery spotlight plus asymmetric spreads for all six signature pieces with wishlist hearts and Quick View |
| **06** | **Craftsmanship** | `CraftsmanshipSection.jsx` | Desktop sticky documentary (*Inspiration → Sketch → Cutting & Setting → Finished Piece*) with SVG line-art, Gem Anatomy diagram, and Loupe 2.0 |
| **07** | **Editorial Campaign** | `CampaignSection.jsx` | Single deep-plum visual moment with parallax portrait, vertical marginalia, gradient scrim, and interactive `+` Shop-the-Look hotspots |
| **08** | **Brand Promises** | `PromisesSection.jsx` | Three pillars (*Exceptional Craftsmanship*, *Timeless Design*, *Meaningful Luxury*) with stroke-animated SVG icons and hairline dividers |
| **09** | **Newsletter** | `NewsletterSection.jsx` | *Letters of Elegance* underline-only email form (`16px` mobile input) with inline validation and live confirmation state |
| **10** | **Footer** | `FooterSection.jsx` | Deep-plum maison footer with navigation, client services, private-client inquiry, and monumental low-contrast `AURELLE` wordmark |

---

## Design Philosophy & Brand Identity

**Tagline:** *"The Art of Timeless Luxury."*

- **Strict No-Card Rule**: Zero boxed product cards, zero drop-shadow grid cards, and `0–2px` border radii for editorial containers (with intentional Arch, Oval, and Pear-Drop `clip-path` image masks as the sole sculptural exception). Content is separated by whitespace and thin `1px` champagne-gold hairlines.
- **Motion Language**: Weighted luxury easing (`cubic-bezier(0.22, 1, 0.36, 1)`), line-by-line clip-mask text reveals, smooth `Lenis` scrolling on desktop, subtle static SVG film-grain texture, scroll-drawn `GoldThread` (`md+`), and full `prefers-reduced-motion` support.

### Brand Colour Palette

| Token | Hex | Role |
| :--- | :--- | :--- |
| **Pearl** | `#FAF8F6` | Primary editorial canvas and light surfaces |
| **Ivory** | `#F4EFE8` | Warm alternating editorial section backgrounds |
| **Lavender** | `#E9E0F2` | Soft silk atmosphere, selection tint, and search overlay |
| **Plum** | `#29152F` | Primary dark ink, mobile menu, and Editorial Campaign surface |
| **Champagne** | `#C6A46C` | Fine hairlines, progress indicators, and luminous accents |
| **Aged Gold** | `#7D5E2F` | Accessible uppercase labels and drop-cap accents on light backgrounds |
| **Rose** | `#D9BFC7` | Secondary floral and rose-gold preview accents |

### Typography

- **Display**: `Cormorant Garamond` (weights `300`, `400`, `500`, `600`, plus `300` & `400` italics) with fluid `clamp()` sizing and single italic accent words in major headings.
- **Body & Labels**: `Jost` (weights `300`, `400`, `500`) for clean body copy (`>= 16px` readable scale) and wide-tracked small-caps section labels.
- Both font families are self-hosted as local `.woff2` subsets in `public/fonts/` and preloaded in `index.html` to avoid layout shifts and external font failures.

---

## Technology Stack

Verified from `package.json`:

| Category | Package | Version |
| :--- | :--- | :--- |
| **UI Framework** | `react`, `react-dom` | `^18.3.1` |
| **Build Tool** | `vite`, `@vitejs/plugin-react` | `^6.0.5` / `^4.3.4` |
| **Styling** | `tailwindcss`, `postcss`, `autoprefixer` | `^3.4.17` / `^10.4.20` / `^8.4.49` |
| **Motion** | `framer-motion` | `^11.15.0` |
| **Smooth Scroll** | `lenis` | `^1.1.18` |
| **Icons** | `lucide-react` | `^0.468.0` |

---

## Installation & Local Development

### Prerequisites

- Node.js `18+` (developed and verified on Node.js `v24.13.0` and npm `11.6.2`)

### Setup & Commands

```bash
# Clone the repository
git clone https://github.com/pimpleswara15/Aurelle-UI.git
cd Aurelle-UI

# Install dependencies
npm install

# Start the local development server
npm run dev
```

### Production Build & Preview

```bash
# Create an optimized production bundle in dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Project Folder Structure

```text
.
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── NOTES.md
├── README.md
├── public/
│   ├── favicon.svg
│   ├── og-preview.jpg
│   ├── fonts/                     # Self-hosted Cormorant Garamond & Jost .woff2 files
│   └── images/                    # Local WebP hero, collection, product, and atelier plates
└── src/
    ├── App.jsx                    # Main section orchestration, Lenis lifecycle, and drawer/modal state
    ├── index.css                  # Tailwind directives, fluid type helpers, gem-cut masks, film grain
    ├── main.jsx
    ├── components/
    │   ├── AtmosphereOverlays.jsx # GoldThread, ScrollProgressBar, BackToTopRing, SilkFoldDivider, MaisonTicker
    │   ├── BagDrawer.jsx          # Shopping bag drawer + Art of Gifting demonstration
    │   ├── BrandStatementSection.jsx
    │   ├── CampaignSection.jsx    # Editorial campaign + Shop-the-Look hotspots
    │   ├── CollectionsSection.jsx # Desktop hover-list + staggered gem-cut collection spreads
    │   ├── CraftsmanshipSection.jsx # Journey stages + SVG line-art + Gem Anatomy diagram
    │   ├── CustomCursor.jsx       # Fine-pointer editorial cursor
    │   ├── FooterSection.jsx
    │   ├── HeroSection.jsx
    │   ├── JewellersLoupe.jsx     # 2.2x desktop optical loupe & mobile touch-drag loupe
    │   ├── MagneticButton.jsx
    │   ├── MasterpiecesSection.jsx # Gemstone Discovery + asymmetric product spreads
    │   ├── Navbar.jsx             # Header, logo sparkle burst, currency switcher, mega-menu, mobile drawer
    │   ├── NewsletterSection.jsx
    │   ├── Preloader.jsx          # Once-per-session monogram stroke, counter & split-panel preloader
    │   ├── PromisesSection.jsx
    │   ├── QuickViewModal.jsx     # Metal switcher, engraving, neckline length, Private Viewing mode
    │   ├── RevealText.jsx         # Reliable scroll-triggered line & clip-path reveals
    │   ├── SearchOverlay.jsx      # Full-screen lavender blur archive search
    │   └── WishlistDrawer.jsx     # "Your Private Collection" saved pieces drawer
    ├── data/
    │   └── aurelleData.js         # Products, gemstone profiles, collections, craftsmanship, promises
    ├── hooks/
    │   └── useReducedMotionSafe.js
    ├── styles/
    │   ├── fonts.css
    │   └── tokens.css
    └── utils/
        └── currency.js            # USD / EUR / INR illustrative sample formatter
```

---

## Responsive Design Approach

AURELLE is designed around responsive target breakpoints spanning small mobile (`320px–430px`), tablet (`768px–820px`), laptop (`1024px`), and desktop (`1280px–1536px`), as well as mobile landscape orientations:

- **Mobile (`320px–767px`)**: Reorganizes multi-column editorial spreads into intentionally spaced vertical plates, caps mobile hero image height (`max-h-[54svh]`) for landscape legibility, locks background scroll in full-screen menus/drawers (`dvh` sizing + `overscroll-behavior: contain`), enforces `>= 44px` tap targets and `>= 16px` inputs, and replaces hover-only interactions with tap-friendly hotspots and a touch-drag `2.2× Loupe`.
- **Tablet (`768px–1023px`)**: Uses clean vertical craftsmanship sequences, accessible mobile drawer navigation, and balanced asymmetric image proportions without desktop crowding.
- **Laptop & Desktop (`1024px–1536px`)**: Enables the full-bleed `100svh` hero composition, desktop Collections mega-menu and hover preview directory, sticky-scroll craftsmanship storytelling, inline header currency switcher, and cursor-tracked `2.2×` optical loupe.

---

## Repository & Deployment

- **GitHub Repository**: [https://github.com/pimpleswara15/Aurelle-UI](https://github.com/pimpleswara15/Aurelle-UI)
- **Live Vercel Deployment**: `[Add live Vercel URL here after deployment]`

> **Note**: After deploying to your live domain, update the placeholder `og:image` and `twitter:image` URLs in `index.html` to match the production origin.

---

## Project Vision

**AURELLE — *"The Art of Timeless Luxury."***
Crafted to make visitors pause, inspect every facet, and experience fine jewellery as quiet, enduring art.

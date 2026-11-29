# LUMA — Architectural Lighting Storefront

> **Sculptural light for quiet spaces.**  
> A quiet-luxury Scandinavian e-commerce concept built with React, TypeScript, and Tailwind CSS — focused on editorial typography, tactile micro-interactions, and an interactive **Daylight / Evening Light** atmosphere.

**Live Demo:** [sqwer2017.github.io/LUMA](https://sqwer2017.github.io/LUMA/)

---

### Preview

| Daylight — Typology & Warm Milk Palette | Evening Light — Interactive Room Scene |
| :---: | :---: |
| ![LUMA Four Forms of Light](./docs/preview-categories.jpg) | ![LUMA Evening Hero](./docs/preview-hero-evening.jpg) |

| Product Detail — Live Kelvin Glow Studio | Editorial — Evening Pendant Simulation |
| :---: | :---: |
| ![LUMA Product Detail Evening](./docs/preview-pdp-evening.jpg) | ![LUMA Editorial Evening](./docs/preview-editorial-evening.jpg) |

---

### Highlights

- **Daylight & Evening Light System** — Starts in a serene warm-milk & graphite palette (`#FAF9F6`, `#F2EFE9`, `#1C1B1A`) with zero distracting accents. Switching to **Evening Light** smoothly transitions the entire storefront into deep warm plaster (`#151413`) and awakens a soft golden-amber glow (`#E8B968`).
- **Interactive Hero Room Scene** — Pixel-aligned Day/Evening Scandinavian interior where switching the theme (or clicking directly on the floor lamp) shifts the sky outside the windows into Nordic twilight and powers on the lamp with a live `2700K / 3000K / 4000K` light bloom.
- **Product Detail Lighting Studio** — Inspect every luminaire in **Day** or **Evening** mode with real-time color temperature simulation (`2700K Warm`, `3000K Soft`, `4000K Neutral`), tactile finish swatches with live SKU switching, multi-angle galleries, and smooth accordions.
- **URL-Synced Architectural Catalog** — Filter by category (`Table Lamps`, `Floor Lamps`, `Pendant Lights`, `Wall Sconces`), material (`Brass`, `Ceramic`, `Opal Glass`, `Oak`), and price sorting with persistent `useSearchParams` URL state, hover `+ Quick Add`, and Favorites.
- **Cart Drawer & Validated Checkout** — Slide-over cart persisted in `localStorage` with a live EU free-shipping progress bar (€350 threshold), working promo code (`NORDIC10` for `−10%`), and a clean checkout flow validated with `react-hook-form` + `zod` ending in an order confirmation screen (`#SLV-4821`).
- **Bilingual Localization (EN / RU)** — Instant switching between English (default) and Russian across all pages, filters, specs, and validation messages, with `tabular-nums` alignment on all prices and counters.

---

### Tech Stack

- **Frontend:** React 19, TypeScript, Vite, React Router v7
- **Styling & Motion:** Tailwind CSS v4, CSS custom properties, GPU-composited custom `cubic-bezier` transitions (`Cormorant Garamond` + `Inter`)
- **Forms & Validation:** `react-hook-form`, `zod`, `@hookform/resolvers`
- **Icons & Asset Pipeline:** `lucide-react`, `sharp` (automated transparent studio cutouts & image optimization)

---

### Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

> **Demo tips:** Press `⌘K` / `Ctrl+K` for instant search, toggle **Evening Light** in the header or Hero room, and try promo code **`NORDIC10`** in the Cart Drawer.

---

*Portfolio showcase project — no real payments or orders are processed.*

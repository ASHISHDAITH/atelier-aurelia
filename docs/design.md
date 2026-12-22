# Atelier Aurelia — Creative Direction & Visual Design System (`docs/design.md`)

**House:** Atelier Aurelia — *The House of Light*
**Creative Direction:** *The Obsidian Maison*
**Authoritative Specifications:** [`DESIGN.md`](../DESIGN.md) · [`docs/design-system.md`](design-system.md)

---

## 1. Visual Philosophy

Atelier Aurelia rejects template ecommerce clutter in favour of an editorial luxury presentation:

- **Obsidian, Carbon & Porcelain Ground Alternation:** Deep obsidian (`#090A0C`) and carbon (`#17191D`) sections establish jewel luminance, balanced against warm porcelain (`#F3F0E9`) archival galleries for relaxed specimen study.
- **Restrained Antique Champagne Accents (`#B49A70` / `#C7AD83`):** Gold and lustre tones remain architectural hairlines, plate badges, and interactive indicators rather than saturated fills. Accessibility contrast overrides (`#70552F` on light, `#C7AD83` on dark) enforce WCAG 2.2 AA readability.
- **Paired Editorial & Interface Typography:**
  - *Display Serif:* Local **Cormorant Garamond** for headings, italic emphasis, and house signatures.
  - *UI & Metadata Sans:* Local **Manrope** for optical navigation, specimen citations, filters, and accessibility landmarks.

---

## 2. Luxury Grid, Framing & Proportions

1. **Responsive Master Grid (`12 / 8 / 4` columns):** Full-bleed hero canvas paired with centered container max-width (`96rem`) and fluid viewport gutters (`3–4rem` desktop, `1.5–2rem` tablet, `1.125–1.375rem` mobile).
2. **Homepage Collection Paths (`EditorialHome`) & Discovery Index (`/collections`):**
   - **15 Unique Photographic Covers:** Every canonical category renders a dedicated `approved-editorial-use` photograph via `getCanonicalCollectionCoverAsset(slug)` (zero SVG placeholders, zero duplicate covers across cards).
   - **Vitrine Framing:** Subtle champagne-tint borders (`rgb(199 173 131 / 14%)`), inner optical hairline matte frame (`inset: 0.45rem`), and smooth `500ms cubic-bezier(0.22, 1, 0.36, 1)` focal scale (`1.03`).
3. **Collection Gallery Plates (`EditorialGallery` — `4:5` Vitrine Ratio):**
   - Desktop renders a 3-column architectural specimen grid (`grid-template-columns: repeat(3, minmax(0, 1fr))`), stepping cleanly to 2 columns on tablet (`<= 1099px`) and `381px–767px` mobile viewports, and collapsing to 1 column at `<= 380px`.
   - Focused initial render of `18` curated museum/editorial plates per category with an accessible *"Reveal full archive (N studies)"* toggle when larger.
4. **GPU Lighting, Micro-Precision & Motion (`MaisonEnhancementRuntime`):**
   - Sticky frosted obsidian navbar with hairline SVG dropdown chevrons, animated gold underlines, and a `1px` `--scroll-progress` reading horizon (`.scroll-horizon`).
   - Fine-pointer obsidian vitrine spotlight (`radial-gradient`), dual-ring `.editorial-pointer` loupe halo, CTA satin sweep, tabular numerals, and first-paint-safe below-the-fold scroll reveals (`CLS = 0`, full `prefers-reduced-motion: reduce` safety).

---

## 3. Reusable Component Architecture

- `components/layout/breadcrumbs.tsx` — Shared `Breadcrumb` landmark (`Home / Collections / ...`).
- `components/catalogue/collection-cover.tsx` — Canonical collection hero with dark photographic scrim, responsive focal coordinates (`--collection-image-position-desktop`, `--collection-image-position-mobile`), and `preload` LCP optimization.
- `components/catalogue/editorial-gallery.tsx` — Reusable `4:5` vitrine plate grid shared across `/collections/[slug]` and `/discover/[dimension]/[slug]`.
- `components/catalogue/related-collections.tsx` — Peer collection navigation strip.
- `components/discovery/product-discovery.tsx` — Verified SKU discovery seam (`verifiedProducts = []` preserved with honest editorial status framing).

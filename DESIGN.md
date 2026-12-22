# Atelier Aurelia — Authoritative Design System Specification (`DESIGN.md`)

**Maison:** Atelier Aurelia — *The House of Light*
**Creative Direction:** *The Obsidian Maison*
**Target Standard:** International *Haute Joaillerie* Editorial Architecture (`WCAG 2.2 AA`, Zero-CLS, Zero-AI-Slop)
**Token & Governance References:** [`docs/design-system.md`](docs/design-system.md) · [`docs/design.md`](docs/design.md) · [`docs/quality-gates.md`](docs/quality-gates.md)

---

## 1. Visual Philosophy & Anti-Slop Doctrine

Inspired by restrained luxury house craftsmanship (*Cartier, Van Cleef & Arpels, Boucheron*) and engineering taste systems (*Impeccable, Hallmark, awesome-design-md*):

1. **No Generic AI Patterns:** Zero rainbow/purple-blue gradients, zero pill-badge soup, zero nested cards inside cards, zero heavy blur dropshadows over white boxes, zero fabricated product specs, and zero placeholder geometric SVGs.
2. **Dark Specimen Stage, Porcelain Archive Contrast:** Dark nocturnal grounds (`#090A0C` Black Onyx, `#17191D` Carbon) frame luminous jewellery photography; warm Porcelain (`#F3F0E9`) acts as an archival light room for long-form specimen galleries.
3. **Architectural Hairlines Over Heavy Chrome:** Cards and section boundaries use `1px` inset and outer antique-champagne hairlines (`#B49A70` / `rgb(199 173 131 / 20%)`) rather than drop-shadow boxes.
4. **Honest Commercial Restraint:** Editorial photography never masquerades as verified SKU inventory (`verifiedProducts = []`, `publishedProductSlugs = []` remain explicitly gated).

---

## 2. Authoritative Colour Palette

| Token | Hex | Contrast Pairing & Role |
|---|---|---|
| `--color-onyx` | `#090A0C` | Primary hero ground, announcement band, closing borders |
| `--color-carbon` | `#17191D` | Secondary dark surfaces, frosted glass navigation bar |
| `--color-graphite` | `#272A30` | Elevated specimen panels and dark collection cards |
| `--color-porcelain` | `#F3F0E9` | Light editorial galleries and high-contrast typography on dark |
| `--color-champagne` | `#B49A70` | Hairlines, subtle emblems, focused optical rules |
| `--color-champagne-on-dark` | `#C7AD83` | `>= 7:1` readable champagne accent text on dark grounds |
| `--color-champagne-readable` | `#70552F` | `>= 6.1:1` readable antique gold accent on Porcelain |
| `--color-platinum` | `#B7BDC5` | Secondary captions, specimen provenance citations |
| `--color-bordeaux` | `#40232D` | Restrained dark luxury interactive hover state |

---

## 3. Typography & Optical Rules

- **Display Serif (`--font-editorial`):** Local *Cormorant Garamond* (`300–700`), `letter-spacing: -0.03em`, tight editorial leading (`0.96–1.05`), italic emphasis tinted in Antique Champagne (`<em>`). Applied with `text-wrap: balance`.
- **Interface & Provenance Sans (`--font-interface`):** Local *Manrope* (`200–800`), tracked uppercase labels (`0.11em–0.22em`), tabular numerals (`font-variant-numeric: tabular-nums`) on all vitrine indices (`01..15`) and tray counters (`0/6`).

---

## 4. Signature Lighting, Surface & Motion Choreography

1. **Frosted Nocturnal Sticky Header + Champagne Reading Horizon:** `1px` scroll-linked progress hairline (`scaleX(0..1)`) anchored cleanly along the bottom border of `.site-header`.
2. **Obsidian Vitrine Spotlight (Aceternity-Inspired Restraint):** Pointer-tracked `radial-gradient` champagne sheen (`rgb(199 173 131 / 12%)`) glides smoothly across hovered obsidian cards (`--mx`, `--my`) on fine-pointer desktops only.
3. **Micro-Precision Ink & Chevron Controls (Skiper-Inspired):** Center-origin champagne underline transitions, hairline `9px` SVG rotation chevrons, loupe `.editorial-pointer` rings on showcase links, and satin CTA sweep on primary actions.
4. **First-Paint Safe Scroll Choreography (Animmaster-Inspired):** Above-the-fold hero and visible content render immediately (`opacity: 1`, `CLS = 0`). Below-the-fold sections glide cleanly via GPU `transform`/`opacity` (`680ms cubic-bezier(0.22, 1, 0.36, 1)`) when entering the viewport, and all motion short-circuits instantly under `prefers-reduced-motion: reduce`.

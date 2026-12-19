# Design System — The House of Light

The values below combine historical references from the recovery records with new reconstruction decisions. New values are explicitly marked.

## Recovered palette references

The values in this table are the earlier recovery references. They are historical inputs, not the active Phase 18A palette below.

| Token | Value | Source |
| --- | --- | --- |
| Warm Ivory | `#EDE7DC` | Historical reference |
| Parchment | `#D8CCBA` | Historical reference |
| Espresso | `#2A211C` | Historical reference |
| Aged Champagne | `#B49A70` | Historical reference |
| Forest | `#263C32` | New reconstruction value |
| Oxblood | `#542D35` | New reconstruction value |
| Midnight | `#1B242D` | New reconstruction value |

## Active visual expression — Phase 19: Master Visual Identity & Obsidian Maison System

Phase 19 unifies the entire site (`app/globals.css`, `app/phase18f-homepage.css`, `components/catalogue/met-heritage-archive.tsx`) under one authoritative `:root` token set, typography scale, 4px spacing system, and 12/8/4 reference grid. Duplicate palette/override blocks in `app/phase18a.css` and `app/phase18d.css` were consolidated without changing stylesheet import order.

### Colour Tokens (`app/globals.css`)

| Colour | Hex | Authoritative Token | Use |
| --- | --- | --- | --- |
| Black Onyx | `#090A0C` | `--color-onyx` | Hero base, announcement bar, Maison footer |
| Carbon | `#17191D` | `--color-carbon` | Header, breadcrumb band, dark editorial surfaces |
| Graphite | `#272A30` | `--color-graphite` | Secondary dark panels, holding art, feature bands |
| Porcelain | `#F3F0E9` | `--color-porcelain` | Light editorial grounds and dark-surface text |
| Antique Champagne | `#B49A70` | `--color-champagne` | Hairline rules, focus rings, monogram frames |
| Platinum Mist | `#B7BDC5` | `--color-platinum` | Secondary copy on dark surfaces |
| Deep Bordeaux | `#40232D` | `--color-bordeaux` | Restrained dark surface depth & closing section glow |

Semantic aliases (`--color-text-primary`, `--color-text-secondary`, `--color-border-subtle`, `--color-focus`, `--color-champagne-on-dark`, `--color-champagne-on-light`, `--color-champagne-readable`) and legacy compatibility aliases resolve from this single `:root` table.

### Reference Grid & Spacing

- **4px Spacing Scale:** `--space-1` (`4px`) through `--space-32` (`128px`).
- **Desktop (`>= 1200px`):** `--grid-columns: 12`, `--content-width: 96rem`, `--page-gutter: clamp(3rem, 4vw, 4rem)` (`48–64px`), `--grid-gap: clamp(1.5rem, 2vw, 2rem)` (`24–32px`).
- **Tablet (`768px–1199px`):** `--grid-columns: 8`, gutters `clamp(1.5rem, 3.2vw, 2rem)` (`24–32px`), column gap `clamp(1.25rem, 2.2vw, 1.5rem)` (`20–24px`).
- **Mobile (`<= 767px`):** `--grid-columns: 4`, gutters `clamp(1.125rem, 4.8vw, 1.375rem)` (`18–22px`), column gap `clamp(0.75rem, 3.2vw, 1rem)` (`12–16px`).
- `.section-wrap`, `.header-inner`, `.footer-inner`, `.collection-hero-copy`, `.met-archive-inner`, and `.editorial-grid` share `--content-width` and `--page-gutter`.

### Component & Presentation Rules

- **Header:** Sticky Carbon navigation (`header-inner`) with desktop mega-panels, search trigger, Selection badge (`0/6`), and modal mobile menu (`>= 0.72rem` labels).
- **Breadcrumbs:** Full-bleed Carbon backdrop strip (`.breadcrumbs`) with Porcelain links and accessible dark-surface champagne current item.
- **Footer:** Unified 4-column Black Onyx Maison signature (`Atelier Aurelia`, `Jewellery Collections`, `Discover`, `Precious Materials`) on both `/` and all subpages.
- **Met Heritage Archive:** Rendered via scoped global `.met-archive*` classes in `app/globals.css` (because `next.config.ts` processes `*.css` through `@tailwindcss/turbopack`) in a 3/2/1 responsive grid with `object-fit: contain`.
- **Browser QA (Phase 19):** Audited via headless Chrome across `1920×1080`, `1440×900`, `1280×800`, `1024×768`, `919×903`, `390×844`, and `360×800` on `/` plus 10 key subpages (`0px` horizontal overflow, verified closing-section and footer proportions, interactive dialogs verified). See `docs/phase19/phase19-completion-report.md`.

## Historical visual expression — Phase 18D: The Obsidian Maison

The current implementation uses Black Onyx and Carbon for the shell and dark editorial surfaces, Graphite for secondary panels, Porcelain for selected editorial sections, Antique Champagne for fine details, Platinum Mist for secondary dark-surface text, and Deep Bordeaux as a restrained accent. Green is no longer part of the active palette. The previous Phase 18A palette remains documented below as historical context.

| Token | Value | Use |
| --- | --- | --- |
| Black Onyx | `#090A0C` | Hero, announcement and footer |
| Carbon | `#17191D` | Header, Salon and dark editorial surfaces |
| Graphite | `#272A30` | Secondary panels and holding artwork |
| Porcelain | `#F3F0E9` | Light page surface and editorial interludes |
| Antique Champagne | `#B49A70` | Fine rules and restrained highlights |
| Platinum Mist | `#B7BDC5` | Secondary information on dark surfaces |
| Deep Bordeaux | `#40232D` | Limited Salon and focus detail |

Compatibility CSS variables retain component contracts and resolve to the Phase 19 authoritative values. See `phase18d/colour-system.md` and `docs/phase19/phase19-completion-report.md`.

## Historical visual expression — Phase 18A: Dark House, Golden Light

During Phase 18A, the design used dark surfaces as the dominant frame, warm ivory for selected image-led stories, and champagne for restrained highlights. This table is historical, not the active palette.

| Token | Value | Use |
| --- | --- | --- |
| Obsidian | `#11100F` | Main dark bands, hero base and footer |
| Espresso | `#211C18` | Navigation and editorial dark surfaces |
| Graphite | `#292A27` | Secondary dark surfaces |
| Warm Ivory | `#F0E9DD` | Light editorial sections and light-on-dark text |
| Champagne | `#B79A72` | Restrained accent and ornamental details |
| Deep Forest | `#24382F` | Private Salon and Current Edit feature |
| Muted Stone | `#A79D90` | Quiet surface and neutral treatment |
| Oxblood | `#4A3036` | Light-surface focus and restrained text accent |

Text roles use warm ivory on dark surfaces and espresso on warm ivory. Supporting text uses `#C8BFB2` on dark and `#554C43` on warm ivory. Focus uses oxblood on light surfaces and `#D1B47C` on dark. Calculated contrast ratios for these token pairs are documented in `phase18a/new-colour-system.md`; browser rendering and focus visibility still require manual confirmation.

The CSS variables in `app/globals.css` also define muted text, separators, focus colour, spacing, container widths, and motion durations. Tailwind CSS 4 `@theme inline` maps the palette and font families to utility tokens.

## Typography

- **Editorial display:** Cormorant Garamond, weights 400/500/600.
- **Interface and body:** Manrope, weights 400/500/600.
- Both families are locally bundled Latin variable WOFF2 files loaded with `next/font/local`: Cormorant Garamond (`300–700`) and Manrope (`200–800`). The design uses the existing 400/500/600 weights. Their CSS variable names, font-size hierarchy, tracking, line heights and responsive type rules are unchanged; production builds and visitors do not need Google Fonts access.
- The font files and SIL Open Font License 1.1 attribution are in `app/fonts/`. See `app/fonts/FONT-ATTRIBUTION.md` and `app/fonts/OFL-1.1.txt`.
- The historic Poppins, Space Grotesk, and Montserrat references remain unselected.

## Layout and interaction

- Fluid page gutters and section spacing use CSS `clamp()` values.
- Text and content align to `--content-width: 96rem` (`1536px`) with 12/8/4 desktop/tablet/mobile grid columns and fluid `clamp()` gutters; verified in headless Chrome across `360`, `390`, `919`, `1024`, `1280`, `1440`, and `1920px`.
- Motion is restrained, and all transitions/scroll behavior honor `prefers-reduced-motion`.
- Keyboard focus uses a visible outline; the mobile menu uses the native modal dialog focus model.
- Phase 4C selection uses the same ivory surface, espresso type, champagne separators and editorial serif headings. Its native modal tray closes on Escape, returns focus to its trigger and announces add/remove/full states through a polite live region. Comparison is a labelled, horizontally scrollable semantic table with a sticky row-label column; horizontal scrolling stays inside the table region.

## Imagery

Use original aspect ratios and editorial framing. Avoid grids/storyboards as hero imagery. The five copied JPEGs are small preview selections; the selected local video is used only as editorial motion. Source asset rights, model release, and product facts remain unverified. The homepage makes no product or certification claims.

## Phase 2 collection surfaces

Collection landings use the same editorial display type, warm paper palette, generous gutters and a dark photographic hero. Visual reference cards use one consistent grid with an explicit concept ID and fact caveat. Facet labels use appearance terms and do not read as verified materials. Filter controls remain native keyboard-operable selects and compose across audience, form, metal appearance, stone appearance and occasion. Film sections are dark to distinguish moving image from the collection grid; non-hero videos keep native browser controls and do not preload.

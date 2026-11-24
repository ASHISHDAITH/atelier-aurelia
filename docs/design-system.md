# Design System — The House of Light

The values below combine historical references from the recovery records with new reconstruction decisions. New values are explicitly marked.

## Colour tokens

| Token | Value | Source |
| --- | --- | --- |
| Warm Ivory | `#EDE7DC` | Historical reference |
| Parchment | `#D8CCBA` | Historical reference |
| Espresso | `#2A211C` | Historical reference |
| Aged Champagne | `#B49A70` | Historical reference |
| Forest | `#263C32` | New reconstruction value |
| Oxblood | `#542D35` | New reconstruction value |
| Midnight | `#1B242D` | New reconstruction value |

The CSS variables in `app/globals.css` also define muted text, separators, focus colour, spacing, container widths, and motion durations. Tailwind CSS 4 `@theme inline` maps the palette and font families to utility tokens.

## Typography

- **Editorial display:** Cormorant Garamond, weights 400/500/600.
- **Interface and body:** Manrope, weights 400/500/600.
- Both families are locally bundled Latin variable WOFF2 files loaded with `next/font/local`: Cormorant Garamond (`300–700`) and Manrope (`200–800`). The design uses the existing 400/500/600 weights. Their CSS variable names, font-size hierarchy, tracking, line heights and responsive type rules are unchanged; production builds and visitors do not need Google Fonts access.
- The font files and SIL Open Font License 1.1 attribution are in `app/fonts/`. See `app/fonts/FONT-ATTRIBUTION.md` and `app/fonts/OFL-1.1.txt`.
- The historic Poppins, Space Grotesk, and Montserrat references remain unselected.

## Layout and interaction

- Fluid page gutters and section spacing use CSS `clamp()` values.
- Text and content are held within a 84rem base width, widening to 90rem on large displays.
- Responsive layout transitions occur at 1023px, 767px, 390px, and 1600px; browser QA checks include the requested 360, 390, 430, 768, 1280, 1440, and 1920px widths.
- Motion is restrained, and all transitions/scroll behavior honor `prefers-reduced-motion`.
- Keyboard focus uses a visible outline; the mobile menu uses the native modal dialog focus model.
- Phase 4C selection uses the same ivory surface, espresso type, champagne separators and editorial serif headings. Its native modal tray closes on Escape, returns focus to its trigger and announces add/remove/full states through a polite live region. Comparison is a labelled, horizontally scrollable semantic table with a sticky row-label column; horizontal scrolling stays inside the table region.

## Imagery

Use original aspect ratios and editorial framing. Avoid grids/storyboards as hero imagery. The five copied JPEGs are small preview selections; the selected local video is used only as editorial motion. Source asset rights, model release, and product facts remain unverified. The homepage makes no product or certification claims.

## Phase 2 collection surfaces

Collection landings use the same editorial display type, warm paper palette, generous gutters and a dark photographic hero. Visual reference cards use one consistent grid with an explicit concept ID and fact caveat. Facet labels use appearance terms and do not read as verified materials. Filter controls remain native keyboard-operable selects and compose across audience, form, metal appearance, stone appearance and occasion. Film sections are dark to distinguish moving image from the collection grid; non-hero videos keep native browser controls and do not preload.

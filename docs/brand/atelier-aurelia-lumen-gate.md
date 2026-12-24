# Archived identity — Atelier Aurelia / Lumen Gate

> Historical identity notes only. This mark is superseded and is not used in the current AELORAN website identity. Retained for project history.

## Direction

**Working mark name:** Lumen Gate  
**Brand line:** The House of Light  
**Positioning:** Contemporary high jewellery, expressed through architectural restraint and precise craft.

The symbol is built from two offset, folded planes. The narrow negative-space seam between them is the light passing through an aperture. The silhouette is intentionally architectural rather than illustrative.

The mark does not use an initial, monogram, flower, literal diamond, crown or sparkle. It is intended to work as a standalone signature before it is paired with the wordmark.

## Identity components

- **Primary signature:** Lumen Gate symbol + ATELIER AURELIA wordmark + THE HOUSE OF LIGHT descriptor.
- **Standalone symbol:** Use the emblem by itself for favicons, compact navigation, stamps and selection empty states.
- **Wordmark:** The existing locally hosted Cormorant Garamond display face, set in uppercase with measured tracking.
- **Descriptor:** The existing locally hosted Manrope interface face, uppercase and smaller than the wordmark.

No external font dependency is introduced.

## Colour

| Token | Hex | Use |
| --- | --- | --- |
| Obsidian | `#11100E` | Primary dark ground |
| Champagne metal | `#C9A66D` | Primary emblem |
| Warm ivory | `#F1E3C5` | Light-plane highlight / reversed use |
| Porcelain | `#F3F0E9` | Wordmark on dark grounds |

The emblem is constructed from flat fills and opacity differences. It must remain recognisable in a single solid colour for engraving, embossing and foil stamping.

## Proportion and placement

- Keep the symbol's aspect ratio; never stretch it.
- Preserve clear space around the symbol of at least one quarter of its full width.
- Use the symbol at 20px or larger in interface contexts where detail must remain clear.
- The favicon is a simplified 64 × 64 SVG with an obsidian ground and the same core silhouette.
- Do not add a coin, circle, shield or ornamental border around the symbol.
- Keep the wordmark and descriptor as separate text in the website header so they remain sharp, selectable and accessible.

## Approved treatments

- Champagne symbol on obsidian.
- Porcelain or dark-carbon symbol on a plain contrasting ground.
- One-colour production artwork for engraving and embossing.

## Avoid

- Reintroducing an A letterform or any initials into the symbol.
- Adding a literal diamond outline, petals, starbursts, crowns or generic jewellery clip-art.
- Bevels, glows, drop shadows, raster textures or metallic gradients in the master mark.
- Tight cropping, perspective distortion or changing the relative spacing of the two planes.
- Using the favicon art as a large wordmark substitute.

## Research notes

The direction follows three practical lessons from published jewellery identity projects:

1. **Avoid category shorthand.** The Antara case study describes a crowded category where diamonds, sparkles, stars and generic gold serif treatments repeat across competitors. Lumen Gate instead uses an architectural aperture and a negative-space light seam. See [Antara Jewellery identity case study](https://yellowfishes.com/case-studies/antara-jewellery).
2. **Test the mark at both extremes.** The Divault Deluxe identity was developed to work from a small jewellery mark to packaging and shop signage. Lumen Gate is checked as a 16px favicon, a navigation symbol and a larger standalone mark. See [Divault Deluxe identity case study](https://wearehype.co.uk/work/divault-deluxe/).
3. **Build a system, not an isolated graphic.** Antara's published guidelines cover exclusion zones, minimum sizes, colour applications, placement and typographic hierarchy. This document sets those rules for the Atelier Aurelia signature. See the [Antara identity system](https://yellowfishes.com/case-studies/antara-jewellery).

These projects inform the evaluation criteria; the Lumen Gate symbol itself is an original direction for Atelier Aurelia.

## Implementation touchpoints

- `components/layout/brand-emblem.tsx`: shared web symbol.
- `public/brand/atelier-aurelia-lumen-gate.svg`: standalone one-colour vector master.
- `components/layout/site-header.tsx`: primary header lockup.
- `components/layout/site-footer.tsx`: footer lockup.
- `components/selection/selection-provider.tsx`: compact empty-state use.
- `app/icon.svg`: browser favicon.
- `app/globals.css`: emblem proportions and wordmark typography.

# Phase 18A — Active Colour System

**Direction:** Dark House, Golden Light  
**Typography:** existing local Cormorant Garamond (editorial display) and Manrope (interface/body), unchanged.

## Palette

| Token | Hex | Role |
| --- | --- | --- |
| Obsidian | `#11100F` | Hero base, dark feature bands, footer |
| Espresso | `#211C18` | Shared navigation and dark editorial surface |
| Graphite | `#292A27` | Alternate dark panel and collection surface |
| Warm Ivory | `#F0E9DD` | Light editorial surface and primary text on dark |
| Champagne | `#B79A72` | Restrained metallic accent |
| Deep Forest | `#24382F` | Private Salon and Current Edit feature |
| Muted Stone | `#A79D90` | Quiet neutral surface and image-less editorial treatment |
| Oxblood | `#4A3036` | Focus ring and limited accent on light surfaces |
| Light muted text | `#554C43` | Supporting text on warm ivory |
| Dark muted text | `#C8BFB2` | Supporting text on espresso/graphite |
| Focus on dark | `#D1B47C` | Keyboard focus against dark surfaces |

The intended balance is roughly 60% dark surfaces, 30% warm light surfaces and 10% accent. It guides page composition; it is not measured or enforced as a fixed ratio.

## Contrast calculations

Calculated from the listed sRGB tokens using the WCAG relative-luminance formula. These calculations do not replace a browser review of opacity, imagery, antialiasing, or focus visibility.

| Foreground | Background | Ratio |
| --- | --- | ---: |
| Warm Ivory `#F0E9DD` | Obsidian `#11100F` | 15.75:1 |
| Espresso `#211C18` | Warm Ivory `#F0E9DD` | 13.99:1 |
| Dark muted `#C8BFB2` | Espresso `#211C18` | 9.29:1 |
| Light muted `#554C43` | Warm Ivory `#F0E9DD` | 6.96:1 |
| Champagne `#B79A72` | Obsidian `#11100F` | 7.13:1 |
| Oxblood focus `#4A3036` | Warm Ivory `#F0E9DD` | 9.85:1 |
| Champagne focus `#D1B47C` | Espresso `#211C18` | 8.47:1 |
| Warm Ivory `#F0E9DD` | Deep Forest `#24382F` | 10.35:1 |

## Implementation

Tokens are centralized in `app/phase18a.css`, imported after the existing global stylesheet. The original recovery palette remains recorded as historical context in `docs/design-system.md`; this Phase 18A palette is the active presentation direction. There are no remote fonts or media, no dependency changes, and no new product or rights assertions.

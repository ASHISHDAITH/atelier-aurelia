# Phase 18A — Design Audit

**Audit date:** 2026-12-12  
**Evidence reviewed:** seven owner-supplied Edge screenshots and the 39.233-second screen recording captured 2026-12-12; existing home, collection, discovery, navigation and footer components. Screenshot copies are under `evidence/before/`.  
**Use limitation:** these are pre-refinement baseline images. They do not establish post-change acceptance, keyboard accessibility, clean console/network, video playback, or rights clearance.

## Findings and response

| Finding | Evidence | Refinement |
| --- | --- | --- |
| Parchment and pale beige dominate most of the visible journey. | Home introduction, collection directory, Maison and discovery screenshots. | Introduced the approved Dark House, Golden Light palette with obsidian/espresso bands, warm-ivory image stories, and restrained champagne/forest accents. |
| By Wearer and collection routes read as text directories. | `01-wearer-and-occasion-index.png`, `05-collection-discovery.png`. | Added image-led cards from existing collection and journey asset mappings. Unmapped paths keep an explicit neutral placeholder. |
| Home introduction and section transitions leave large, unstructured gaps. | `03-house-introduction.png` and the supplied screen recording. | Reduced introduction spacing, tightened its grid, and made light/dark section transitions deliberate. |
| The collection discovery heading wraps into a narrow stack and the directory lacks visual anchors. | `05-collection-discovery.png`. | Widened the heading treatment and converted existing collection links to an image-led three-column desktop directory. |
| The Maison and Private Salon have different visual weight and alignment. | `06-maison-section.png`, `07-private-salon-and-footer.png`. | Rebalanced the Maison split and kept the Salon as a distinct forest editorial chapter with more intentional alignment. |
| The header has two tall visual rows and the footer is crowded with small links. | `02-compact-header-reference.png`, `07-private-salon-and-footer.png`. | Reduced header height and grouped existing footer destinations into three labelled columns. |

## Constraints retained

- Cormorant Garamond and Manrope remain local and keep their existing roles.
- All navigation destinations, collection routes, discovery filters, Selection Tray, comparison behavior, and empty product states remain in place.
- Images are existing local editorial references. No source asset was added, changed, or declared commercially cleared.
- `verifiedProducts` remains empty. Product names, prices, stock, specifications and claims were not invented.
- Browser visual acceptance of the refined build remains pending; the baseline images are not before/after proof by themselves.

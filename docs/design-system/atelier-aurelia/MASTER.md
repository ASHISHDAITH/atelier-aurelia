# Atelier Aurelia — Master Design System

**Brand:** Atelier Aurelia  
**House line:** The House of Light  
**Status:** working design reference; does not override rights, release, product-verification, or publication gates.

## Design intent

Atelier Aurelia presents jewellery as a study of light, line, and form. The interface should feel like an editorial visit to a considered maison: image-led, quiet, tactile, and spacious. The portrait hero and Cormorant headline are the memorable moment; the controls and supporting text stay clear and restrained.

## Recovered palette references

The earlier colors below document recovery references. The current active colors are the approved Phase 18A visual expression, **Dark House, Golden Light**.

| Token | Hex | Use |
| --- | --- | --- |
| Warm Ivory | `#EDE7DC` | Primary paper surface and light text on dark imagery |
| Parchment | `#D8CCBA` | Image and quiet surface backing |
| Espresso | `#2A211C` | Primary text and dark navigation band |
| Aged Champagne | `#B49A70` | Restrained accent on dark surfaces |
| Readable Champagne | `#634C2B` | Champagne-derived text on light surfaces |
| Forest | `#263C32` | Salon section surface |
| Oxblood | `#542D35` | Secondary editorial accent and focus contexts |
| Midnight | `#1B242D` | Hero and cinematic media base |

## Active Phase 18A palette — Dark House, Golden Light

Use obsidian and espresso as the main surfaces, graphite as a supporting dark field, warm ivory for selected editorial image stories, and champagne as a restrained accent. Deep Forest remains reserved for the Private Salon and Current Edit feature. The approximate 60% dark, 30% light, 10% accent balance is a creative direction, not a rigid layout rule.

| Token | Hex | Role |
| --- | --- | --- |
| Obsidian | `#11100F` | Hero base, selected dark bands, footer |
| Espresso | `#211C18` | Shared header and dark editorial surfaces |
| Graphite | `#292A27` | Alternate dark panels |
| Warm Ivory | `#F0E9DD` | Light editorial surfaces and primary text on dark |
| Champagne | `#B79A72` | Fine details and restrained accents |
| Deep Forest | `#24382F` | Private Salon and Current Edit feature |
| Muted Stone | `#A79D90` | Neutral surface and mapped-image fallback |
| Oxblood | `#4A3036` | Focus ring on light surfaces |

Supporting text uses `#C8BFB2` on dark and `#554C43` on light. Focus uses `#D1B47C` on dark surfaces. Local Cormorant Garamond and Manrope roles, sizing and responsive type rules remain unchanged.

Use the CSS custom properties in `app/globals.css` as the implementation source of truth. Do not substitute approximate colors in individual components. Keep readable foreground tokens on light surfaces and lighter champagne on dark surfaces.

## Typography

- **Editorial display:** locally bundled Cormorant Garamond variable WOFF2 (`300–700`); current design generally uses 400–600.
- **Interface and body:** locally bundled Manrope variable WOFF2 (`200–800`); current design generally uses 400–600.
- **Fallbacks:** Georgia/serif for editorial display; Arial/sans-serif for interface text.
- Preserve local loading through `next/font/local`, the CSS font variables, established scale, tracking, line-height, and responsive sizing. Build must not depend on an external font service.
- Font licensing and attribution live under `app/fonts/`.

## Layout and responsive behavior

- Content is centered within the 84rem base width, expanding to 90rem on extra-wide screens.
- Page gutters and section rhythm remain fluid using CSS `clamp()` tokens; mobile uses a 1.25rem gutter.
- The desktop header balances a compact five-entry discovery navigation around the centered wordmark. The mobile menu groups destinations by wearer, occasion, expression, and The Current Edit while keeping collections, search, and Selection available.
- Hero and collection surfaces are image-led, with left-aligned copy anchored to the page gutter. Ensure flex/grid children can shrink and wrap inside the viewport; decorative labels must be bounded by both gutters.
- The High Jewellery landing uses a stronger left-to-middle shadow derived from the existing shared overlay color across its hero image, giving the large display title a quieter field beside the central composition. Other collection heroes retain the shared overlay.
- Collection cards use open grid layouts and light rules, not rounded dashboard cards. Product facts remain unavailable until verified records are approved.

## Imagery and rights

Preserve source aspect ratios and the existing editorial crop decisions. Recovered media, derivative crops, posters, and videos remain internal review references until documentary clearance is recorded. The Phase 12 register currently contains 30 `UNKNOWN` assets and 0 approvals. Do not infer product, creator, model, property, brand, or commercial-use facts from the image itself.

## Interaction and accessibility

- Use semantic links, buttons, headings, and native controls.
- Keep keyboard focus visible and preserve skip-link behavior.
- Respect `prefers-reduced-motion`; animation should clarify a user action and stay restrained.
- Mobile navigation and selection use native dialog behavior already implemented. Preserve Escape closing and focus return behavior.
- Maintain readable contrast and line lengths. Every small label must remain visible and must not be clipped at 320px and wider.

## Do not introduce without a new approved scope

Additional brand colors or fonts beyond the approved Phase 18A palette; invented inventory, product specifications, prices, certifications, services, or availability; new media assets; external font or media CDNs; checkout, authentication, backend, or customer data flows; decorative animation systems; or any change to historical rights status.

## Reference documents

- `docs/design-system.md` — original implementation tokens and layout guidance.
- `docs/benchmark-adaptation.md` — benchmark patterns and evidence cautions.
- `docs/design-refinement/visual-audit.md` — this refinement's audit, observed issues, and limits.
- `docs/design-refinement/implementation-report.md` — actual changes and verification results.
- `docs/design-refinement/phase13/` — Phase 13 source audit, design decisions, 3D recommendation, implementation and visual-verification status.
- `docs/phase16/` — wearer-, occasion-, expression- and Current Edit discovery architecture and verification boundaries.
- `docs/phase16/` — wearer-, occasion-, expression- and Current Edit discovery architecture and verification boundaries.
- `docs/phase12/clearance-summary.md` — current rights status and commercial-use blocker.

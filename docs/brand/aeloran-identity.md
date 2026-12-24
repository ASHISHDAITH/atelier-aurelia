# AELORAN — The House of Light

## Current website identity

**Brand name:** AELORAN  
**Descriptor:** THE HOUSE OF LIGHT  
**Positioning:** A contemporary fine-jewellery editorial maison, expressed through architectural restraint, careful proportion and the study of light.

## Signature

The current emblem is an asymmetric pair of sculpted planes. The open channel between them creates a measured aperture of negative space. Its outer silhouette suggests an abstract A-like proportion without using a literal initial.

The horizontal lockup is used in the website header and footer. The standalone emblem is used in compact contexts such as saved-selection empty states. The stacked lockup is for square or portrait applications, not the narrow website header.

## Colour palette

| Token | Hex | Use |
| --- | --- | --- |
| Deep Obsidian | `#090A0C` | Primary dark ground |
| Warm Porcelain | `#F3F0E9` | Wordmark and light surfaces |
| Champagne Gold | `#B49A70` | Emblem and foil |
| Graphite | `#272A30` | Secondary dark surface |
| Platinum | `#B7BDC5` | Secondary neutral |

## Website implementation

- `components/layout/brand-lockup.tsx`: shared website signature.
- `components/layout/brand-emblem.tsx`: scalable standalone emblem for interface use.
- `public/brand/aeloran/`: vector masters for symbol, foil and engraving applications.
- `app/icon.svg`: browser favicon.
- `app/layout.tsx`: browser title and social metadata.
- `components/home/editorial-home.tsx`: brand reference on the homepage.
- `components/layout/site-header.tsx` and `site-footer.tsx`: responsive website lockups.

The website lockup uses the custom emblem with selectable text, keeping the navigation clear and avoiding an extra image request for the logo. The supplied outlined primary and stacked vector masters remain the production artwork for print and packaging. No remote font dependency has been introduced.

## Production rules

- Keep the emblem's proportions and central aperture intact.
- Use the outlined master for packaging, certificates and print applications.
- Use the standalone symbol in interface contexts only where the negative-space opening remains legible.
- Use the engraving master only as a starting point for a jeweller's physical-size test at 2 mm, 3 mm and 5 mm.
- Use single-colour foil or engraving artwork without gradients, bevels, glows or raster effects.
- Check print contrast, clear space, material behaviour and minimum detail with each production supplier.

## Naming status

AELORAN is a provisional working name pending formal trademark and market clearance. Public website implementation does not establish trademark ownership or legal availability. Obtain professional clearance in India and every intended market, including wordmark and phonetic searches in Nice Class 14 and relevant retail/service classes, before commercial launch.

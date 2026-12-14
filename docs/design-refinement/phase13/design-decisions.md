# Phase 13 design decisions

## Direction

Keep the established House of Light identity: local Cormorant Garamond and Manrope, locked ivory/parchment/espresso/forest/oxblood/midnight/champagne palette, editorial negative space, restrained type scale, and truthful empty states. Any readability variants must derive from the existing champagne and ink colors rather than introduce a new brand hue.

### Approved change

The High Jewellery landing hero pairs bright central jewellery imagery with a two-line, left-aligned display title. Historical 1440×900 evidence shows the bright piece passing under the headline. Add a stronger left-to-middle shadow derived from the existing shared overlay color to that route only, using the existing overlay element. Keep the image, image mapping, text, type, min-height, responsive copy placement and palette tokens unchanged. The route receives a semantic CSS modifier so other collection heroes stay as they are.

This is a narrow composition adjustment rather than an image replacement or card/layout redesign. Browser rendering is still required to confirm the final balance.

### Deliberately unchanged

- Homepage portrait hero, selected-expression stagger and Maison/Private Salon sections: preserve their established visual hierarchy.
- Collection index: keep the text-only directory and its generous three-column editorial rhythm; no unverified photos are added.
- Collection templates: retain their shared grid, taxonomy, individual cover mappings, caveats, controls and native video presentation.
- Search/filters/sort, product references, quick dossier, product details/gallery/zoom, selection and comparison: preserve current behavior. verifiedProducts is empty, so real product presentations cannot be visually proven without invented data.
- Fonts, palette, component library, dependencies, imagery, product data, SKU facts, rights states, motion system and video behavior: no changes.

## Reference use

The catalog was used to assess whether external patterns or a 3D feature were appropriate. Madewill/3D-Jewelry-webgi, regard2462/Facette and mrachinskiy/jewelcraft carry distinct license and stack conditions; none of their code or creative assets was reused. The relevant project-specific conclusion is to wait for verified 3D assets and a strong product use case.

## Accessibility, motion and performance

Source review found a global reduced-motion override already setting smooth scrolling off and reducing animation/transition duration. Preserve that implementation; do not add redundant rules. Keep the existing semantic links, visible focus treatment, native dialog behavior, local images and existing loading decisions. This phase adds no JavaScript, interaction or network requests.


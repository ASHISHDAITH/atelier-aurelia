# Phase 16 — Collection Architecture

**Status:** Source implementation complete; browser verification and release gates remain open.  
**Creative direction:** THE HOUSE OF LIGHT.

## One catalogue, four editorial entry points

Phase 16 adds four controlled discovery dimensions over the existing catalogue without duplicating editorial asset records:

| Dimension | Route prefix | Source of membership |
| --- | --- | --- |
| Wearer | `/discover/wearer/[slug]` | Existing editorial audience tags, or an explicit unmapped state |
| Occasion | `/discover/occasion/[slug]` | Existing editorial occasion tags, or an explicit unmapped state |
| Expression | `/discover/expression/[slug]` | Reviewed, hand-curated visual reference IDs |
| Current Edit | `/discover/current-edit/[slug]` | Dated, hand-curated themes and reviewed asset IDs |

The controlled values, route records, relationships, filters, and validation live in `lib/collection-discovery.ts`. Existing jewellery collection routes and the existing product search flow remain separate and intact. Editorial cross-filters use only the current editorial tags and never imply product availability.

## Empty states and truth boundaries

Unmapped wearer, occasion, and trend combinations display an editorial empty state. Existing visual references remain labelled as internal/editorial imagery with fact and rights caveats. `verifiedProducts` remains empty. No SKUs, prices, stock, material composition, certification, age-suitability, service, delivery, or sales claims were added. The media-rights register was not changed; all 30 assets remain UNKNOWN.

## Navigation and layout

Desktop navigation now offers Collections, By Occasion, By Wearer, By Expression, and The Current Edit, with search and saved Selection retained. Mobile navigation groups links into those same four discovery paths and preserves all collections, search, and selection utilities. The collections index contains the four paths, an edition feature, an editorial-only cross-filter form, and the pre-existing collection routes.

## Route compatibility

New detail routes are statically generated from validated journey records. The `currentEdit` internal taxonomy dimension maps to the kebab-case public segment `current-edit`. Existing `/collections/[slug]` routes are unchanged, including the gifting redirect handled by the existing proxy/security configuration.

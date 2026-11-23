# Catalogue Taxonomy and Validation

## Current data boundary

`lib/catalogue.ts` is the single taxonomy and editorial concept source. `editorialAssets` are source-linked visual concepts, not product records. `verifiedProducts` is intentionally empty. Collection routes consume shared `collections` metadata and one reusable template. The media review record lives separately in `media-library.md`; inferred labels never become a live product claim.

## Audience and collection paths

- `/collections/women`, `/collections/men`, `/collections/kids`
- `/collections/gifts`
- `/collections/diamond`, `/collections/emerald`, `/collections/ruby`, `/collections/sapphire`, `/collections/pearls`
- `/collections/precious-metals`, `/collections/high-jewellery`, `/collections/maison`
- `/#private-salon`

Audience is separate from material and jewellery form. A person styled in a photograph is not proof that a product is exclusive to that audience. Children’s editorial scope stays narrow: one baby-bangle still-life and an heirloom-named film whose sampled frames show jewellery on marble, not a child wearing it.

## Composable visual facets

The shared collection grid composes filters across audience, form, metal appearance, stone appearance and editorial occasion. Every facet comes from the same editorial asset records and may be combined. These labels are deliberately expressed as appearance or editorial themes. “White-metal appearance” does not mean silver, platinum or a particular alloy; platinum has no verified assets. Diamond, emerald, ruby, sapphire and pearl appearance remain unverified visual categories. Occasion is editorial context and does not imply product suitability.

The 2026 benchmark reference recommends audience and product-type distinctions, separate material and stone facets, and gift/occasion paths. It is supplied research, not a live audit. See `benchmark-adaptation.md`.

## Product identifiers and SKU convention

No SKU or product ID is assigned in Phase 2. Once genuine catalogue records and source-of-truth ownership exist, use a stable opaque product ID (UUID or assigned master-data ID) and a readable, immutable SKU shaped as:

`AA-{AUD}-{TYPE}-{00001}`

Allowed audience codes: `WOM`, `MEN`, `KID`, `UNI`. Allowed type codes: `NEC`, `RIN`, `BRA`, `EAR`, `BAN`, `PEN`, `SET`. Sequence numbers are unique, never recycled, and do not encode gem, metal, price, stock or year. Gifting and high-jewellery are collection memberships, not audience or product-type codes. Allocate SKUs from the approved inventory system; never fabricate them in editorial data.

## Future verified product schema

Before a record can be listed as a product, require: stable `productId`; SKU; approved public name; lifecycle status; audience classification; item type; verified metal and purity where applicable; verified gemstones and graded specifications where applicable; dimensions/size data; price and currency only if approved for display; availability state from the operational source; media relationships with rights/release/source records; factual SEO title/description; and a provenance/source record. Optional details should be absent rather than guessed. All values need an owner and evidence reference. A hero/storyboard/collection board is not product imagery.

`VerifiedProduct`, `ProductEvidence` and `ProductMediaRelationship` in `lib/catalogue.ts` define the future TypeScript record, evidence and asset-link shapes. `validateVerifiedProduct` checks required core fields, SKU format, money representation, and evidence/rights requirements before an active status. A public price may be explicitly null until one is approved. Add gemstone grade/carat/certification validation only against authoritative certificates; add metal purity validation only against an assay or product master. No current editorial asset is linked as a product asset.

## SEO and route metadata

Each editorial collection has a stable route, distinct title and description, with no false claims of stock or verified materials. Metadata does not use product structured data. The reserved `.example` metadata origin must be replaced with a verified production domain before publication.

## Validation rules

- Product catalogs must be explicit, versioned records; filenames and placement CSVs are never a catalog feed.
- An asset may join a future product only through a stable asset ID and owner-approved mapping with rights, release and source evidence.
- Images tagged as generated boards or storyboards stay internal-reference-only; exact duplicates remain retained but are not shown twice.
- App media copies must be byte-identical to their identified source. Dimensions and SHA-256 are checked against Phase 0 records.
- No price, stock, add-to-cart, certification, purity, gemstone grade or service claim may appear without a verified source.

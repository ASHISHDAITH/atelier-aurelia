# Phase 16 — Design Decisions

- Kept the palette, local Cormorant Garamond and Manrope fonts, and House of Light editorial voice.
- Replaced the long desktop navigation with five short editorial entry points and retained search and Selection. Mobile uses the matching four groups; existing collections, search, and Selection stay available through the utility row and collection index.
- Built the collection index as open ruled lists with grouped occasions, a dark Current Edit feature, and varied sections rather than repeating a tile grid.
- Detail pages have an editorial title, context, a visual-reference gallery where mappings exist, empty states where they do not, related existing collections, and onward discovery links.
- Filters apply conjunctively to current editorial references only. Unsupported values are discarded; unmatched combinations explain the empty result.
- Taxonomy lives outside the verified product schema. Curated asset IDs reference existing records and do not duplicate them.
- The Current Edit is dated and source-linked. Trends are not represented as bestsellers or Atelier customer demand.
- No third-party media, dependencies, animations, product facts, or rights-state changes were introduced.

Browser-specific visual acceptance is not claimed by these source-level decisions. See `visual-verification-report.md`.

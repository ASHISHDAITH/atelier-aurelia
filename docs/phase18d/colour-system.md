# Phase 18D colour system

**Active direction:** The Obsidian Maison. Typography remains the existing local Cormorant Garamond and Manrope.

| Token | Hex | Role |
| --- | --- | --- |
| Black Onyx | `#090A0C` | Hero base, announcement, deepest bands and footer |
| Carbon | `#17191D` | Header, Salon and dark editorial fields |
| Graphite | `#272A30` | Secondary dark panels and abstract holding artwork |
| Porcelain | `#F3F0E9` | Main page paper and selected editorial interludes |
| Antique Champagne | `#B49A70` | Fine rules, small markers and restrained highlights |
| Platinum Mist | `#B7BDC5` | Secondary text and linework on dark surfaces |
| Deep Bordeaux | `#40232D` | Small Salon detail and focus accent only |

Active compatibility variables (`--warm-ivory`, `--espresso`, `--midnight`, `--aged-champagne`, `--oxblood`) resolve to these values so existing component styling remains stable. No green token remains in the active app CSS. Historical Phase 18A color records stay in their original phase report as historical documentation; this page records the current direction.

The section rhythm is deliberate: dark shell and hero; dark House of Light; Porcelain selected expressions; dark collection atlas; Porcelain Maison; Carbon Salon; Onyx footer. No section receives an arbitrary background. Existing local font assets and type scales are preserved.

Contrast and focus appearance still need a rendered browser check. The `--aged-champagne-readable` value is a darker text-ready accent; Antique Champagne is used for larger accents and lines, not assumed to meet small-text contrast on Porcelain.

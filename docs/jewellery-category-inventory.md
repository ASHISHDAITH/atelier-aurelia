# Atelier Aurelia — Canonical Jewellery Category Media Inventory

**Generated Against:** `lib/catalogue.ts` + `lib/free-editorial-media.ts`
**Validation Script:** `node scripts/validate-category-media.mjs` (`npm.cmd run validate:category-media`)
**Catalog Guardrail:** `verifiedProducts = []`, `publishedProductSlugs = []` (editorial showcase only; no inventory/SKU claims).

| # | Canonical Slug | Route | Cover Asset ID | Distinct Verified Images | Primary Visual Focus |
|---:|---|---|---|---:|---|
| 1 | `women` | `/collections/women` | `OEI-0063` | **38** | Pearl parure, statement earrings, cascades & fine-jewellery studies |
| 2 | `men` | `/collections/men` | `OEI-0081` | **18** | Engraved silver torque, signets, sculpted cuffs & architectural neckwear |
| 3 | `kids` | `/collections/kids` | `OEI-0097` | **17** | Enamelled botanical and miniature keepsake studies (still-life only) |
| 4 | `gifts` | `/collections/gifts` | `FEI-0035` | **18** | Jewelled keepsake cases, crystal pendants, lockets & ribboned boxes |
| 5 | `diamond` | `/collections/diamond` | `OEI-0037` | **19** | Belle Époque diamond bow brooch, faceted rings & platinum-set studies |
| 6 | `emerald` | `/collections/emerald` | `FEI-0042` | **21** | Emerald-and-diamond ring editorial study on reflective black; not a verified product specification |
| 7 | `ruby` | `/collections/ruby` | `OEI-0052` | **19** | Crimson eternity bands, rosette studs, cabochons & filigree crescents |
| 8 | `sapphire` | `/collections/sapphire` | `OEI-0093` | **18** | Ultramarine enamel, blue-set rings, lapis pendants & white-metal studies |
| 9 | `pearls` | `/collections/pearls` | `OEI-0064` | **21** | Pearl-drop chandelier earrings, seed-pearl parures, baroque hoops & strands |
| 10 | `precious-metals` | `/collections/precious-metals` | `OEI-0084` | **24** | Sculpted gold bangles, granulated chains, chased bands & hammered forms (platinum excluded) |
| 11 | `high-jewellery` | `/collections/high-jewellery` | `OEI-0036` | **20** | Openwork botanical collar brooches, multi-stone forms & crystal studies |
| 12 | `maison` | `/collections/maison` | `OEI-0096` | **18** (+17 `MET-*`) | House Heritage archive: granulated gold, fibulae, Fabergé objects & Met CC0 archive |
| 13 | `jewellery` | `/collections/jewellery` | `OEI-0032` | **132** | Complete cross-archive gallery index (progressive 18-item default + expand) |
| 14 | `silver` | `/collections/silver` | `OEI-0105` | **22** | Architectural silver cuffs, sterling signets, woven bracelets & filigree pins |
| 15 | `platinum` | `/collections/platinum` | `OEI-0101` | **19** | Platinum filigree and rose-cut diamond studies, crystal & cool white-metal forms |

**Verification Result:** `PASS — All 15 canonical categories have >= 15 distinct local verified images and unique raster covers.`

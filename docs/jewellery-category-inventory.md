# Atelier Aurelia — Canonical Jewellery Category Media Inventory

**Generated Against:** `lib/catalogue.ts` + `lib/free-editorial-media.ts`
**Validation Script:** `node scripts/validate-category-media.mjs` (`npm.cmd run validate:category-media`)
**Catalog Guardrail:** `verifiedProducts = []`, `publishedProductSlugs = []` (editorial showcase only; no inventory/SKU claims).

| # | Canonical Slug | Route | Cover Asset ID | Distinct Verified Images | Primary Visual Focus |
|---:|---|---|---|---:|---|
| 1 | `women` | `/collections/women` | `FEI-0039` | **38** | Fine rings, parures, cascades, filigree pendants & on-stone studies |
| 2 | `men` | `/collections/men` | `OEI-0002` | **18** | Signets, brushed bands, sculpted cuffs, torque collars & heavy silver links |
| 3 | `kids` | `/collections/kids` | `OEI-0075` | **17** | Miniature enamelled keepsakes, pearl droplets & botanical charms (still-life only) |
| 4 | `gifts` | `/collections/gifts` | `FEI-0035` | **18** | Jewelled keepsake cases, crystal pendants, lockets & ribboned boxes |
| 5 | `diamond` | `/collections/diamond` | `FEI-0026` | **19** | Faceted diamond rings, Belle Époque brooches, lattice bracelet & Fabergé pieces |
| 6 | `emerald` | `/collections/emerald` | `OEI-0054` | **20** | Vivid emerald solitaires, carved jadeite medallions & green enamel settings |
| 7 | `ruby` | `/collections/ruby` | `OEI-0005` | **19** | Crimson cabochons, rosette studs, garnet/ruby eternity bands & filigree crescents |
| 8 | `sapphire` | `/collections/sapphire` | `OEI-0008` | **18** | Blue sapphire halos, ultramarine lapis pendants, white sapphires & étui clasps |
| 9 | `pearls` | `/collections/pearls` | `FEI-0018` | **21** | Graduated pearl drops, seed-pearl parure suite, baroque hoops & beaded strands |
| 10 | `precious-metals` | `/collections/precious-metals` | `FEI-0031` | **24** | Chased & fluted 14k/warm gold bands, granulated chains & hammered bangles (platinum excluded) |
| 11 | `high-jewellery` | `/collections/high-jewellery` | `FEI-0014` | **20** | Museum haute joaillerie brooches, crystal studies, multi-stone collars & watches |
| 12 | `maison` | `/collections/maison` | `OEI-0007` | **18** (+17 `MET-*`) | House Heritage archive: granulated gold, fibulae, Fabergé objects & Met CC0 archive |
| 13 | `jewellery` | `/collections/jewellery` | `FEI-0022` | **132** | Complete cross-archive gallery index (progressive 18-item default + expand) |
| 14 | `silver` | `/collections/silver` | `FEI-0023` | **22** | Sterling signets, engraved cuffs, woven bracelets, niello links & filigree pins |
| 15 | `platinum` | `/collections/platinum` | `OEI-0009` | **19** | Platinum filigree (`2009.361`, `2009.360`, `2018.226`), crystal & cool white-metal studies |

**Verification Result:** `PASS — All 15 canonical categories have >= 15 distinct local verified images and unique raster covers.`

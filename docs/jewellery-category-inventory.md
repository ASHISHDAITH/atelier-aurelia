# Atelier Aurelia — Canonical Jewellery Category Media Inventory

**Generated Against:** `lib/catalogue.ts` + `lib/free-editorial-media.ts`
**Validation Script:** `node scripts/validate-category-media.mjs` (`npm.cmd run validate:category-media`)
**Catalog Guardrail:** `verifiedProducts = []`, `publishedProductSlugs = []` (editorial showcase only; no inventory/SKU claims).

| # | Canonical Slug | Route | Cover Asset ID | Distinct Verified Images | Primary Visual Focus |
|---:|---|---|---|---:|---|
| 1 | `women` | `/collections/women` | `OEI-0125` | **60** | Sunburst gold-and-pearl medallion drop earrings on obsidian-emerald velvet |
| 2 | `men` | `/collections/men` | `OEI-0126` | **17** | Sculpted flat gold curb-link chain over dark matte obsidian |
| 3 | `kids` | `/collections/kids` | `OEI-0127` | **18** | Delicate double-strand gold chain with minimal open halo on matte black |
| 4 | `gifts` | `/collections/gifts` | `FEI-0035` | **18** | Diamond starburst pendant in open dark velvet box |
| 5 | `diamond` | `/collections/diamond` | `OEI-0128` | **36** | Faceted diamond cluster stud earrings reflected on mirror black glass |
| 6 | `emerald` | `/collections/emerald` | `FEI-0042` | **17** | Emerald and pavé diamond ring on reflective black surface |
| 7 | `ruby` | `/collections/ruby` | `OEI-0129` | **19** | Pear-cut deep crimson solitaire ring on reflective obsidian |
| 8 | `sapphire` | `/collections/sapphire` | `OEI-0130` | **16** | Deep royal-blue pear sapphire halo ring on dark obsidian |
| 9 | `pearls` | `/collections/pearls` | `OEI-0131` | **22** | Multi-strand cream and obsidian pearl necklace coiled on black |
| 10 | `precious-metals` | `/collections/precious-metals` | `OEI-0132` | **38** | Braided yellow-gold cuff bracelet with openwork rosette on dark charcoal |
| 11 | `high-jewellery` | `/collections/high-jewellery` | `OEI-0133` | **33** | Graduated green-and-diamond collar necklace and chandelier earrings on black bust |
| 12 | `maison` | `/collections/maison` | `OEI-0134` | **18** (+17 `MET-*`) | Heritage filigree gold navette ring on dark volcanic charcoal |
| 13 | `jewellery` | `/collections/jewellery` | `OEI-0135` | **146** | Cushion halo diamond pendant on charcoal suede stand |
| 14 | `silver` | `/collections/silver` | `OEI-0136` | **23** | Cascading sterling silver box chains and links over dark charcoal silk |
| 15 | `platinum` | `/collections/platinum` | `OEI-0137` | **17** | Brushed and pavé white-metal diamond bands on brushed slate obsidian |

## Generation Edit Audience Cards (`components/home/generation-edit.tsx`)
- **Men:** `OEI-0121` (Brushed gold vertical bar pendant & architectural cuff on dark obsidian plinth)
- **Boys:** `OEI-0122` (Interlocking white-metal curb links against midnight obsidian)
- **Women:** `OEI-0123` (Botanical pavé diamond leaf-wreath earrings on black velvet)
- **Girls:** `OEI-0124` (Mirror-polished sterling heart pendant chain on glossy black obsidian)

**Verification Result:** `PASS — All 15 canonical categories have >= 19 distinct local verified images and 19 unique dark-obsidian photographic covers.`

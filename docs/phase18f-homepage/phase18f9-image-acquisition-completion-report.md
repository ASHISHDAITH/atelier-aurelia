# Phase 18F.9 — Curated Image Acquisition and Website Population

**Verdict: BLOCKED — the requested category and occasion image targets are not met.** The completed work adds a verified historical archive to The Maison route and records exactly where the remaining image gaps are. It does not claim complete website population or Edge acceptance.

## Acquisition results

- **22 Met Open Access candidates reviewed** and preserved as separate historical-source evidence. The current Pexels source register has **41 records**; this continuation individually screened four additional downloaded originals.
- **22 original files downloaded in this phase** from official Met image URLs after their individual Met records returned `isPublicDomain: true`. The original bytes were preserved under `public/media/open-access/met/originals/`.
- **17 Met photographs selected and approved for historical editorial/archive use only.** Five candidates were excluded after inspection: one gallery installation, one tortoiseshell item, and three visually unsuitable or weakly relevant records. The separate register records the exact selected objects, object URLs, original image URLs, SHA-256, derivative hashes, dimensions, metadata, alt text, and narrow use decision.
- **17 optimized WebP derivatives** were created locally. The 17-object archive is integrated on `/collections/maison`; each card links to its individual museum record. The UI explicitly says these are historical objects, not Atelier Aurelia products.
- Current on-disk inventory: **49 Pexels-named originals and 22 Met originals**, plus the retained Pexels and Met derivatives. Eight Pexels-named originals have no matching source-register row; they remain unassigned, unused, and excluded from every coverage count.
- The source review contact sheet includes all 22 examined Met candidates. The curated historical sheet includes only the 17 archive-approved images. The contemporary approved contact sheet contains 12 approved derivatives; it is not evidence that the category targets are met.
- Contact sheets: [`Met candidate review sheet`](../media-handoff/met-review-contact-sheet.jpg) · [`17-image approved historical archive`](../media-handoff/open-access-heritage-contact-sheet.jpg).

## Quantity and route coverage

The generated [`phase18f9-image-quantity-report.csv`](../media-handoff/phase18f9-image-quantity-report.csv) lists each required wearer group, all 26 existing occasion routes, and all 15 collection routes with separate approved, historical-only, HOLD, REJECT, missing, completion, and blocker fields. [`phase18f9-route-image-coverage.csv`](../media-handoff/phase18f9-route-image-coverage.csv) classifies all 67 distinct routes and records imported image mapping status.

- Men, Boys, Women, Girls wearer routes: **0 approved contemporary images each**; each existing homepage direction retains its prototype/HOLD image.
- Existing occasion routes: **26 routes, 0 approved contemporary images**. Each remains 15 images short of the minimum.
- Current contemporary collection counts: Women **1/15**, Diamond **1/15**, Pearls **2/15**, High Jewellery **3/15**, Jewellery **4/15**, and Silver **1/15**; the other eight contemporary collections are **0/15**. The Maison route has **17 record-level CC0 historical archive images** in its separate archive section. These do not count toward current-product, wearer, occasion, gemstone-quality, material-purity, or availability claims.
- **67/67 routes classified.** The current placement matrix has six approved contemporary collection routes, retained prototype/HOLD placements, and the separate Maison historical archive. The other route gaps remain explicitly recorded; existing native artwork and layouts were preserved.
- No routes, catalogue records, products, product facts, or SKUs were invented. `verifiedProducts` remains empty. No child-model photography was introduced.

## Rights and source decisions

Met approvals are based on record-level Open Access/public-domain status and CC0 policy, and are limited to historical editorial display. They do not assert that any object is an Atelier Aurelia creation. Each source record and the Met Open Access policy are linked in the register.

The current 41-row Pexels register records **12 approved for editorial use, 7 HOLD/prototype-only, and 22 rejected**. These totals exclude 17 separate Met historical-only approvals, eight unregistered Pexels-named originals, and the seven untouched Adobe Stock HOLD records. No Adobe Stock download/licence action or Firefly generation occurred. Existing media-rights entries were not changed.

## Validation

- ESLint: **passed** (`npm.cmd run lint`).
- TypeScript: **passed** (`npm.cmd run typecheck`) and in the production build.
- Complete existing automated test suite: **39/39 passed** (`npm.cmd test`).
- Next.js 16.4.6 production build: **passed**, 83 page entries generated.
- Production `.next/BUILD_ID`: **`9O720_wfNHZcSGkzJy8K5`**. The Phase 18F launcher is pinned to this exact ID, rejects the immediately prior build (`i11w5s481Ze2Xx26aoETj`), and retains its corrected `$homeResponse` logic.
- PowerShell parser validation: **0 errors in Windows PowerShell 5.1 and PowerShell 7**.
- Heritage integrity: **passed**; 22/22 downloaded Met originals and record-level public-domain flags, 17/17 curated original/derivative hashes and image dimensions, 17 unique records, and Maison-only placements verified.
- Built Maison route inspection: **passed**; archive heading and historical-only notice present, 17 distinct local archive image references present in prerendered HTML.
- Route report: **67 distinct routes classified**; quantity report covers **45 required image groups**.
- `git diff --check`: **passed**, with existing LF/CRLF conversion notices only.
- `node --check`: **passed for all 12 MJS scripts**.
- Image coverage validator: **BLOCKED, 109 findings** (15-image target deficits plus unapproved or empty/unmapped placement findings). The validator was not weakened; it counts distinct eligible contemporary originals, excludes historical images from contemporary targets, and checks file existence, source/licence records, hashes, route mappings, and empty sections.
- No live server was launched and no Edge/browser acceptance was attempted. No screenshot, console/network, video playback, or responsive browser result is claimed.

## Open work

All **44 contemporary target groups** remain below the 15-image minimum: Men, Boys, Women, Girls; all 26 occasion routes; and 14 collections/material routes. Current counts are in the generated quantity report. Obtaining 15 distinct contemporary editorial photographs for each group requires further individually sourced and screened images. Museum imagery is useful for heritage; it cannot substitute for contemporary wearer styling or be indiscriminately reused as material/product evidence. Do not use Adobe paid assets without the owner’s explicit approval.

Genuine Edge screenshots and responsive/browser acceptance have not been produced in this task. Browser console/Network checks, keyboard interaction, video playback, media-rights approval for existing app media, independent backup, private remote backup, and commercial launch clearance remain open. No staging, commit, push, merge, or deployment was performed.

## Continued acquisition batch — 2026-12-13

Phase 18F.9 continued with five candidates from individual Pexels photo pages. Each page showed `Free`, and each file was fetched via that page's official `Free download` link. Current Pexels terms permit website and e-commerce use without required attribution, while retaining restrictions on endorsement and other depicted third-party rights; contributor and source details are preserved in the register. This is a limited editorial-use decision based on the visible source and image, not a claim of absolute legal clearance.

| Asset | Result | Use or exclusion |
| --- | --- | --- |
| FEI-0014 / Pexels 30541177 | Approved for editorial use | Existing High Jewellery hero; no product or gemstone specification claim |
| FEI-0015 / Pexels 30541174 | Approved for editorial use | Existing Diamond collection cover; visual ring study only |
| FEI-0016 / Pexels 16031574 | Rejected | Soft focus and cropped jewellery detail; not placed |
| FEI-0017 / Pexels 38893414 | Rejected | Readable printed lettering/mark at the left edge; not placed pending no clearance |
| FEI-0018 / Pexels 10556221 | Approved for editorial use | Existing Pearls collection cover; appearance only, no pearl/material claim |

The approved local contact sheet is [`phase18f9-contemporary-approved-contact-sheet.jpg`](../media-handoff/phase18f9-contemporary-approved-contact-sheet.jpg). The generated reports and register below supersede the earlier snapshot totals in this section.

The generated quantity report covers 45 groups across four wearer labels, 26 existing occasion routes and 15 collections. Current counts: Men/Boys/Women/Girls 0/15; every occasion 0/15; Diamond 1/15; Pearls 1/15; High Jewellery 2/15; Jewellery 2/15; the other 11 collections 0/15; Maison 17 historical-only images in its separate archive. All 67 routes remain classified. This does not satisfy the requested population target.

Unsplash's official `Download free` endpoint returned a browser verification challenge when accessed from this execution environment. No bypass was attempted and no Unsplash media was downloaded. No Adobe Stock assets or paid credits were used. No `verifiedProducts`, catalogue facts, or existing media-rights register status changed. `docs/media-handoff/phase18f9-image-quantity-report.csv` and `phase18f9-route-image-coverage.csv` contain the updated counts. Image validator remains BLOCKED; browser acceptance and all existing release gates remain pending.

## Latest four-file screening and correction — 2026-12-13

The four new originals were opened and visually inspected. Their Pexels photo pages were marked `Free`; the files were obtained using the official Free-download links. Pexels contributor, source page, license URL, original SHA-256, and the exact visual decision are recorded in the register.

| Asset | Contributor | Decision and evidence |
| --- | --- | --- |
| FEI-0023 / Pexels 9430468 | cottonbro studio | **APPROVED FOR EDITORIAL USE** — clear jewellery still-life; no person, visible brand, logo, or watermark observed. Mapped only to Jewellery. |
| FEI-0024 / Pexels 2732096 | Ayush Phillip | **REJECTED** — ring is tiny and clipped at the lower edge with a large empty dark field; unsuitable framing. |
| FEI-0025 / Pexels 19525059 | Sina Rezakhani | **REJECTED** — close inspection found a printed label with lettering/graphic marks on the box beside the ring; mark owner is not established. The prior approval was corrected, its Gifts mapping and approved-contact-sheet entry were removed, and its unused WebP derivative was deleted. The original remains preserved. |
| FEI-0026 / Pexels 2849742 | Danielle De Angelis | **APPROVED FOR EDITORIAL USE** — clear ring still-life with no visible person, brand, logo, or watermark observed. Mapped only to High Jewellery. |

The three earlier selected files were checked against their actual originals, source entries, hashes, derivatives, and intended collection mappings. FEI-0023 and FEI-0026 remain approved and mapped; FEI-0025 is now rejected and unpublished. The dry-run and repeat registration checks passed; the second write left both register and placement-matrix hashes unchanged. The five Pexels-named originals without register entries were identified separately; no source URL or contributor was guessed, and they remain unused/unassigned.

This earlier screening snapshot is superseded by the continuation below. Its source decisions and original files remain preserved.

## Latest four-file Pexels screening and integration — 2026-12-13

The four original files were visually inspected against their individual Pexels pages. Each page was marked `Free`, and each original was obtained through its page's official Free-download link. The applicable Pexels license is recorded per asset, including its commercial website/e-commerce permission and the restriction against implying endorsement. The source pages, contributors, download evidence, dimensions, and original SHA-256 values are in the free editorial image register.

| Asset | Contributor / source | Decision and reason | Placement |
| --- | --- | --- | --- |
| FEI-0037 / Pexels 9430977 | cottonbro studio · [source page](https://www.pexels.com/photo/stacked-rocks-and-dried-leaves-9430977/) | **REJECT** — the ring is tiny at the right of a wide rocks-and-dried-leaves composition; unsuitable jewellery framing. No branding issue was used as the rejection reason. | No derivative or publication mapping. Original and rejection evidence preserved. |
| FEI-0038 / Pexels 12320899 | Sheilabox · [source page](https://www.pexels.com/photo/gold-jewelries-beside-a-brown-bottle-12320899/) | **APPROVED FOR EDITORIAL USE** — clear jewellery still-life. A panel on the bottle is visible, but no legible text, logo, or identifiable brand mark appears. No endorsement, product, or material claim. | Jewellery editorial reference only. |
| FEI-0039 / Pexels 12585699 | Ebru Akal · [source page](https://www.pexels.com/photo/gold-wedding-band-on-white-flower-12585699/) | **APPROVED FOR EDITORIAL USE** — clear rings among white flowers; no visible person, brand, logo, or watermark. No wedding/product/material claim is inferred from the image. | Women collection editorial reference only. |
| FEI-0040 / Pexels 7258926 | Fazil Nasirli · [source page](https://www.pexels.com/photo/a-diamond-earrings-on-a-white-surface-7258926/) | **APPROVED FOR EDITORIAL USE** — clearly visible earrings with green flowers; no visible person, brand, logo, or watermark. No diamond/product/material identity is claimed. The official download was JPEG bytes with the source-provided `.png` filename; the filename and exact download association are preserved and validated. | Jewellery editorial reference only. |

The previously selected FEI-0023, FEI-0025, and FEI-0026 files were cross-checked against source entries, actual originals, hashes, derivatives, and mappings. FEI-0023 and FEI-0026 remain approved and mapped; FEI-0025 remains rejected and unpublished. No duplicate records were added. Registration dry-run and repeat-write checks passed: register and matrix hashes remained unchanged, IDs remained unique, and existing HOLD/prototype statuses were preserved.

Current totals: **40 Pexels register records — 12 approved, 6 HOLD/prototype-only, 22 rejected; 49 Pexels-named originals on disk, of which nine remain unregistered and unused; 17 Met historical-only approvals; seven Adobe Stock HOLD records unchanged.** The generated reports cover 45 image groups and 67 routes. The validator is **BLOCKED with 109 findings** and retains the 15-image minimum. All 44 contemporary wearer, occasion, and collection groups remain below 15; current collection highs are Jewellery 4/15, High Jewellery 3/15, and Pearls 2/15. The Maison's 17 historical images remain separate. `verifiedProducts` remains empty. No Edge screenshot or visual acceptance is claimed.

## Follow-up verification and provenance reconciliation — 2026-12-13

- Added a batch-level duplicate asset-ID assertion to the registration script. Its dry-run passed; an isolated copy of the register and media was then written twice. The second write left both CSV hashes unchanged and preserved all existing HOLD/prototype statuses. The project register and matrix were not written by this test.
- Re-ran the coverage validator: **BLOCKED, 109 findings**; 40 source-register records, 12 approved-for-editorial-use records, and 17 separate heritage-only approvals. The 15-image threshold remains unchanged.
- At the time of this earlier follow-up, nine Pexels-named originals lacked source-register rows. One of them, `pexels-9429458-original.jpeg`, has since been verified and registered as FEI-0041; the eight remaining files are listed in the latest continuation below.
- No additional image was registered or published in this follow-up. Contemporary targets remain unmet; no Edge visual acceptance is claimed.

## Latest continuation — Pearl crop retained on HOLD

- FEI-0041 (`pexels-9429458-original.jpeg`) was checked against its actual local original and canonical Pexels source page. The page is marked Free; contributor is cottonbro studio; the exact official Free-download bytes match the preserved original (SHA-256 `7E5D35EC98412BA4D4F117E35496A5D56DF4B0B3D472A61506C55F6A61758BB1`). The Pexels License and source data are recorded.
- The still-life shows pale beads beside a glass and seashell on white fabric, with no identifiable person or visible brand/logo/watermark. However, the original embeds XMP/IPTC creator/rights attribution to **Anton Pronin / Pronin Inc.**, conflicting with the Pexels page attribution to cottonbro studio. This concrete provenance/rights-holder discrepancy makes the publication decision **HOLD pending clarification**; it is not a hypothetical risk.
- Created and visually inspected the 2:3 WebP crop at `public/media/free-editorial/optimized/fei-0041.webp` (1733×2600; SHA-256 `72220C7154D2978988F718E48D7428DC8DFF0FC8EF4C9FA0C18B4C5255C5D348`). The untouched original and crop are preserved for review. FEI-0041 is not mapped to a public collection and is excluded from the approved contact sheet and coverage counts.
- Registration dry-run/write and report generation record the HOLD and remove the prior FEI-0041 placement without changing unrelated HOLD/prototype records. Current totals: **41 Pexels records — 12 approved, 7 HOLD/prototype-only, 22 rejected**; 45 image groups and 67 routes. Pearls remains **2/15**. Eight other Pexels-named originals remain unregistered and excluded; six still lack exact official-download byte/hash matching.
- The coverage validator remains **BLOCKED with 109 findings**. The 15-image minimum is unchanged; all 44 contemporary wearer, occasion, and collection groups remain below target. The seven Adobe Stock HOLD records and all 17 Met historical images remain preserved. `verifiedProducts` remains empty.
- A Pexels page lookup for another unregistered ID returned HTTP 403; no challenge bypass or guessed download URL was used. Full automated checks/build and updated Edge launcher identity are recorded after final validation below. No Edge screenshot or visual acceptance is claimed.

## Final follow-up verification

- ESLint and TypeScript: **passed**. Complete existing test suite: **39/39 passed**.
- Production build: **passed**, 83 page entries generated. `.next/BUILD_ID` is **`ctwczzoptvChvBgXr3wrZ`**; the Edge review launcher expects this exact ID, rejects the preceding build `9O720_wfNHZcSGkzJy8K5`, and retains the corrected `$homeResponse` variable.
- `node --check`: **passed for all 10 Phase 18F MJS scripts**. `git diff --check` and the Edge launcher PowerShell parser check passed.
- Heritage/media integrity: **passed** for 22/22 acquired Met originals and public-domain flags, 17 curated CC0 records, derivatives, dimensions, and Maison-only placements. FEI-0041 original and crop SHA-256 values and the 4961×7441 / 1733×2600 dimensions were checked separately.
- Registration dry-run passed; repeat execution left register and placement-matrix hashes unchanged. FEI-0041 remains HOLD and has no placement-matrix mapping. The built Pearls HTML does not reference FEI-0041. The Maison production route check passed with 17 distinct local historical images.
- Coverage validator: **BLOCKED, 109 findings** as expected; 41 Pexels records, 12 approved, 7 HOLD/prototype-only, 22 rejected, and 17 separate historical-only images. It retains the 15-image minimum and checks 67 routes/45 groups.
- No live Edge session or screenshot was performed; no visual acceptance is claimed. No staging, commit, push, merge, or deployment occurred.

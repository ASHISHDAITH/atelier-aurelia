# Phase 18F.8 — Image population and acceptance report

> Historical Phase 18F.8 snapshot. Phase 18F.9 subsequently acquired and integrated a 17-image, historical-only Met Open Access archive for The Maison route; current counts and remaining blockers are in [`Phase 18F.9 report`](./phase18f9-image-acquisition-completion-report.md).

**Verdict: BLOCKED — the required image population and browser evidence are not complete.** This report records the verified current state and adds a validator that fails closed. It does not relabel prototype assets as approved or claim the requested 15–20 image targets have been met.

## Scope inspected

- The current route map is 67 routes: homepage, 15 collection routes, and 51 discovery routes. The source journey taxonomy contains 26 occasion paths, 12 expression paths, 9 current-edit paths, and 4 wearer paths. The collection taxonomy contains 15 entries.
- The free editorial register contains 13 candidate records: 8 rejected records and 5 prototype records (FEI-0001 plus four integrated Gen Z still-life images). The four Gen Z images map Men, Boys, Women, and Girls; none are publication-approved.
- The placement matrix has 71 rows (67 route rows plus four homepage New Generation placements). Most route rows remain unmapped. One High Jewellery collection mapping uses a prototype. No role-specific 15-image galleries exist.
- Boys and Girls currently resolve through the existing Kids route; no separate Boys or Girls route exists. No route was invented in this task.
- No identifiable child-model images were added. `verifiedProducts` remains empty; no products, SKUs, prices, materials, gemstone identities, availability, or certifications were added.

## Counts and rights

The approved distinct image count is **0** for Men, Boys, Women, Girls, all 25 existing occasion journeys, and all 15 collection/material routes. Existing prototype photographs do not count because publication and/or depicted-design rights remain unresolved. The quantity report includes one row per audience, occasion route, and collection route: [`phase18f8-image-quantity-report.csv`](../media-handoff/phase18f8-image-quantity-report.csv).

Pexels describes its content license as permitting commercial or non-commercial use subject to restrictions, but explicitly notes that depicted trademarks, designs, brands, people, and other third-party rights may need separate permission. Therefore the four new Pexels files remain `prototype-only`; see [Pexels Terms](https://www.pexels.com/terms-of-service/) and the owner’s existing media register. No media rights were changed. The seven Adobe Stock records remain on hold.

## Audit artifacts

- [`luxury-website-reference-audit.md`](../media-handoff/luxury-website-reference-audit.md) records design principles from the five named competitor references without copying their assets or layouts.
- [`phase18f8-multi-source-image-strategy.md`](../media-handoff/phase18f8-multi-source-image-strategy.md) adds Pexels, Unsplash, Pixabay, The Met, Cleveland Museum of Art, and Rijksmuseum source roles and record-level rights gates. No museum media was acquired in this audit.
- [`reference-skills-and-repositories-audit.md`](../media-handoff/reference-skills-and-repositories-audit.md) records existing skill state and repository documentation review. No skill or dependency was installed.
- [`free-editorial-image-register.csv`](../media-handoff/free-editorial-image-register.csv) preserves source, contributor, dimensions, hashes, derivatives, and each candidate’s current status.
- [`free-editorial-image-placement-matrix.csv`](../media-handoff/free-editorial-image-placement-matrix.csv) inventories the 67 routes and their current placement status.
- `scripts/phase18f/validate-image-coverage.mjs` checks for 15 approved, distinct assets per wearer, existing occasion journey, and collection/material route. It rejects prototypes, missing register records, and missing derivatives.

## Validation and acceptance

The image coverage validator failed with 116 findings: 4 wearer groups, 26 occasion routes, 15 collection routes, 6 unapproved mapped placements, and 65 empty/unmapped placement rows. It counts unique source SHA-256 fingerprints, not crop or derivative variants, and checks approval evidence plus local files. Lint passed, TypeScript passed, the existing test suite passed 39/39, the production build passed with 83 generated entries, and `git diff --check` passed (line-ending conversion notices only). The rebuilt `.next/BUILD_ID` is `2MiNLivCT6OPacfEflvWj`; the Edge review launcher pin was updated to match. No browser/Edge session or screenshots were produced; desktop/mobile rendering, interaction, console/network, and responsive crop review remain pending.

This report does not close Phase 18F, Phase 3A, media rights, backup, or commercial publication gates. Existing user changes remain unstaged and uncommitted.

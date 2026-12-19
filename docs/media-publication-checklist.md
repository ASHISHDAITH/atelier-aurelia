# Media Publication Checklist

Use this checklist for each asset and intended placement. Technical success does not establish ownership, licence scope, model consent, or permission for commercial use. Refer to `media-rights-register.csv` and `media-provenance.md`.

## Technical media verification

- [ ] Match the selected copy to a stable recovery asset ID and exact source filename.
- [ ] Compare source/copy byte size and SHA-256; record the result.
- [ ] Confirm actual image/video codec, dimensions, duration, orientation, audio tracks, and poster mapping.
- [ ] Review every still and representative video frames for corruption, unintended overlays, visible marks, personal data, and contextual problems.
- [ ] Confirm alt text, crop/focal point, responsive sizes, poster, captions where speech exists, and reduced-motion/fallback behavior.
- [ ] Confirm loading strategy and transfer behavior on target viewports and a production-like build.
- [ ] Confirm all public URLs return expected status and no unapproved source/master is included.

## Legal and publication approval

- [ ] Establish creator, commissioning party, and current rights holder from source records.
- [ ] Obtain and file a licence, assignment, or other written evidence covering this website, commercial marketing, relevant territories, duration, derivative crops, and channels.
- [ ] Identify third-party names, logos, packaging, distinctive trade dress, artwork, and locations; obtain clearance or approve a documented removal/crop.
- [ ] Identify models and other recognizable people; obtain appropriate signed releases covering intended uses. For minors, verify guardian authority and child-specific permissions.
- [ ] Verify property/location permissions and any other applicable releases.
- [ ] For generated media, document the generator, account/terms applicable at generation time, prompts/source inputs, and any third-party likeness or protected marks; do not assume generation confers unrestricted rights.
- [ ] Separately substantiate any product identity, metal, purity, gemstone, origin, grade, certification, price, and availability claims.
- [ ] Record reviewer, evidence location, date, approved scope, expiry/renewal, restrictions, and approved placements in the rights register.
- [ ] Set publication state to `APPROVED` only when evidence has been reviewed and recorded; otherwise keep `RESTRICTED` or `UNKNOWN` and exclude it from production.
- [ ] Obtain final legal/brand owner approval for the assembled page and placement.

## Current decision

### Phase 20 media reconciliation — 2026-12-14

See [`docs/phase20/media-rights-reconciliation-report.md`](phase20/media-rights-reconciliation-report.md) and [`docs/phase20/unregistered-originals-audit.csv`](phase20/unregistered-originals-audit.csv). All 30 `AA-*` records remain `UNKNOWN` (`30/30` app-copy SHA-256 verified), all 7 Adobe Stock references remain `HOLD`, `FEI-0041` remains `HOLD` (`Anton Pronin / Pronin Inc.` conflict), and all 8 unregistered Pexels-named originals remain unmapped (`7 HOLD`, `1 REJECT`). The 12 approved Pexels editorial references (`FEI-0014, 0015, 0018, 0022, 0023, 0026, 0031, 0033, 0035, 0038, 0039, 0040`) and 17 Met CC0 historical objects remain approved solely within their documented editorial/historical boundaries.

### Historical summary

All **30 currently registered application media files** are marked `UNKNOWN` because available provenance records establish source-copy identity and local editorial intent but do not establish licences, ownership, brand clearance, or applicable releases. They remain local design/review material and are not cleared for commercial production publication. This status is a documentation finding, not legal advice or a claim that any asset is infringing.

### Current inventory correction — 2026-11-25

The earlier 27-file application set was extended by three documented derivatives: AA-0099 mobile crop, AA-0100 AA-0098 poster and AA-0101 AA-0003 poster. The current rights register contains 30 rows and every row remains `UNKNOWN — do not publish commercially pending review.` Earlier dated reports retain their historical counts; no rights status was changed by the Phase 6 audit.

### Phase 12 evidence intake — 2026-12-10

The Phase 12 working register and individual clearance records are in `phase12/`. All 30 assets remain UNKNOWN; the new packet documents source-defined placement and per-asset evidence requirements but does not grant permission or change the original register. Commercial use remains blocked pending authentic documentary review.

---
name: jewellery-media-rights-screening
description: Verify source-page provenance, contributor identity, free licence terms, downloaded original SHA-256 bytes, embedded EXIF/IPTC/XMP metadata, and visual clearance for Phase 21/22 jewellery imagery. Use whenever screening external photos or auditing rights registers.
---

# Jewellery Media Rights Screening

Apply fail-closed legal and metadata screening before assigning any `FEI-*` identifier or public route mapping.

## Trigger & Inputs
Invoke when inspecting `.cache/phase21-intake/`, `docs/phase21/phase21-candidate-register.csv`, `docs/media-handoff/`, or new image candidates.

## Screening Protocol
1. **Individual Traceability:** Require an official canonical photo URL, explicit contributor credit, platform asset ID, licence URL, download timestamp, and original byte stream. Never download via CAPTCHA bypass, HTTP 403 evasion, scraping, Pinterest, social feeds, or paid stock credits.
2. **Integrity & Metadata Check:** Run `node scripts/phase21/verify-phase21-intake.mjs` to inspect byte length, SHA-256 hash, resolution, format, EXIF/IPTC/XMP creator/copyright fields, and duplicate collisions against `public/media/free-editorial/originals/`.
3. **Attribution Conflict Rule:** Any mismatch between source-page contributor and embedded XMP/IPTC creator/rights metadata forces `HOLD` (as enforced for `FEI-0041` `cottonbro studio` vs `Anton Pronin`).
4. **Visual Inspection:** Inspect full-resolution frames for third-party logos, box branding, readable print, watermarks, or unreleased human faces/models. Kids imagery (`Boys`, `Girls`) must remain still-life jewellery only.
5. **Preserved Holds:** Never flip `30` `AA-*` (`UNKNOWN`), `7` Adobe Stock IDs (`HOLD`), `FEI-0041` (`HOLD`), or rejected IDs (`32989027`, `9144528`, `17298629`, `10361482`, `36536669`).

## Output Format
- Machine-readable audit row (`Candidate | Original SHA-256 | EXIF/XMP Creator | Visual Inspection | Decision | Exact Blocker`).

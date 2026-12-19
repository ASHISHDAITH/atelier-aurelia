# Phase 12 — Media Rights & Commercial Usage Clearance Report

**Project:** Atelier Aurelia  
**Review date:** 2026-12-10  
**Branch:** `feat/phase-4c-private-selection`  
**HEAD at review:** `0e8636159dd24e4b73ff32e73db4557116d5c78f`  
**Decision:** **NOT READY — EVIDENCE GATES OPEN**

## 1. Result

Reviewed all 30 registered application media assets and their source-defined placements. No new documentary rights evidence was supplied or located in the reviewed records. No asset was cleared, none was marked `APPROVED` or `RESTRICTED`, and no existing register status was changed. The correct status remains **30 UNKNOWN, 0 RESTRICTED, 0 APPROVED**.

This is an evidence-intake and repository review, not a legal opinion or a finding that rights do not exist outside the reviewed records.

## 2. Records reviewed

- `docs/media-rights-register.csv` — preserved without modification.
- `docs/media-provenance.md` — source mapping, app-copy hashes and derivative history.
- `docs/media-publication-checklist.md`.
- `docs/phase7/media-rights-clearance-report.md`.
- `docs/phase8/media/evidence-request-register.csv` and `media-rights-resolution-report.md`.
- `docs/phase10/media-rights-evidence-intake-checklist.csv` and Phase 10 release assessment.
- `docs/final-release-blockers.md`, `brain.md`, `task.md`.
- Source-defined collection, video, homepage and poster references in the current application.

No licence, assignment, creator declaration, generation record, written commercial permission, model release, property/location release, trademark clearance, or equivalent rights instrument was present in those reviewed records or supplied with the Phase 12 request. Existing registers and reports consistently record the missing evidence. App-copy SHA-256 verification returned 30/30 matches against the recorded provenance hashes; that is file-integrity evidence only.

## 3. Asset counts and scope

| Status | Count |
|---|---:|
| `APPROVED` | 0 |
| `RESTRICTED` | 0 |
| `UNKNOWN` | 30 |

The master register and evidence request register retain all 30 asset IDs, application filenames, original source references, app paths, and provenance hashes. There are 30 individual asset reports in `asset-clearance-reports/`.

## 4. Asset-specific missing evidence

Each individual report names the asset, source reference, application path/hash, source-defined placement, evidence reviewed/received, missing records, decision, restrictions, and next action. In summary, the following remain unestablished for every asset unless evidence is later supplied:

- creator/commissioning or generation provenance and chain of title;
- current rights holder and ownership, assignment, or licensing authority;
- written commercial website and marketing permission, territory, duration, expiry, channels, and restrictions;
- editing, crop, derivative and distribution permissions;
- review/clearance of any third-party marks, artwork, packaging or trade dress;
- releases for recognizable people and permissions for locations/property where applicable;
- generator, terms at time of generation, and prompts/source inputs if applicable;
- named reviewer, evidence reference, approved scope, expiry and specific permitted placements.

The register does not establish whether a person, brand, protected artwork, private property, or AI-generated element is actually present in each file. Those questions require evidence and asset review; they were not inferred from filenames or descriptions.

## 5. Website placements affected

The code-based placement audit maps the homepage hero and selected expressions, the Maison introduction, Women/Men/Kids/Gifts and other editorial collection cards, collection video stories, the Gifts mobile crop, and its AA-0098/AA-0003 film posters. The full asset-to-placement mapping is recorded in `media-rights-master-register.csv` and the individual reports. Product-reference data is passed to shared discovery components, but no purchasable product cards, dossiers, or galleries currently render because `verifiedProducts` remains empty.

This is a source/configuration audit, not browser visual QA. No asset was silently removed or replaced. All identified commercial placements remain on hold until each used asset is supported for that exact scope.

## 6. Derivative and legal-review considerations

- AA-0099 mobile crop inherits AA-0001's unresolved rights and requires derivative/cropping permission.
- AA-0100 and AA-0101 poster frames inherit the unresolved rights of AA-0098 and AA-0003 and require permission for frame extraction and poster use.
- Any identifiable person, brand/artwork/packaging, private location, or generated source/likeness issue discovered in later evidence review must be separately evaluated. Ambiguous, disputed, restricted, or expired rights should go to qualified legal/brand review.

No definitive legal opinion is offered. No rights holder was contacted, no terms were accepted, and no licence was purchased.

## 7. User actions required

For each row in `rights-holder-evidence-request.csv`, provide the relevant authentic creator/source, title/authority, commercial licence or assignment, territorial and temporal scope, derivative rights, and applicable mark, model, property, location, and generation records. Evidence should be stored in an owner-approved location and referenced by exact path or identifier. Do not change the status until a reviewer has examined the evidence.

## 8. Commercial publication decision

**NOT READY — EVIDENCE GATES OPEN.** All 30 assets remain `UNKNOWN` and are not cleared for commercial website or marketing publication. Phase 3A remains open. No deployment, publication, or release decision change was made.

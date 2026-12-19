# Phase 10 User Action Sheet

This sheet consolidates only external actions still needed. Phase 10 does not request these inputs again if they have already been supplied in later work; none are present in the current reviewed records.

## Hardware — independent original-media backup

**Action:** Connect a separate physical backup device or specify and authorize an independent storage destination.

**Why:** The current inventory finds only internal NVMe disk 0, which contains C:. A same-disk folder/partition is not independent.

**Evidence that closes the gate:** Verified disk identity separate from C:, sufficient free capacity, dated backup destination, 98/98 source/destination size and SHA-256 matches, then a representative restored image and video with matching hashes. No backup has been started; no destination is selected.

## Documentation — rights and releases

**Action:** Supply authentic documents for each asset listed in media-rights-evidence-intake-checklist.csv. These include creator/generation history, rights-holder proof, written commercial website/promotional licence or assignment, territory, duration, derivative/crop/distribution rights, brand/artwork/packaging clearance, applicable model/property releases and generation terms/source history.

**Why:** The 30 current entries are UNKNOWN and appearance, filenames or AI generation do not establish commercial rights.

**Evidence that closes the gate:** Reviewer records document location, scope, territory, term/expiry and restrictions, and an evidence-supported status for each intended commercial asset. No rights holder was contacted and no licence was purchased or inferred.

## Browser authorization — accessibility

**Action:** Explicitly authorize browser control for local Atelier Aurelia accessibility testing.

**Why:** Phase 10 expressly requires fresh authorization and prohibits resuming/workarounding the previous physical Escape stop. Continuing the project alone is not browser authorization.

**Evidence that closes the gate:** Fresh Axe JSON plus route-by-route manual keyboard/focus, semantics, screen-reader where available, zoom/reflow, reduced-motion and video evidence, with verified URL/build/browser version and genuine screenshots. See accessibility-user-checklist.md. The last seen URL was http://127.0.0.1:3100/ but may be stale and must be reverified.

## Infrastructure — field performance

**Action:** Configure and authorize a real HTTPS staging/production origin if field data is required.

**Why:** The current metadata base is a placeholder and no RUM/CrUX origin data exists. No deployment or third-party data collection is authorized.

**Evidence that closes the gate:** Verified exact origin plus genuine CrUX results or an approved, privacy-reviewed RUM collection and documented LCP/INP/CLS scope, retention, user privacy and consent/disclosure. Until then, field performance is UNAVAILABLE.

## Release owner

After mandatory publication gates close, the authorized owner/legal/brand reviewer must explicitly approve commercial release review. Do not deploy or publish automatically.

# Phase 18F.1 — Homepage visual refinement

**Status: IMPLEMENTED; BROWSER ACCEPTANCE BLOCKED**

## Changes

- Added a homepage-only masthead variant. On desktop, navigation and utilities flank the centered brand lockup in one row. Other routes retain the default shared header. The existing accessible mobile dialog navigation is unchanged.
- Rebalanced “A study in quiet radiance” into an index, display-title, and supporting-copy grid, with tablet and mobile layouts.
- Standardized the three “Form in focus” images to a shared portrait proportion and reduced the center-card stagger.
- Improved the “Find a point of view” destination grid rhythm and proportions. Unmapped Jewellery, Silver, and Platinum cards retain typographic artwork and receive distinct restrained treatments; the customer-facing “no mapped image” note was removed. Existing mapped imagery and its rights-review notes remain intact.
- Added a small `VIEW`/`EXPLORE` editorial pointer to linked homepage destination cards on fine-pointer devices. It is hidden outside the target links, excludes editable controls, does not block input, and is disabled for touch and reduced motion. Card zoom and arrow movement are also suppressed for reduced-motion users. Links retain visible keyboard focus treatment.
- The homepage hero-video component, Maison section, footer, shared route layouts, media manifest, catalogue facts, and rights records were not changed in this phase. No assets or dependencies were added. `verifiedProducts` remains empty.

## Baseline evidence

`evidence/before/` contains four original screenshots supplied with the request and six frames extracted from the supplied 49.57-second screen recording. The frames document the homepage hero, introduction, image study, destination cards, and the visible “Pause Film” state in the supplied recording. They are pre-change evidence only.

No genuine post-change browser screenshots were captured. The prior Phase 18F runtime report says a persistent server must be started from an interactive Windows PowerShell session on the same desktop as Edge; no server was running in this execution. These source changes and successful compilation do not establish visual acceptance.

## Automated verification

| Check | Result |
| --- | --- |
| `npm.cmd run lint` | Passed, exit 0 |
| `npm.cmd run typecheck` | Passed, exit 0 |
| `npm.cmd test` | Passed, 39/39 tests |
| `npm.cmd run build` | Passed; Next.js 16.4.6 generated 83 page entries across static and partial-prerendered routes |
| Homepage mapped-media files | Present: AA-0065 film, poster, and three expression images |
| `git diff --check` | Passed; Git emitted only existing LF/CRLF working-copy notices |
| Build ID | `rrdfI2ZGBB8ALMUVSmv24` |

## Acceptance still required

- Genuine post-change Edge screenshots at 1904×918, 1440×900, 768×1024, and 390×844, covering the hero/header, quiet-radiance introduction, Form in Focus, point-of-view grid, and category destinations.
- Confirm desktop header centering, mobile menu operation, no clipping/overflow, and focus visibility. Verify pointer behavior on a fine pointer, over blank areas, on controls, and under reduced motion.
- Inspect browser Console and Network and observe current AA-0065 frame progression, play/pause state, fallback, and reduced-motion behavior.

Until that owner-host Edge review is complete, Phase 18F.1 acceptance remains BLOCKED. This report does not close Phase 3A or release gates. No staging, commit, push, merge, or deployment was performed.

Phase 18F.2 updated the owner-host launcher for the same build and documented the failed persistent-server verification. See [the Edge review checklist](./phase18f2-edge-review-checklist.md).

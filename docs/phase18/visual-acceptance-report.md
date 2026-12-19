# Phase 18 — Visual Acceptance Report

**Status: PARTIAL OWNER-SUPPLIED VISUAL BASELINE; REFINED-BUILD ACCEPTANCE PENDING.** The project owner supplied seven genuine screenshots and a 39.233-second Edge recording on 2026-12-12. Unedited screenshot copies are preserved in `../phase18a/evidence/before/`. They document the pre-Phase18A version and are not post-change acceptance evidence. A later command-environment check did not expose a listener on port 3006; no server was started or restarted. Edge load of the refined build remains unconfirmed.

I reviewed all 16 historical Phase 6 screenshots and the three Phase 13 `before` screenshots. They are retained under their original paths and are useful historical context only; none is post-Phase-17 evidence. Historical captures show the House of Light serif/sans hierarchy, restrained warm-neutral palette, dark editorial imagery, editorial collection treatments and empty selection/compare states. The Phase 6 mobile gifts captures include 360×800, 390×844 and 430×932; they cannot verify the current build or later corrections.

| Required view | Required viewport | Evidence status |
| --- | --- | --- |
| Homepage desktop/mobile | 1440×900, 390×844 | Partial desktop baseline only; refined-build capture pending |
| Collections index / By Wearer | 1440×900, 390×844 | Partial desktop baseline; refined-build capture pending |
| Selected expressions | Desktop and mobile | Desktop baseline provided; refined-build/mobile capture pending |
| Maison, Private Salon and footer | Desktop and mobile | Desktop baseline provided; refined-build/mobile capture pending |
| Women, Men, Kids / By Occasion, By Expression | Desktop and mobile | Not comprehensively reviewed; capture pending |
| The Current Edit | Desktop and mobile | Not inspected; capture pending |
| Gifts, High Jewellery, Search and Selection Tray | Desktop and mobile | Not inspected; capture pending |
| All specified responsive widths | 360×800 through 1920×1080 | No CSS viewport metadata; re-test required |

The supplied screenshot pixel dimensions range from 1892×160 to 1916×931; they do not prove the CSS viewport dimensions. Capture new, unedited screenshots only after Edge confirms it is rendering build `f6FlCpSy7iWiODhmiokHn`. Record capture date, route, CSS viewport and Edge version for each. See `manual-edge-checklist.md` and `../phase18a/visual-regression-report.md`.

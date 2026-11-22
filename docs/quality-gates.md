# Quality Gates

These are the checks required for Phase 1 and later changes. The “Phase 1/1A run” column reflects actual checks from this implementation, not historical project reports.

| Gate | Requirement | Phase 1/1A run |
| --- | --- | --- |
| TypeScript | Strict compiler settings; no disabled checks; `npm run typecheck` passes. | Pass — `npm run typecheck` |
| Lint | `npm run lint` passes using the pinned Next-compatible flat config. | Pass — `npm run lint` |
| Production build | `npm run build` succeeds; inspect route output and warnings. | Pass — static `/`, `/_not-found`, and `/icon.svg` |
| Runtime | Start production server; request homepage and verify status/content plus local media paths. | Pass — production homepage HTTP 200; poster HTTP 200; video supports byte-range delivery (206, one-byte range, `video/mp4`). |
| Accessibility | Semantic headings/landmarks, alt text, visible focus, skip link, keyboard-accessible mobile dialog, Escape handling, focus restoration, reduced motion. | Static review pass for the hero’s poster fallback, reduced-motion/data-saver checks, and muted decorative video; actual autoplay, browser console, and screen-reader/keyboard checks pending. |
| Responsive | Inspect 360, 390, 430, 768, 1280, 1440, and 1920px widths; no horizontal page overflow. | CSS includes mobile and desktop video focal rules; real-browser viewport review pending. |
| Media integrity | Every app copy is listed in provenance; copied size and SHA-256 match source; originals unchanged. | Pass — five stills and AA-0065 video copy match documented SHA-256. Phase 0 integrity script confirms all 98 originals match baseline. |
| Security | No secrets or external untrusted image URLs; no backend endpoints or user-data flows in this phase; raw media and recovery folders ignored. | Staged-file review passed; no secrets, raw originals, recovery records, dependencies, or caches are staged. Video is a local static asset; no video service or player dependency added. |
| Performance | Measure real homepage metrics if Lighthouse is installed; record actual LCP, CLS, TBT, FCP, JS, and image transfer. Never reuse historical scores. | Video file is 2,806,201 bytes; code uses metadata preload and mounts playback only when hero is in view. Browser transfer, autoplay bandwidth, and Lighthouse metrics remain unmeasured. |
| Git | Repository is initialized only at app root, cleanly ignores sensitive/local data, and contains no raw media set. | Pass — base commit `2713a7f` preserved; Phase 1A commit `d0746e7`; `git show --stat` and staged file list reviewed; working tree clean; no remote configured. |
| GitHub backup | Private remote only after authentication; original media needs a separate verified physical copy. | GitHub auth and physical media backup pending |

AA-0065 opens on a centered front view and ends on a slightly turned pose. The native loop is implemented as requested, but the transition may be visible; review it in a browser before public launch. If browser automation is unavailable, mark manual visual, keyboard, menu, responsive, and console checks pending rather than claiming them complete. ESLint 9 currently passes, but npm marks its last 9.x release as unsupported upstream; revisit after the Next.js lint plugin stack supports ESLint 10.

# Quality Gates

These are the checks required for Phase 1 and later changes. The “Phase 1 run” column reflects actual checks from this implementation, not historical project reports.

| Gate | Requirement | Phase 1 run |
| --- | --- | --- |
| TypeScript | Strict compiler settings; no disabled checks; `npm run typecheck` passes. | Pass — `npm run typecheck` |
| Lint | `npm run lint` passes using the pinned Next-compatible flat config. | Pass — `npm run lint` |
| Production build | `npm run build` succeeds; inspect route output and warnings. | Pass — static `/`, `/_not-found`, and `/icon.svg` |
| Runtime | Start production server; request homepage and verify status/content plus local media paths. | Pass — homepage HTTP 200; title, all three anchors, and all five media references present; each image route HTTP 200. |
| Accessibility | Semantic headings/landmarks, alt text, visible focus, skip link, keyboard-accessible mobile dialog, Escape handling, focus restoration, reduced motion. | Static source review only; keyboard, dialog, focus, and browser console review pending because the in-app browser could not reach the local server. |
| Responsive | Inspect 360, 390, 430, 768, 1280, 1440, and 1920px widths; no horizontal page overflow. | Pending browser review; the local server was unreachable from the in-app browser. |
| Media integrity | Every app copy is listed in provenance; copied size and SHA-256 match source; originals unchanged. | Pass — all five destination SHA-256 values match the provenance records; Phase 0 integrity script confirms all 98 originals match baseline. |
| Security | No secrets or external untrusted image URLs; no backend endpoints or user-data flows in this phase; raw media and recovery folders ignored. | Static source review; final staged-file review pending. |
| Performance | Measure real homepage metrics if Lighthouse is installed; record actual LCP, CLS, TBT, FCP, JS, and image transfer. Never reuse historical scores. | Not measured; browser-based Lighthouse unavailable in this session. |
| Git | Repository is initialized only at app root, cleanly ignores sensitive/local data, and contains no raw media set. | Initial commit pending staged-file review. |
| GitHub backup | Private remote only after authentication; original media needs a separate verified physical copy. | GitHub auth and physical media backup pending |

If browser automation is unavailable, mark manual visual, keyboard, menu, responsive, and console checks pending rather than claiming them complete. ESLint 9 currently passes, but npm marks its last 9.x release as unsupported upstream; revisit after the Next.js lint plugin stack supports ESLint 10.

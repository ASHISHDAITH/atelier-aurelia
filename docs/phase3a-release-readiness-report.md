# Phase 3A — Visual QA and Release Readiness

Date: 2026-11-23
Baseline: `ed1da94 Build Atelier Aurelia luxury storefront and product discovery`

## Summary

Local release readiness is not closed. Browser screenshots, viewport/interaction checks, media rights and releases, and GitHub remote setup remain pending. Phase 4 work was not started.

## Browser connection diagnosis

- Read-only repository inspection confirmed `ed1da94` is HEAD, prior Phase 2 checkpoint `b2c2363` is preserved, the working tree was clean before this close-out, and no remote is configured.
- Before launch, host-visible process checks found no Node processes and no listeners on ports 3000–3010. No `.next/dev/lock` existed then. PowerShell reported no proxy variables. CIM process-command-line inspection is unavailable in this environment (`Access to a CIM resource was not available`). No firewall or local Node listener evidence pointed to a host firewall problem.
- `npm.cmd run dev -- --hostname 127.0.0.1 --port 3002` reported Next ready and created `.next/dev/lock`, but PowerShell TCP/HTTP probes from a separate execution and Microsoft Edge on the desktop both timed out. The shell execution reported no host-visible Node process/listener for 3002. The lock file remained held by the isolated server session. The server was not blindly terminated and no lock was deleted.
- The failure therefore appears to be an execution-session/network boundary between the tool-launched server and desktop browser, rather than a confirmed app route or firewall failure. Visual checks are pending until a server and browser share a reachable host/network.

## Checks passed

- Phase 3 baseline checks from the prior close-out: typecheck, ESLint, production build and 10 automated tests passed.
- Prior production HTTP smoke checks: collection/search/home routes responded; all 27 local media files responded; unknown product slugs returned 404.
- GitHub CLI status was checked again: unauthenticated. No remote was configured or created.
- `.gitignore` excludes `node_modules`, `.next`, build output, environment secrets, archives, `photo/`, `recovery/`, and local backup/references folders.
- Created `docs/media-rights-register.csv` with one row for each of the 27 app media files, matched by SHA-256 to the Phase 0 inventory.

## Checks failed or unavailable

- Browser visual QA: unavailable. Edge at `http://127.0.0.1:3002` displayed `ERR_CONNECTION_TIMED_OUT`. This is not a visual pass and no app screenshots were captured or fabricated.
- Responsive layouts at 360, 390, 430, 768, 1280, 1440 and 1920px; nav/menu, filters, search/sort interactions, PDP gallery/zoom, video playback/fallback, keyboard/focus, reduced motion, overflow, console and broken-request inspection: pending because the real browser could not reach the app server.
- A real PDP cannot be QAed because `verifiedProducts` is intentionally empty and the product route allowlist consequently returns 404 for all product slugs.
- Lighthouse/Web Vitals and axe/browser accessibility runs: unavailable; no installed browser test harness was present in the project dependencies and no reachable page was available. No scores are reported.

## Media rights and publication status

- Rights confirmed: **none**. Existing provenance records confirm byte identity for selected copies and describe editorial placement; they do not provide a commercial licence or rights-owner proof.
- Rights unknown: **all 27 app media files**. Creator/generation history, current rights holder, licence evidence and release status are unknown unless an existing note describes only visible subject matter. Brand/logo clearance remains unknown for all assets.
- Publication: **do not publish commercially pending review**. Originals remain outside the app, and no source asset was changed. Register: `media-rights-register.csv`. Technical and legal approval steps: `media-publication-checklist.md`.

## GitHub and release state

- `gh auth status`: not logged in to any GitHub host. No private remote or backup was created.
- To authenticate when ready, run `gh auth login`, then create only a private `atelier-aurelia` repository and push only after verifying ignored/recovered files remain excluded.
- Release readiness is pending until browser evidence exists, visual/functional issues are resolved, rights/release scope is documented, and a private backup plan is in place.

## Phase 3A.1 mobile refinements handoff (2026-11-24)

- Refined the mobile hero to use the existing portrait poster with a portrait-focused crop, stronger text shade and adjusted mobile spacing. Source gates video mounting/playback to widths above 767px; desktop markup and desktop-specific CSS were not changed. The existing `prefers-reduced-motion` and data-saver checks remain active. These are source-level observations only; no browser or playback check was performed.
- Mobile navigation now exposes exactly four groups: By wearer, By gemstone, By material, and By experience. All Jewellery, All Collections, and Search remain available as utility links. An automated test covers the group names and route destinations.
- Verification on 2026-11-24: lint passed; typecheck passed; the existing Node test suite passed 11/11. The production build was attempted but failed when the environment could not fetch Cormorant Garamond and Manrope from Google Fonts. Do not report this close-out build as passing; rerun it in an environment that can resolve Google Fonts or after a separately reviewed font-delivery change.
- No browser automation, browser QA, or screenshot capture was performed. Pending: desktop and mobile visual inspection; genuine responsive screenshots; keyboard/focus checks; browser console and failed-request review; real-browser video playback; media rights and applicable release approval; private GitHub remote/backup.
- Phase 3A and Phase 3A.1 remain open. No Phase 4 work started. `docs/media-provenance.md` was not changed because no media asset or mapping changed.

## Phase 3A.2 offline font reliability (2026-11-24)

- Removed `next/font/google` from `app/layout.tsx`. The layout now uses `next/font/local` with the same Cormorant Garamond editorial face and Manrope interface face, retaining the existing CSS variables and 400/500/600 application weights.
- Both exact Latin variable WOFF2 resources were already present in the ignored Next dev output from the earlier successful font resolution. They were copied unchanged to `app/fonts/`, and SHA-256 checks matched each source and destination. The full SIL OFL 1.1 text and copyright attribution for each family are included. Cormorant Garamond and Manrope OFL terms and attribution were checked against [Fontsource's Cormorant Garamond license record](https://github.com/fontsource/font-files/tree/main/fonts/google/cormorant-garamond) and [Manrope license record](https://github.com/fontsource/font-files/tree/main/fonts/google/manrope). No dependency was added.
- `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd test` (11 passed, 0 failed), and `npm.cmd run build` passed on 2026-11-24. The build ran with all proxy variables pointed to an unavailable local port, confirming font-independent build behavior without relying on external network access. No Google Fonts warnings occurred.
- The production prerender manifest contains `/` and all 17 `/collections` paths. No browser/session HTTP smoke test or visual comparison was performed. Browser layout, genuine screenshots, keyboard/focus, runtime hydration/console, and video playback checks remain pending.
- Media rights and applicable model/property releases remain unknown. The private GitHub code backup was completed on 2026-11-24; see the verification entry below. Phase 3A remains open, and Phase 4 has not started.


## Private GitHub code backup verification (2026-11-24)

- Repository: [`ASHISHDAITH/atelier-aurelia`](https://github.com/ASHISHDAITH/atelier-aurelia); GitHub metadata confirmed visibility `private` and default branch `main`.
- Local GitHub CLI authentication was verified as `ASHISHDAITH`; the active `repo` scope was present. The project remote was configured as `origin` with the HTTPS clone URL.
- `git push -u origin main` completed successfully and pushed the pre-existing commit history. The push uploaded 217 Git objects (31.56 MiB) and set local `main` to track `origin/main`.
- Immediately after the push, `git ls-remote origin refs/heads/main` returned `4437f7fdf08425c9fcc07be7f9f8763393ff99cc`, matching the local `HEAD` commit at that time. `git status --short` returned no changes.
- `git ls-files | Select-String '(^|/)(photo|recovery)/'` returned no matches. This confirms no tracked paths with those directory names; it does not establish an independent backup of the original recovered media.
- Backup scope: the private repository preserves the application source and its existing Git history, including the selected app media copies. The 27 app media files remain marked UNKNOWN in the rights register. The original recovered-media set still lacks a verified separate physical backup. Browser QA and rights/releases remain open; Phase 3A is not closed.

## Phase 3A.3 mobile Gift editorial correction (2026-11-24)

- Gift-only mobile hero uses local derivative AA-0099 (1229x1536), art-directed below 768px; mobile copy is placed below the image on a dark panel. Desktop continues using AA-0001 landscape source and other collections do not receive this responsive override.
- Gift sequence retains AA-0098 preparation then AA-0003 final presentation, with distinct local posters AA-0100 (5.0 sec) and AA-0101 (4.0 sec). Native controls and `preload="none"` remain.
- Regression tests added for video order, poster existence/uniqueness and unchanged non-Gift mappings. Derivative source methods, SHA-256, dimensions and UNKNOWN rights are recorded in media documentation.
- Browser review was not performed: desktop/mobile screenshots, target-width overflow, keyboard/focus, console and video playback remain pending. Rights/releases remain UNKNOWN. Phase 3A is open; Phase 4 has not started.

### Phase 3A.3 command results (2026-11-24)

- `npm.cmd run lint`: passed with no warnings after the decorative image received explicit empty alt text.
- `npm.cmd run typecheck`: passed sequentially. One initial concurrent run overlapped Next route type regeneration and briefly reported a missing `.next` route declaration; the subsequent standalone check passed.
- `npm.cmd test`: 13 passed, 0 failed, including two Gift hero/video mapping regression checks.
- `npm.cmd run build`: passed; Next generated 25/25 static pages, including the collection route set.
- `git diff --check`: passed. No browser visual checks or screenshots were performed; release gates remain open.

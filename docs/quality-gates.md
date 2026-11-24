# Quality Gates

Checks below separate completed command/HTTP evidence from browser and legal review that remains open. No Lighthouse metrics are reported because no valid run was made.

| Gate | Phase 1 evidence | Phase 2 evidence |
|---|---|---|
| TypeScript | Passed | Re-run 2026-11-23: `npm.cmd run typecheck` passed. |
| ESLint | Passed | Re-run 2026-11-23: `npm.cmd run lint` passed. |
| Production build | Passed | Re-run 2026-11-23: `npm.cmd run build` passed; 12 collection paths generated through `generateStaticParams`. |
| Runtime / routes | Homepage, poster and video-range delivery previously returned 200/206. | Re-run against a temporary production preview: home + all 12 collection routes returned HTTP 200; all 27 files under `public/media` returned HTTP 200. Earlier byte-range checks returned 206 for each additional Phase 2 film. |
| Browser layout | Pending in Phase 1 | Still pending. Chrome on the desktop could not connect to the command environment's ready development server (`ERR_CONNECTION_TIMED_OUT`). No desktop/mobile screenshot or interactive browser result is claimed. |
| Accessibility | Static review of landmarks, alt, skip link, native dialog and hero motion fallback. | Native selects and video controls plus explicit result live region are in place. Keyboard/menu, reduced-motion rendering, focus and console QA remain pending. |
| Responsive | CSS breakpoints exist; real viewport check pending. | Real-browser 360–1920px review and horizontal-overflow check remain pending. |
| Media review | AA-0065 source and copy hash match. | All 88 stills were reviewed through the 20 indexed contact sheets. Three temporal samples were decoded from each of ten MP4s and reviewed in a montage. All 21 new copies match source sizes and SHA-256. |
| HTTP media | Phase 1 hero transfer and poster were previously checked. | All 27 app media URLs returned HTTP 200; each of the 9 new Phase 2 MP4s returned HTTP 206 for a byte range; Next image optimization returned HTTP 200. |
| Source integrity | Phase 0 baseline confirmed 98/98 original files unchanged previously. | Read-only equivalent of the recovery integrity check passed: 98/98 source hashes/sizes match baseline, inventory and contact-sheet index. All 27 app copies match source size/SHA-256. The supplied PowerShell script itself could not run under the current execution policy. |
| Security / scope | No raw originals, secrets, remote service, backend or purchase flow. | No external media service or player dependency; only selected copies are in `public`. No Product/Offer schema or product CTA. Inspect final diff and ignored files. |
| Rights and claims | Pending | Pending: original source/license, model/property releases and product identity/specification evidence. Keep all assets marked NEEDS_REVIEW; do not publish commercially until cleared. |
| Performance | No current Lighthouse baseline. | Non-hero MP4 uses native controls and `preload=none`; real browser transfer, autoplay data, LCP/CLS/TBT/FCP remain unmeasured. |
| Git | Phase 1 commits preserved; no remote configured. | Phase 2 diff reviewed and committed as `Complete Phase 2 jewellery catalogue and media architecture`; working tree clean. No remote configured or push made. |
| Independent backup | Pending. | Still pending; local hash verification is not an independent backup. |

## Phase 3 verification

| Gate | Phase 3 evidence |
|---|---|
| TypeScript / ESLint / build | `npm.cmd run typecheck`, `npm.cmd run lint`, and `npm.cmd run build` re-run for Phase 3. |
| Automated behavior | `npm.cmd test`: ten discovery and product-data tests. |
| HTTP routes and local assets | Production preview smoke-tested discovery/search/editorial paths and all 27 media files. Product unknown-slug 404 is enforced before rendering by `proxy.ts`. |
| Browser visual QA | Pending. Local desktop Chrome could not reach the command environment server; no screenshots are claimed. |
| Product data | `verifiedProducts` remains empty; no unverified product listings or prices are exposed. |
| Media rights / claims | Pending review; local product media requires a rights-cleared evidence relationship. |
| Git / remote | Phase 2 baseline retained. Phase 3 local commit made after verification; no remote is configured. |

## Phase 3A release readiness

| Gate | Result |
|---|---|
| Baseline and repository scope | `ed1da94` confirmed at HEAD; `b2c2363` preserved; no user changes were present before this docs close-out. No remote configured. |
| Browser connection diagnosis | `npm run dev` reports ready in its execution session, but desktop Edge and separate PowerShell cannot reach port 3002; no host-visible Node listener on ports 3000–3010. CIM process details are denied by the environment. No firewall setting was changed and no process was blindly terminated. |
| Browser visual / functional QA | Pending. Edge showed `ERR_CONNECTION_TIMED_OUT`; no application screenshot exists. Responsive viewports, interaction, keyboard/focus, media playback, console, and overflow checks remain pending. |
| Product detail | Cannot exercise a valid product page because the verified product dataset is intentionally empty; current product routes correctly return 404. |
| Automated checks | Phase 3 baseline typecheck, lint, production build, and ten tests passed. HTTP route and 27-media checks passed in the prior close-out. No new code changes were made in Phase 3A. |
| Performance/accessibility metrics | Pending. No reachable browser/Lighthouse/axe run or current metrics are available; no scores are inferred. |
| Media technical identity | 27 selected app files SHA-256 match their Phase 0 inventory records (register generated by hash join). |
| Media legal rights | **None confirmed.** All 27 registered assets: creator/generation record, rights holder, licence, brand/logo clearance and applicable releases UNKNOWN. Publication status: do not commercially publish pending review. See `media-rights-register.csv` and `media-publication-checklist.md`. |
| GitHub backup | Pending. `gh auth status` says not logged in; no remote/repository was created. When ready, authenticate with `gh auth login`, then create only a private repository and verify exclusions before push. |
| Phase 3A close-out | Open until real browser evidence, asset approvals, and a private backup are in place. Phase 4 was not started. See `phase3a-release-readiness-report.md`. |

AA-0065 has a source-reviewed start/end pose difference that may make the loop seam visible. The desktop browser and command environment cannot reach one another's local preview, so viewport, keyboard, menu, reduced-motion, focus, console, video playback and screenshot checks remain pending. See `phase2-final-report.md` for the close-out audit and remaining gates.

## Phase 3A.1 mobile refinement verification (2026-11-24)

| Gate | Result |
|---|---|
| Scope review | Five application files changed for the mobile hero and navigation plus the automated destination test. No media files or media provenance were changed. |
| Mobile hero | Source now applies portrait framing and stronger local copy shade at widths up to 767px, and does not mount the video at those widths. Existing reduced-motion and data-saver checks still gate video on larger viewports. This is source inspection, not browser verification. |
| Desktop composition | Desktop hero markup and desktop CSS were not changed. Actual desktop appearance and playback remain unverified. |
| Mobile navigation | Four groups are encoded in site configuration and covered by a test: By wearer, By gemstone, By material, By experience. Existing collection/search destinations are retained in the configuration. |
| ESLint | `npm.cmd run lint` passed on 2026-11-24. |
| TypeScript | `npm.cmd run typecheck` passed on 2026-11-24. |
| Production build | Attempted on 2026-11-24; failed because the environment could not fetch Cormorant Garamond and Manrope from `fonts.googleapis.com`. This is an environment/network failure; no successful build is claimed for this close-out. |
| Automated tests | `npm.cmd test`: 11 passed, 0 failed on 2026-11-24. |
| Browser and responsive evidence | Not performed by instruction. Desktop/mobile visual review, genuine screenshots, keyboard/focus, console, overflow, and real-browser video playback remain pending. No screenshots are claimed. |
| Publication gates | Media rights and applicable releases remain unknown for all 27 registered assets. The private GitHub code backup was completed on 2026-11-24; independent original-media backup remains pending. Phase 3A and Phase 3A.1 remain open; Phase 4 has not started. |

## Phase 3A.2 offline font reliability (2026-11-24)

| Gate | Result |
|---|---|
| Font files | Two Latin variable WOFF2 files copied byte-for-byte from the existing Next-generated font resources. SHA-256 matched source/destination: Cormorant Garamond `5D618C462B7A5B74F442E1548880086AF71764D9CC7D35C16AB45353DA934621`; Manrope `8BD97E6BBBC1F602A8F791530EED1064C9A357D5731BBC76E3FC587FB068728F`. Files have valid `wOF2` signatures. |
| License | Cormorant Garamond and Manrope are distributed under SIL OFL 1.1. Full license and family attributions are committed under `app/fonts/`. No font package dependency was added. |
| Implementation | `app/layout.tsx` uses `next/font/local`; repository source no longer imports `next/font/google` or references Google Fonts URLs. Design tokens, CSS font variables and existing 400/500/600 usage are preserved. |
| ESLint | `npm.cmd run lint` passed on 2026-11-24. |
| TypeScript | `npm.cmd run typecheck` passed on 2026-11-24. |
| Automated tests | `npm.cmd test`: 11 passed, 0 failed on 2026-11-24. |
| Offline production build | `npm.cmd run build` passed on 2026-11-24 with `HTTP_PROXY`, `HTTPS_PROXY` and `ALL_PROXY` pointed to an unavailable local port. No Google Fonts download or font loading warning occurred. |
| Route output | Production prerender manifest includes `/` and all 17 `/collections` paths. This confirms generated build routes; a browser/session HTTP smoke test was not run. |
| Browser/publication gates | Visual comparison, desktop/mobile browser QA, hydration/runtime console and video checks remain pending, along with media rights/releases. The private GitHub code backup is complete; independent original-media backup remains pending. Phase 3A remains open; no Phase 4 work started. |


## Private GitHub code backup verification (2026-11-24)

| Check | Result |
|---|---|
| Repository | `ASHISHDAITH/atelier-aurelia`, verified private, default branch `main`. |
| Authentication | GitHub CLI authenticated as `ASHISHDAITH` with `repo` scope. |
| Initial push | `git push -u origin main` succeeded; 217 objects / 31.56 MiB uploaded and upstream tracking configured. |
| Remote ref | `git ls-remote origin refs/heads/main` returned `4437f7fdf08425c9fcc07be7f9f8763393ff99cc`, matching local `HEAD` at push time. |
| Working tree | `git status --short` returned no entries after the push. |
| Original media folders | The tracked-path check for `photo/` and `recovery/` returned no matches. The original recovered-media set still has no verified independent physical backup. |
| Publication status | All 27 app media files remain UNKNOWN in the rights register. Private code backup does not grant publication rights or clear the media for commercial use. |

Browser visual/interaction QA and media rights/releases remain open; Phase 3A is not closed.

## Phase 4A performance verification (2026-11-24)

| Gate | Actual result |
|---|---|
| Baseline | Clean archive of `42b6ce1`; production build and 30 Lighthouse audits (5 routes × desktop/mobile × 3 runs). |
| Final audit | Same browser, host, production mode, simulated mobile and audit procedure; 30 final reports. Medians and full route/profile values are in `docs/phase4a-performance-report.md`; raw reports are in `docs/performance/evidence/lighthouse-baseline.tar.gz` and `lighthouse-final.tar.gz`. |
| Lighthouse browser | Chrome Headless 158 / Lighthouse 13.6.0. No failed network requests in the final audit set. These are lab metrics, not field CWV or INP. |
| Lint | `npm.cmd run lint` passed in a clean archive checkout of the baseline plus final source. |
| TypeScript | `npm.cmd run typecheck` passed in the same clean checkout. |
| Automated tests | `npm.cmd test`: 13 passed, 0 failed. |
| Production build | `npm.cmd run build` passed; Next generated all 25 static pages and route outputs. |
| Production HTTP/cache smoke check | HEAD returned 200 for home, local font, Next-optimized image and hero MP4. Observed headers and caveats are recorded in the performance report. |
| Measured corrections | Mobile two-column image `sizes` corrected; route LCP images are eager and high priority; duplicate eager native video poster fetches removed while separate optimized poster images and Gift poster mappings remain. Collection image transfer decreased 76–89% for the audited mobile routes. |
| Primary worktree install limitation | `npm.cmd ci` failed with Windows `EPERM` unlinking the existing Next SWC binary. No dependency lockfile changes were made. Reproducible checks/build/audits completed in a clean archive checkout of the identical baseline and source. |
| Remaining performance limits | Final simulated-mobile LCP medians: Home 2,938 ms and Gifts 3,075 ms. Women (2,152 ms) and High Jewellery (2,136 ms) meet the lab diagnostic threshold. Mobile TBT/score was noisy. Desktop hero autoplay media remains a measured, timing-variable exception. No field INP claim. |
| Browser/publication gates | Manual desktop/mobile visual inspection and genuine screenshots remain deferred; keyboard/focus, console and real video playback are pending. Rights/releases remain UNKNOWN for all 27 media files; independent original-media backup remains pending. Phase 3A is open; no Phase 4B/4C/4D work started. |

## Phase 3A.3 Gift mobile correction

Source inspection confirms the desktop hero still uses the original AA-0001 landscape asset; the mobile `<picture>` selects AA-0099 up to 767px. This is not visual browser verification. Manual Edge checks remain required: inspect `/collections/gifts` at 1440x900, 390x844 and 360x800, plus widths 320, 360, 375, 390, 414 and 430px; check framing, copy panel, no horizontal overflow, both poster frames, user-initiated playback, keyboard/focus, console and reduced-motion behavior. Capture genuine desktop/mobile screenshots. No browser automation or screenshots were performed. Rights and releases remain UNKNOWN.

### Phase 3A.3 automated verification (2026-11-24)

| Gate | Actual result |
|---|---|
| ESLint | `npm.cmd run lint` passed with 0 warnings after adding an explicit decorative `alt=""`. |
| TypeScript | `npm.cmd run typecheck` passed. A first overlapping run raced `next build` while `.next` route types were regenerating; the sequential rerun passed. |
| Automated tests | `npm.cmd test`: 13 passed, 0 failed (11 existing plus 2 Gift media regression tests). |
| Production build | `npm.cmd run build` passed. Next generated 25/25 static pages, including the collection route set. |
| Git whitespace | `git diff --check` passed; Git reported expected working-copy LF-to-CRLF normalization notices. |
| Browser evidence | Not performed. Genuine screenshots, viewport overflow, keyboard/focus, console and real video playback remain pending. |

## Phase 4C — Private selection and comparison

- Feature checks use test-only verified product fixtures. The production `verifiedProducts` list remains empty and the active-product selection boundary is derived from the existing validator.
- `npm.cmd run lint` passed; `npm.cmd run typecheck` passed; `npm.cmd test` passed 35/35; `npm.cmd run build` passed and generated 27 static/prerender outputs; Phase 4B `npm.cmd run security:smoke` passed. These checks ran in the clean Phase 4A verification checkout because the primary worktree's installed ESLint/SWC dependencies are unavailable after the prior Windows EPERM issue.
- Production HTTP checks confirmed `/selection` and `/selection/compare` return 200; unknown product and collection paths return 404. All four returned the expected `nosniff` and report-only CSP headers.
- Manual viewport/layout and keyboard/focus checks are recorded separately from automated checks. A populated live tray cannot be demonstrated until verified products are approved; do not fabricate screenshots.
- Phase 3A browser screenshots, media rights/releases and independent original-media backup remain pending. No Phase 4D, Phase 5 account or checkout work is included.
- `git diff --check` result is recorded with the Phase 4C commit.

## Phase 4B — Security audit (2026-11-24)

- Scope: static editorial storefront; no account, API, payment, database, booking, persistent user input or external integrations. Search query is bounded and rendered through React escaping. No dynamic filesystem/media path mapping or redirect sink was found.
- `npm ls --all --parseable`: exit 0, 367 package entries. `npm audit` and `npm audit --omit=dev`: exit 0, zero advisories at all severities.
- Lint, typecheck, 18 automated tests, production build (25 static pages), and `security:smoke` passed in the clean archive checkout used for Phase 4A. The primary worktree's existing Windows SWC installation was not reused because of its recorded EPERM issue.
- Production smoke covered route status, security headers, XSS escaping and bounded query display, redirect-like input, image optimizer allowlist, and local image/video HEAD requests.
- Headless Chrome observed 17 CSP inline-script notices, all under `Content-Security-Policy-Report-Only`; no non-CSP page-console entries were observed. CSP remains report-only pending a nonce-compatible rendering design. HSTS remains pending HTTPS/domain deployment.
- Manual browser screenshots/interaction QA and Phase 3A publication gates remain pending. See the security report for detail and limitations; this audit is not a penetration test.

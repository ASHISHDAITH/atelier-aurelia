# Quality Gates

## Phase 31.1 Cross-Platform Backup Path Validation Gate (2026-12-16)
1. **Platform-Independent Destination Validation (`scripts/phase25/validate-backup-manifest.mjs`):** `isUnsafeDestinationPath` classifies Windows (`path.win32`) vs POSIX (`path.posix`) paths deterministically by string syntax, blocks UNC shares, pre-normalized `..` segments, POSIX backslashes, and separator-aware protected-root collisions across Windows and Linux (`lib/backup-manifest.test.mjs`).

## Phase 31 Consolidated Readiness Gate Runner (2026-12-16)
1. **Single-Command Evidence Revalidation (`scripts/phase31/run-release-readiness-gate.mjs` + `lib/phase31-readiness.test.mjs`):** Executes all Phase 21/24/25/27/29/18F checks plus live Windows storage discovery cleanly into `docs/phase31/phase31-readiness-summary.json` (`finalDecision: NO-GO — COMMERCIAL LAUNCH BLOCKED`).

## Phase 30 Evidence Closure & Commercial Readiness Gates (2026-12-16)
1. **Per-Route Coverage Accounting (`docs/phase30/media-coverage-by-route.csv`):** Reconciles all `80` `validate-image-coverage.mjs` findings individually while keeping `OEI-0001`–`0004` (`CC0 1.0`) and `17` `MET-*` (`CC0`) strictly separate from Pexels counts (`lib/phase30-closure.test.mjs`).
2. **Readiness Level Separation (`docs/phase30/commercial-readiness-closure-matrix.csv`):** Separately tracks implementation completion, evidence receipt, verification, owner approval, public use eligibility, and commercial launch status (`NO-GO — COMMERCIAL LAUNCH BLOCKED`).

## Phase 29 Unified Commercial Readiness Closure (2026-12-16)
1. **100% Approved Public Visual Policy (`lib/phase29-closure.test.mjs`):** Public routes and components under `app/` and `components/` render `0` `UNKNOWN`, `0` `HOLD`, and `0` `REJECT` assets (`33/33 APPROVED` only), verified automatically alongside `scripts/phase29/verify-phase29-intake.mjs`.
2. **Unified Commercial Blocker Dashboard (`docs/phase29/commercial-release-closure-matrix.csv`):** Separately tracks `EngineeringComplete`, `EvidenceReceived`, `EvidenceIndependentlyVerified`, `OwnerApprovalReceived`, `PubliclyPublishable`, and `CommerciallyLaunchReady` across all 4 workstreams (`NO-GO — COMMERCIAL LAUNCH BLOCKED`).

## Phase 28 Final Commercial Launch Certification (2026-12-14)
1. **Master Release Verdict:** **`NO-GO — COMMERCIAL LAUNCH BLOCKED`** (`docs/phase28/commercial-launch-certification.csv`, `23` gates: `3` `PASS`, `5` `PASS WITH LIMITATION`, `15` `BLOCKED — OWNER ACTION REQUIRED`, `0` `FAIL`).
2. **Enforced Certification Invariants (`lib/phase28-certification.test.mjs`):** `verifiedProducts` and `publishedProductSlugs` stay empty, `evaluateIndexingGate().indexable` stays `false`, `107`-row `media-asset-disposition-register.csv` allows `0` rendered `REJECT` assets while retaining `FEI-0041` on `HOLD`, and commercial blockers remain explicit in CSV evidence.
3. **Required Before Re-Certification (`docs/phase28/phase28-owner-actions.md`):** Independent encrypted `CLASS A`/`B` backups + BitLocker verification, verified legal entity & policy routes, complete media clearances & `80` coverage findings closed, verified owner SKU dossier, and production hosting/domain/DNS/TLS/HSTS/monitoring.

## Phase 27 QA, performance & accessibility gates (2026-12-14)
1. **WCAG 2.2 AA & Semantic Parity:** `axe-core` across primary categories (`1440x900`, `390x844`) maintains `0` violations; `BrandLockup`, hero toggles, and editorial cards preserve visible-label-in-name parity (`lib/phase27-qa.test.mjs`).
2. **Lab Performance & Stability:** Desktop/mobile primary lab targets stay within `LCP <= 2500 ms` (`<= 264 ms` local) and `CLS <= 0.1` (`0` across all routes), with single `<h1>` and mobile reduced-motion video suppression intact. Field CrUX data stays marked unavailable until live domain deployment.
3. **12-Viewport Zero-Overflow Matrix:** `scripts/phase27/run-phase27-qa.mjs` enforces `0` horizontal overflows (`1920x1080` down to `320x720`), `0` broken visible images, and `0` console/network errors.

## Phase 26 production infrastructure & security gates (2026-12-14)
1. **Enforced CSP & Isolation Headers:** `lib/security-config.ts` enforces `Content-Security-Policy`, `COOP: same-origin`, `CORP: same-origin`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`. HSTS (`max-age=31536000`) stays off unless `ATELIER_ENABLE_HSTS=true` and `isVerifiedCanonicalOrigin()` pass.
2. **Prelaunch Indexing Lock:** `evaluateIndexingGate()` keeps `/robots.txt` `Disallow: /` and `/sitemap.xml` empty until canonical HTTPS domain, HSTS, search opt-in, and Phase 28 approval all evaluate `true`.
3. **Zero-Vulnerability Baseline & CI Gate:** `npm audit --omit=dev` passes cleanly (`0` vulns) and `.github/workflows/ci-security.yml` enforces lint, typecheck, unit tests, build, whitespace hygiene, intake boundary, heritage integrity, and live `security:smoke`.

## Phase 25 backup & disaster recovery gates (2026-12-14)
1. **Honest Destination Classification:** `scripts/phase25/backup-common.psm1` classifies targets into `CLASS A`–`CLASS D` and refuses (`exit 2`) to treat same-drive paths (`C:\jwellery\recovery`, `$env:TEMP`) as independent physical or offsite backups.
2. **UTF-8 & Byte-for-Byte Fidelity:** Archive creation (`ZipFile`, UTF-8 `NoCompression`) and PowerShell manifest I/O (`UTF-8` without BOM) preserve all Unicode filenames (`U+2026` ellipsis in `C:\jwellery\photo`) and verify every file via `SHA-256`.
3. **Secret & Traversal Prevention:** `validate-backup-manifest.mjs` and `lib/backup-manifest.test.mjs` reject `.env*`, keys, `.cache/`, `.vercel/`, `startup-logs/`, traversal (`..`), and destination collisions with source roots.
4. **Restore Drill Gate:** Every backup must pass `restore-drill.ps1` checksum reconciliation and isolated application build/test verification before being considered recoverable.

## Phase 24 catalogue integrity gates (2026-12-14)
1. **Empty Catalogue Guardrails:** `verifiedProducts` (`lib/catalogue.ts`) and `publishedProductSlugs` (`lib/security-config.ts`) stay `[]` until owner-approved primary evidence is verified via `.cache/phase24-owner-intake/`.
2. **Allow-Listed Publication Gate (`evaluatePublicationGate`):** Every record defaults to `NOT VERIFIED`; contradictions (`platinum` + `18k`, held `AA-\d+` / `FEI-0041` / Adobe Stock IDs, missing `certificationBody`, unsafe markup) yield `REJECTED`.
3. **Structured Data & Privacy:** `sanitizePublicProduct()` strips `ownerApproval` and internal `reviewerId`; `buildVerifiedProductJsonLd()` emits `null` while empty (`0` `<script type="application/ld+json">` tags on empty-catalogue routes).
4. **Intake Separation Gate:** `scripts/phase24/verify-owner-catalogue-intake.mjs` asserts `exposedPrivateDirsInPublic === 0` and clean schema parsing.

## Phase 23 readiness gates (2026-12-14)

See [`docs/phase23/phase23-completion-report.md`](phase23/phase23-completion-report.md) for complete Phase 23 media acquisition, Wikimedia Commons screening, and browser evidence. Current strict `validate-image-coverage.mjs` exit `1` (`80` Pexels findings) remains unchanged while `4` verified Wikimedia `CC0 1.0` studio stills (`OEI-0001`–`OEI-0004`) now render on matching collection & occasion pages (`lint`, `typecheck`, `39/39` tests, `next build` `I_qlPrCv0VSRLTEEWvKen`, `register-phase18f9 --dry-run`, `security-smoke-test`, and Chrome CDP QA all passed).

## Phase 20 readiness gates (2026-12-14)

See [`docs/phase20/phase20-completion-report.md`](phase20/phase20-completion-report.md) for complete evidence paths.

| Gate | Status | Verified evidence / exact blocker |
| --- | --- | --- |
| ESLint / TypeScript / Tests / Build | PASS | `npm.cmd run lint`, `tsc --noEmit`, `39/39` tests, `next build` (`83` entries), and `git diff --check` passed cleanly. |
| Security smoke / Maison / Heritage | PASS | `security-smoke-test.mjs`, `verify-maison-build.mjs`, and `verify-open-access-heritage.mjs` (`22/22` Met originals, `17` curated CC0) passed. |
| Browser responsive & interactive QA | PASS | Headless Chrome CDP passed `7` homepage viewports (`360–1920px`) + `24 × 3` subpage checks (`0` overflow, `0` broken images, `0` console/page/network errors, `0` salon wording). |
| Image coverage validator (`validate-image-coverage.mjs`) | BLOCKED (80 findings) | Fail-closed exit `1` preserved (`36/67` routes mapped; `12` approved distinct Pexels photos mapped across fitting collection & occasion routes; `80` findings remain vs strict 15-image per-group minimum). |
| Commercial media rights (`AA-*`, `FEI-0041`, Adobe, unregistered) | BLOCKED | `30` `AA-*` remain `UNKNOWN`, `7` Adobe Stock remain `HOLD`, `FEI-0041` remains `HOLD`, `8` unregistered originals remain `HOLD`/`EXCLUDED`. |
| Verified product catalogue (`verifiedProducts`) | BLOCKED (Empty `[]`) | Zero owner SKU/pricing/purity/gemstone records in repo; safeguard intact. |
| Off-machine backup / production TLS/RUM | BLOCKED | Local TAR + `media-backup-manifest.json` + `6/6` SHA-256 restore verified (`198` repo files + `98` master files); only `C:\` mounted so separate physical backup & DNS/TLS/HSTS require owner action. |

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

## Phase 6 — Final QA (2026-11-25)

| Gate | Actual result |
|---|---|
| Baseline | Branch `feat/phase-4c-private-selection`, HEAD `0e86361`; working tree was clean at inspection. Checks ran in a 105-tracked-file synchronized source checkout because the main checkout lacked a usable dependency installation. No Git history/remote operation occurred. |
| ESLint / TypeScript | `npm.cmd run lint` passed; `npm.cmd run typecheck` passed. |
| Automated tests | `npm.cmd test`: 35 passed, 0 failed. Existing tests cover discovery/search/facets/sort, route validation, media gating, selection persistence/limits and comparison values. |
| Production build | `npm.cmd run build` passed and generated 27 static/prerender outputs without build warnings. Local Cormorant Garamond and Manrope loaded through `next/font/local`. |
| Security smoke | `npm.cmd run security:smoke` passed against production. CSP remains report-only; HSTS remains absent until HTTPS is configured. This is not a penetration test. |
| Route HTTP | 20 valid page routes returned 200; unknown collection and product routes returned 404. All 30 files under `public/media` returned HTTP 200 to HEAD. Static source scan found 30 media references with no missing local targets. |
| Source/secrets | No tracked `photo/`, `recovery/` or `.env` paths; no high-confidence secret-pattern hits; no production source-map files. |
| Browser evidence | 16 genuine Microsoft Edge production screenshots use exact CSS viewport emulation; filenames record route and viewport. Mobile overflow checks at 320, 360, 375, 390, 414 and 430 px found none; tablet/laptop/desktop/large-desktop screenshots were also captured at 768, 1280, 1440 and 1920 px. See `phase6-final-qa-report.md` and `phase6/evidence/screenshots/`. |
| Keyboard and axe | Skip link focused visibly and moved to main; mobile menu opened with Enter, Escape closed it and restored focus. Axe WCAG 2 A/AA, 2.1 AA and 2.2 AA scans covered eight desktop routes, five mobile routes and the open mobile menu. Initial text contrast violations were corrected; all 14 follow-up states reported zero violations. Axe incomplete/manual-review items remain; no WCAG conformance claim is made. |
| Video | Desktop AA-0065 played muted and inline; reduced motion kept the poster and omitted hero video. Mobile Gifts AA-0098/AA-0003 were unloaded before activation (`preload=none`) and both played after activation. Data-saver emulation, network-failure fallback and AA-0065 loop-seam owner approval remain unverified. |
| Console/network | Final Edge route/screenshot sequence: zero runtime exceptions and zero non-abort failed requests. Earlier `ERR_ABORTED` events occurred during deliberate route changes. |
| Performance | Three unthrottled local Edge runs recorded median TTFB 6.4 ms, DOMContentLoaded 66.4 ms, load 96.8 ms, LCP observer 96 ms, CLS 0.000, total transfer 337,503 bytes, JS transfer 161,602 bytes and initial desktop hero-video transfer 21,821 bytes. Local lab measurements only; no field INP/RUM or Lighthouse result. |
| Dependency audit | Current full and production-only `npm audit` could not reach `registry.npmjs.org` (`ENOTFOUND`). The 2026-11-24 zero-advisory result is historical, not a current audit. Retry when DNS/network access is available. |
| Media inventory and rights | The rights register has 30 entries (the prior 27 plus three derivatives); all 30 remain `UNKNOWN — do not publish commercially pending review.` Historical reports retain their dated counts. |
| Independent media backup | Pending. Prior inventory remains 98 source files / 123,835,703 bytes. No external-device backup or restore test was verified; original media was not touched. |
| Release decision | Engineering QA is complete for the tested local build with the limitations above. Phase 3A remains open for remaining publication gates. Commercial launch is **NOT CLEARED**. Phase 4D and Phase 5 remain deferred. |

## Phase 7 — Release evidence and launch authorization (2026-12-10)

**Decision: NOT READY — EVIDENCE GATES OPEN.** The Phase 6 engineering checks and screenshots are historical, not rerun. Phase 7 made no application or media changes and no commit, deployment, or remote Git operation.

- Independent media backup is blocked: Windows denied CIM-backed disk/volume enumeration, so no separate physical device could be verified. No copy or restore was attempted.
- All 30 registered media assets remain UNKNOWN; no commercial clearance evidence was located.
- npm ping and both vulnerability audit attempts failed with ENOTFOUND at registry.npmjs.org. The dependency tree command completed, but that is not an audit.
- Manual accessibility review is blocked because the computer-use layer could not verify the current Edge URL before interaction. Phase 6 Axe incomplete items were not retained with rule IDs.
- Field performance is unavailable: the configured base URL is an example placeholder and no active RUM or real-origin data was found.
- Phase 3A remains open. Keep commercial publication blocked until evidence gates are completed.

## Phase 8 — External evidence and release-gate resolution (2026-12-10)

- [ ] Independent backup and restore remain blocked: read-only inventory found only internal NVMe disk 0 containing C:. Current originals match the pre-existing recovery manifest 98/98, but no independent copy exists.
- [ ] Media rights remain open: all 30 register entries remain UNKNOWN; no supporting rights or release package was found.
- [x] npm registry access was restored for the authorized check. Two compatible development transitive dependencies were fixed; full and production audits now report zero vulnerabilities, and npm ls --all passes.
- [ ] Browser/accessibility remains open: current production build loaded at verified local URL; route/media/security checks passed. User stopped Computer Use before keyboard review or Axe scan; console and screenshot evidence remain absent.
- [ ] Field performance remains unavailable without a real authorized origin or RUM source.
- [ ] Phase 3A and commercial release remain NOT READY. Phase 4D and Phase 5 remain deferred.
- [x] No commit, remote change, deployment, or original-media write occurred.
## Phase 9 — Final evidence verification (2026-12-10)

- [ ] Independent backup remains BLOCKED: read-only inventory again found only internal NVMe disk 0 containing C:. No backup or restore was attempted.
- [ ] Media rights remain BLOCKED: all 30 assets remain UNKNOWN; see docs/phase9/media/media-rights-final-review.csv.
- [ ] Accessibility remains PENDING: the Phase 9 brief requires separate browser authorization, which has not been provided. No Phase 9 Axe scan or manual review is claimed; Phase 8 physical Escape stop remains respected.
- [x] Current npm ping, full audit, production-only audit and npm ls --all passed; both audits report zero vulnerabilities.
- [ ] Field performance remains UNAVAILABLE; only the placeholder metadata origin is configured, with no RUM/CrUX evidence.
- [x] Phase 8 engineering regression remains historical; no Phase 9 app or dependency change was made.
- [ ] Phase 3A remains OPEN. Final release status: NOT READY — EVIDENCE GATES OPEN.

## Phase 10 — Release evidence intake (2026-12-10)

- [ ] Independent backup: current read-only inventory again finds only internal NVMe disk 0 containing C:. No copy attempted.
- [ ] Restore test: not run; no independent backup exists.
- [ ] Rights: all 30 media assets remain UNKNOWN; see docs/phase10/media-rights-evidence-intake-checklist.csv.
- [x] Dependency audit: carry forward Phase 9 zero-vulnerability audits; lockfile has not changed since then.
- [ ] Accessibility/Axe: pending explicit browser authorization; user-led checklist prepared. No Edge or Computer Use action taken.
- [ ] Field performance: unavailable; placeholder metadata origin only.
- [ ] Phase 3A remains OPEN; commercial release decision remains NOT READY — EVIDENCE GATES OPEN.
- [x] Existing Phase 6–9 changes and evidence preserved; no code/dependency change, commit, deployment, or external contact.

## Final remediation status (2026-12-10)

- HTTP verification found that the `/collections/gifting` redirect alias was blocked by the request-time allowlist. The alias is now explicitly allowlisted separately from canonical catalogue slugs, and the security tests cover its 308 redirect.
- Current ESLint, TypeScript, 35 tests, production build, security smoke, 20 valid routes, two expected 404s, gifting redirect, and 30 media HEAD checks passed against the synchronized production build.
- Phase 9's zero-vulnerability npm audits are carried forward because the lockfile has not changed since.
- Keep `verifiedProducts` empty.
- Release gates remain open: independent backup/restore, all 30 media rights, browser/manual accessibility and fresh Axe evidence, and an authorized real origin for field performance.
- Final decision: **NOT READY — EVIDENCE GATES OPEN**. See `final-remediation-report.md`, `final-release-blockers.md`, and `final-verification-matrix.csv`.

## Phase 12 rights evidence gate (2026-12-10)

- [x] Evidence-intake exercise: all 30 assets have a working master row, source-defined placement, asset-specific missing-evidence list, and individual report/request.
- [x] Application-copy SHA-256 checks match provenance: 30/30.
- [ ] Documentary commercial clearance: 0 approved, 0 restricted, 30 UNKNOWN. No new licence or release evidence was supplied or located in the inspected records.
- [ ] Commercial media publication remains blocked until every used asset is supported for its exact placement, territory, term, derivative use and applicable releases.
- See `phase12/phase12-rights-clearance-report.md` and `phase12/clearance-summary.md`.

## Phase 14 toolchain and verification update (2026-12-11)

| Gate | Current result |
| --- | --- |
| Primary npm toolchain | Restored with `npm ci`; exact package-lock hash preserved. Node v26.13.1 / npm 11.20.0. |
| Lint / TypeScript / tests / build | Passed; 35 tests. Production build generated 27 pages. |
| Dependency audit | Full and production-only audits: 0 vulnerabilities. npm emitted a deprecation notice for the locked ESLint 9.39.5; no upgrade was made. |
| Media integrity | 30/30 app copies match Phase 12 register SHA-256. This does not grant rights. |
| HTTP route/security/media checks | Pending. Production server started at 127.0.0.1:3100, but command-sandbox requests timed out. Build routes are not a substitute for HTTP responses. |
| Browser visuals/screenshots | Pending. Codex isolated browser service timed out before a tab opened. No Edge control or Phase 14 screenshots. Use `phase14/visual-verification-report.md` for the user-led checklist. |
| Keyboard/focus, console, video and Axe | Pending; no rendered browser verification is claimed. |
| Independent 98-file backup and restore | Pending. |
| Commercial rights | All 30 remain UNKNOWN; publication blocked. |
| Release status | Phase 3A OPEN; NOT READY. Phase 4D/5 remain deferred. |

Full Phase 14 details are in `phase14/phase14-verification-report.md` and `phase14/remaining-issues.md`.

## Phase 15 manual browser QA handoff (2026-12-11)

| Gate | Current result |
| --- | --- |
| Production build | Phase 14 build ID `wEY3tcL5CBjIyjtgjGHLR`; no Phase 15 source change. |
| Server process / URL | Prior start session printed `Ready` at `http://127.0.0.1:3100`; current OS listener/PID and HTTP response cannot be verified from this sandbox. User must confirm the URL manually in a new Edge tab. |
| Edge visual QA/screenshots | NOT TESTED. No browser automation or screenshot capture. User-led route/viewport steps in `phase15/visual-verification-report.md`. |
| Console/network and HTTP routes | NOT TESTED; loopback calls time out from the execution environment. |
| Keyboard/accessibility/Axe | NOT TESTED; no Edge or extension inspection. No Axe output file exists. |
| Video playback | NOT TESTED in browser. |
| Rights and original media backup/restore | All 30 rights remain UNKNOWN; 98-file independent backup and restore remain pending. |
| Release | Phase 3A OPEN; commercial publication NOT CLEARED; Phase 4D/5 deferred. |

See `phase15/phase15-browser-qa-report.md`, `phase15/browser/server-verification.md`, `phase15/browser/console-and-network-report.md`, `phase15/accessibility/manual-review.md`, and `phase15/visual-acceptance-report.md`.

## Phase 16 collection discovery (2026-12-11)

| Gate | Result |
| --- | --- |
| Structured wearer / occasion / expression / Current Edit taxonomy | Implemented and covered by `lib/collection-discovery.test.mjs`; route validation is part of the module. |
| Existing collection routes and `/collections/gifting` 308 alias | Existing routes remain in the production build; source-level compatibility tests pass. HTTP redirect response is pending because the command session cannot reach loopback. |
| Search and product catalogue integrity | Existing product search code retained. `verifiedProducts` remains empty. |
| Editorial cross-filters | Implemented against current editorial tags only; empty combinations are explained. |
| Lint / TypeScript / tests | ESLint passed; TypeScript passed; 39/39 tests passed. |
| Production build | Passed; 83 pages generated, including 51 discovery routes. |
| Security smoke / HTTP response headers / redirect response | Smoke script and direct HTTP route requests timed out to `127.0.0.1:3005` from the separate command session even though `next start` reported ready. HTTP headers and 308 response remain unverified. |
| Editorial media file presence | 26 unique referenced image/video/poster paths checked; all files exist. This is not rights clearance. |
| Responsive screenshots and visual/accessibility acceptance | Pending at 360×800, 390×844, 430×932, 768×1024, 1280×800, 1440×900 and 1920×1080. No screenshots are claimed. |
| Media rights / original-media backup | All 30 assets remain UNKNOWN; commercial publication is NOT CLEARED. Independent backup and restore remain pending. |
| Git | Existing dirty Phase 6–15 work is preserved. No files staged, no commit, push, merge, rebase, reset, deployment or publication. |

Implementation and source-level design notes are in `phase16/`. Automated checks do not substitute for genuine browser review or release clearance.

## Phase 17 runtime gates (2026-12-12)

- [x] Lint, TypeScript, 39 tests and production build (83 pages).
- [x] 51 discovery routes checked for HTTP status, title, canonical, heading/content markers, related links and asset relationships.
- [x] Cross-filter runtime cases 7/7; security smoke; response headers; media delivery for all 30 registered files; video byte ranges 3/3.
- [ ] Visual review and genuine desktop/mobile screenshots — isolated browser connection timed out; use Edge manually.
- [ ] Keyboard/focus, console/network, video decode/playback, reduced-motion/data-saver and fresh Axe scan.
- [ ] Commercial rights/release review for all 30 assets (UNKNOWN) and independent backup/restore for 98 originals.
- [ ] Phase 3A closure and publication authorization. Phase 3A remains OPEN; commercial publication NOT CLEARED.
## Phase 18 status (2026-12-12)

- [x] Phase 17 engineering/runtime results carried forward; current production build ID 1PE5NXO1j6dh0KgmznSt9.
- [ ] Current Edge page load, visual review and genuine screenshots; user must confirm http://localhost:3005 loads first.
- [ ] Keyboard/focus, manual accessibility, Axe, console/network and actual video playback.
- [ ] Independent media backup/restore and documentary rights for all 30 assets (all UNKNOWN).
- [ ] Field data and release-owner authorization.
- Phase 3A remains OPEN; commercial publication NOT CLEARED. See docs/phase18/phase18-final-acceptance-report.md.

## Phase 18A design refinement (2026-12-12)

- [x] Lint, TypeScript, 39 tests and production build passed; 83 pages generated, build ID `f6FlCpSy7iWiODhmiokHn`.
- [x] Static route inventory: 51 valid discovery routes, no taxonomy issues; `verifiedProducts` count remains zero.
- [x] App media integrity: 30/30 SHA-256 values match the Phase 12 register. Rights are still UNKNOWN for 30/30.
- [ ] HTTP route/security smoke against the refined build was not rerun; no current project listener was visible from the command environment and no server was started.
- [ ] Manual Edge desktop/mobile visual acceptance and post-change screenshots; keyboard/focus, screen-reader/Axe, console/network and actual video playback.
- [ ] Documentary rights/release evidence, independent original-media backup/restore, production origin/HTTPS, field performance and production security.
- Phase 18A is PASS WITH OPEN ITEMS. Phase 18/Phase 3A remain OPEN; commercial publication is NOT CLEARED. No Git stage/commit/push/merge or deployment occurred.

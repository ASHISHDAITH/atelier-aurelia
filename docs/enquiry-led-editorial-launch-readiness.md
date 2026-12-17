# Atelier Aurelia — Commercial Retailer Launch Readiness (Historical Assessment)

> **Scope correction — 17 December 2026:** The owner clarified that Atelier Aurelia is a client-facing concept demo created by AESTHENIXtech, not a real jewellery retailer. This document is retained as a **historical production-retailer readiness assessment only**. Its NO-GO decision applies to operating a real retailer and does not govern demo distribution. The active shareability checklist is [docs/demo-distribution-readiness.md](demo-distribution-readiness.md). Retailer legal identity, customer enquiry delivery, retailer policies, product/checkout setup and commercial launch approval are not required for the static demo and must remain out of scope unless the project is separately commissioned as a real store.


**Decision recorded:** 17 December 2026  
**Selected model:** Enquiry-led editorial  
**Release status:** **NO-GO — owner evidence, enquiry delivery, independent backup and hosting validation remain open**

This decision supersedes the earlier `UNDECIDED` launch-model field in the Phase 31 snapshot. It does not authorize publication, indexing, sale, collection of personal information, or commercial release.

## 1. Approved first-release scope

The first release is an editorial presentation of Atelier Aurelia. Visitors may read about the house and explore editorial collection themes, then contact the business through a verified enquiry channel once that channel is built and approved.

The following remain out of scope:

- Public SKUs, product availability, product prices, metal or gemstone specifications, certifications and inventory claims.
- Cart, checkout, payment collection, order processing and delivery promises.
- Product detail publication until genuine owner records and media evidence exist.

Keep `verifiedProducts = []` and `publishedProductSlugs = []`. Keep product routes closed by the current allowlist. Do not create sample products or placeholder commercial claims to fill the catalogue.

## 2. Business identity and enquiry channel

### Verified state

The repository has no verified legal entity name, registration or tax identifiers, registered/operating address, governing jurisdiction, or public customer-support email. It also has no `/enquire` or `/contact` route and no enquiry submission endpoint.

The private selection feature is browser-local. It stores selections in the visitor's browser and does not transmit them to Atelier Aurelia. It is not an enquiry channel.

### Required before accepting enquiries

1. Supply the legal business/entity name and authentic registration evidence. Supply applicable tax identifiers only where required for the actual entity and jurisdiction.
2. Confirm the registered and operating address and the jurisdiction in which the business operates. Do not infer jurisdiction from a developer's location.
3. Confirm the public enquiry email, optional telephone number, support hours, and a response-time commitment that the business can actually meet.
4. Build an accessible `/enquire` page and a server-side submission endpoint. Deliver submissions to the verified recipient; do not rely on a browser-only form or an unconfigured `mailto:` link.
5. Add validation, rate limiting and spam controls. Minimize personal data, avoid collecting payment or identity documents, redact message content from logs, and define an approved retention/deletion process.
6. Publish a clear privacy notice before collecting personal data. The notice must accurately describe the implemented provider, data fields, purpose, recipients, retention, and contact channel.
7. Test successful delivery, invalid input, rate limiting, provider failure, user confirmation, keyboard access and mobile layout using a production-like deployment.

**Current result:** blocked. No enquiry will be represented as functional until a verified recipient, implementation, delivery configuration and policy approval are present.

## 3. Policy review for this model

Nine policy drafts were previously staged in the private owner-intake workspace. None is approved for publication.

For the enquiry-led scope, ask qualified counsel in the confirmed operating jurisdiction to identify and approve the policies and disclosures that actually apply. At minimum, review the privacy notice, website terms, business/contact disclosure and enquiry/support terms before collecting enquiries. Counsel and the owner must determine whether shipping, returns/refunds, jewellery care, warranty/repairs, hallmarking/product disclosures and made-to-order terms are applicable now or should remain unpublished until those services are offered.

Do not publish the existing drafts unchanged, and do not publish a policy that promises a service, response time, warranty, return right, shipping method or delivery date the business has not approved and cannot meet.

## 4. Media and visual scope

The latest Phase 31 evidence records 48 local public asset references, zero missing/zero-byte references, zero remote asset references, zero unverified public references, and 33 assets in the approved rights register. The public media gate must continue to allow only those assets with their recorded approval scope.

The 80 outstanding findings are the former full-taxonomy requirement for 15 distinct Pexels originals across 44 wearer, occasion, collection and editorial groupings, including legacy placement-matrix slots. That quota is not a prerequisite for this enquiry-led v1. It is deferred as a future content-density and art-direction task, not reclassified as media evidence and not silently marked as completed.

Rules for v1:

- Continue to publish only media with an `APPROVED` disposition and within its recorded scope.
- Keep all `UNKNOWN`, `HOLD` and `REJECT` assets out of the public UI.
- Do not use the 80 quota findings as permission to substitute unverified material.
- Keep the 98 master photographs in `C:\jwellery\photo` untouched.
- Re-run route-level visual and rights checks on the exact routes selected for launch before enabling indexing.

**Current result:** public cleared-only media guard passes; full-taxonomy coverage is deferred, not passed.

## 5. Catalogue

No product evidence has been supplied: zero verified products and zero published product slugs. This is intentional for the selected launch model. Leave the catalogue empty and retain the product publication allowlist. The absence of products is not a blocker for an editorial-only site; it remains a hard blocker for any later ecommerce or product-detail launch.

## 6. Backup and disaster recovery

The Phase 31 snapshot records 871 of 871 staged files checksum-verified, but the only observed destination was the source machine's `C:\` disk. That staging copy is not an independent backup.

Required owner action:

1. Attach a separate physical drive with at least 1 GB capacity and enough free space for the script's current estimate plus 15% headroom.
2. Encrypt the destination with an owner-controlled mechanism before storing the backup. The repository's ZIP archive is **not encrypted**.
3. From Windows PowerShell 5.1 at `C:\jwellery\atelier-aurelia`, run the discovery and dry-run commands in `docs/phase25/backup-operations-runbook.md`. Then create and verify the backup on the separately attached drive.
4. Run `scripts/phase25/restore-drill.ps1 -BackupDirectory <verified-backup-directory> -RunAppChecks` and retain its report.
5. Create a second off-machine copy in an independently controlled, encrypted offsite destination. Verify restoration from that copy.
6. The regular backup script excludes `.cache/`. Export private owner evidence separately and protect it with a separate encrypted backup. Never add secrets or private evidence to Git.

Do not count GitHub, `C:\jwellery\recovery`, or the temporary staging folder as the independent backup of the master photography and recovery materials.

**Current result:** blocked until the independent physical and offsite copies and restore evidence exist.

## 7. Hosting, domain and runtime compatibility

The repository has no linked Vercel project. The connected Vercel team is on Hobby, and Vercel restricts Hobby use to personal/non-commercial projects. Do not deploy this commercial site to that plan. A paid Vercel plan is a separate owner cost decision.

Cloudflare Workers remains a candidate, not an approved production target. A pinned compatibility scan was executed in GitHub Actions against this exact feature-branch source:

- Command: `npx --yes vinext@1.4.9 check`
- Workflow run: [50109323120](https://github.com/ASHISHDAITH/atelier-aurelia/actions/runs/50109323120)
- Result: **91% compatible** (`14 supported`, `3 partial`, `0 hard issues` reported by the scanner).
- App Router, all scanned imports (`next/image`, `next/link`, `next/navigation`, `next/font/local`, `next/server`), Tailwind library detection and the Next.js 16 `proxy.ts` file were recognised as supported.

The scan reports three partial areas that match this project's configuration:

1. **`cacheComponents`: experimental support; behaviour is incomplete.** This is material because `next.config.ts` enables `cacheComponents: true` and `partialPrefetching: true`. The scan does not certify Next.js cache invalidation, cache tags, streaming/resume behaviour or partial-prefetch parity. Do not enable production traffic on vinext until route-level cache and navigation tests prove the required behaviour.
2. **Turbopack loader rules are ignored.** This project configures `@tailwindcss/turbopack` under `turbopack.rules`. A vinext/Vite test must replace that build integration with a supported Tailwind Vite plugin/configuration and compare compiled CSS, responsive layouts and the full page set against the current Next.js build. Do not remove Tailwind processing as a shortcut.
3. **Image resizing is partial.** The scan says local image optimisation requires a configured vinext image optimizer; otherwise images are served as-is. The current site relies heavily on local `next/image` assets, so this needs an approved Cloudflare image optimisation strategy and network/transfer testing before acceptance.

The scan is a static compatibility report, not a Worker deployment or runtime test. It does not prove that Cache Components, partial prefetching, image delivery, CSP, security headers, route guards, or server rendering behave correctly under real Worker requests. The Next.js production build and security smoke test passed separately in the same CI run.

**Decision:** do not run `vinext init` or deploy to Cloudflare yet. First create an isolated test copy, preserve the existing Next.js scripts/lockfile, implement the Tailwind Vite and image optimiser paths only in that copy, then test the exact routes, cache behaviour, image output and response headers. The current production source remains on Next.js 16.4.6.

Required before selecting Cloudflare:

1. Keep the pinned scan in CI and review any change in its result on dependency updates.
2. In an isolated worktree only, prototype the supported Tailwind Vite integration and Cloudflare-compatible image optimiser. Preserve the source `next.config.ts`, `proxy.ts`, CSP, collection/product allowlists and existing Next.js build.
3. Test Cache Components, `partialPrefetching`, server rendering, static routes, dynamic route handling, not-found responses, image widths/quality/focal positions, reduced-motion behaviour and every public route selected for v1.
4. Compare generated HTML, CSS and representative image payload sizes with the existing Next.js production build. Record before/after visual evidence and network results.
5. Only if the above passes, continue with a non-destructive `npx vinext init` prototype, then create a protected preview using the owner-controlled Cloudflare account.
6. Confirm the canonical domain, DNS access, TLS, required bindings and secret storage. Test real enquiry delivery only after the recipient and policy gates are closed.
7. Keep indexing disabled until a dated release approval is recorded and every applicable public gate passes.

Do not commit API keys, SMTP credentials, provider tokens, DNS tokens or `.env` files.

### Standard Node.js container path (validated)

Because the vinext probe found partial Cache Components, image and Turbopack support, the production source remains on standard Next.js 16.4.6 and a Node.js container path has been added as the safer deployment option.

- `Dockerfile` builds a multi-stage Node 22 image using Next.js standalone output. It runs the application as a non-root `nextjs` user.
- `.dockerignore` excludes local credentials, `.cache/`, local tool state and development artifacts from the build context.
- `next.config.ts` enables standalone output only when `ATELIER_STANDALONE=true`; the existing local Next.js build remains the default.
- CI verifies the image build, container startup, homepage response and security smoke tests from inside the running container.

**Verification:** [GitHub Actions run 50110653380](https://github.com/ASHISHDAITH/atelier-aurelia/actions/runs/50110653380) completed successfully. The Docker build and container checks passed, including 404s, redirects, escaped search, image allowlists, local media, robots/sitemap gates and enforced response headers.

This validates the container build and local container runtime only. It does not select a hosting provider, upload an image to a registry, configure DNS/TLS, or deploy a public site.

### Provisional Fly.io configuration

The repository's provisional `fly.toml` now targets Singapore (`sin`), forces HTTPS, keeps one 1 GB shared-CPU VM running, uses the validated Dockerfile, and explicitly keeps search indexing disabled. The configured app name `atelier-aurelia-house-of-light` remains only a proposed Fly app slug; it has not been reserved or created.

The previous Mumbai (`bom`) target was changed after Fly's 10 December 2026 announcement that it will retain only six regions, including Singapore (`sin`), and migrate workloads out of closing regions starting 1 February 2027. Fly's published Singapore multiplier is 1.269. Its price table gives a shared-cpu-1x 256MB base of USD 2.19/month in Ashburn and charges USD 6 per additional GB of RAM per month; applying the Singapore multiplier to the project's 1 CPU / 1 GB shape gives an indicative compute estimate of about USD 8.50/month before egress, storage, tax and other usage. India egress is USD 0.12/GB. The exact cost must still be confirmed in Fly's calculator. The Free plan's USD 5 monthly usage credit is not a spending cap; after USD 5 the account moves to Developer and continues usage-based billing without a spend cap. [Fly region consolidation](https://fly.io/changelog/2027-region-consolidation/) and [Fly pricing](https://fly.io/pricing/?view=full).

Before deployment, the owner must authenticate a Fly account, confirm the proposed app name is available, review the current calculator estimate and accept usage-based billing. From Windows PowerShell 5.1 in the repository root, the owner-side sequence is:

```powershell
flyctl auth login
flyctl config validate --strict -c fly.toml
flyctl apps create atelier-aurelia-house-of-light
flyctl deploy --local-only -c fly.toml
flyctl status
flyctl checks list
```

The app-creation and deploy commands must be run only after the account and cost review are approved. The proposed app name is globally unique and may already be taken; change `app` in `fly.toml` and the create command together if Fly reports a conflict. `fly deploy --local-only` uses the local Docker engine to build the already-validated container and sends the image to Fly for deployment.

The public `.fly.dev` URL should be treated as a staging preview until the verified custom domain, legal/contact disclosures, enquiry delivery, policy approvals and launch authorization are complete. Add the custom domain and verify its certificate before setting the canonical origin or enabling HSTS/indexing.

No Fly account has been accessed, no app has been created, no payment method has been used and no machine has been started.

**Current result:** application container validated and a provisional host config is prepared; provider account authorization, app creation, custom domain, DNS, TLS verification and production release remain blocked.

## 8. Release gate summary

| Workstream | Current decision |
|---|---|
| Launch model | **Owner selected: enquiry-led editorial** |
| Catalogue / checkout | **Out of scope for v1; remain disabled** |
| Public media rights | **Pass with approved-only assets** |
| Full 80-item media coverage quota | **Deferred; not a v1 blocker** |
| Business identity | **Blocked: authentic owner records required** |
| Enquiry page and delivery | **Blocked: no route, endpoint or verified recipient** |
| Applicable policies | **Blocked: counsel review and owner approval required** |
| Independent encrypted backup | **Blocked: physical/offsite destinations and restore proof missing** |
| Hosting, domain and TLS | **Blocked: provider/runtime/domain not verified** |
| Search indexing | **Keep disabled** |
| Commercial/public launch | **NO-GO** |

The repository can be prepared for the selected model, but the external facts and owner-controlled systems above cannot be completed from source code alone.

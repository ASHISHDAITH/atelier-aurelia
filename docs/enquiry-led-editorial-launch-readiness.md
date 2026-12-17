# Atelier Aurelia — Enquiry-led Editorial Launch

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
- Keep the 98 master photographs in `C:\\jwellery\\photo` untouched.
- Re-run route-level visual and rights checks on the exact routes selected for launch before enabling indexing.

**Current result:** public cleared-only media guard passes; full-taxonomy coverage is deferred, not passed.

## 5. Catalogue

No product evidence has been supplied: zero verified products and zero published product slugs. This is intentional for the selected launch model. Leave the catalogue empty and retain the product publication allowlist. The absence of products is not a blocker for an editorial-only site; it remains a hard blocker for any later ecommerce or product-detail launch.

## 6. Backup and disaster recovery

The Phase 31 snapshot records 871 of 871 staged files checksum-verified, but the only observed destination was the source machine's `C:\` disk. That staging copy is not an independent backup.

Required owner action:

1. Attach a separate physical drive with at least 1 GB capacity and enough free space for the script's current estimate plus 15% headroom.
2. Encrypt the destination with an owner-controlled mechanism before storing the backup. The repository's ZIP archive is **not encrypted**.
3. From Windows PowerShell 5.1 at `C:\\jwellery\\atelier-aurelia`, run the discovery and dry-run commands in `docs/phase25/backup-operations-runbook.md`. Then create and verify the backup on the separately attached drive.
4. Run `scripts/phase25/restore-drill.ps1 -BackupDirectory <verified-backup-directory> -RunAppChecks` and retain its report.
5. Create a second off-machine copy in an independently controlled, encrypted offsite destination. Verify restoration from that copy.
6. The regular backup script excludes `.cache/`. Export private owner evidence separately and protect it with a separate encrypted backup. Never add secrets or private evidence to Git.

Do not count GitHub, `C:\\jwellery\\recovery`, or the temporary staging folder as the independent backup of the master photography and recovery materials.

**Current result:** blocked until the independent physical and offsite copies and restore evidence exist.

## 7. Hosting, domain and runtime compatibility

The repository has no linked Vercel project. The connected Vercel team is on Hobby, and Vercel restricts Hobby use to personal/non-commercial projects. Do not deploy this commercial site to that plan. A paid Vercel plan is a separate owner cost decision.

Cloudflare Workers is a candidate, not a verified deployment target. Cloudflare recommends vinext for new Next.js-on-Workers applications. Its current guidance lists App Router, server components, route handlers and `proxy.ts` support, but vinext remains in beta and its Partial Prerendering (PPR) support is still in progress. This project uses Next.js 16, Cache Components/partial prefetching and `proxy.ts`. The alternative OpenNext adapter supports many Next.js features but does not yet support Node.js in Middleware. Neither adapter should be treated as a drop-in production deployment without a compatibility run and full application test.

Required before selecting Cloudflare:

1. From `C:\\jwellery\\atelier-aurelia`, run `npx vinext check` in Windows PowerShell 5.1 against the exact committed project and lockfile. Save the complete output and review every unsupported or partially supported feature. This check has not yet been run on this project.
2. Run the check in an isolated release worktree. Review `proxy.ts`, Cache Components/PPR, image handling, caching, static generation, route handlers and route guards. Do not delete or weaken collection/product allowlists, CSP or security headers to make the probe pass.
3. Only after the compatibility result is acceptable, use `npx vinext init` to create the non-destructive test configuration. Keep the existing Next.js scripts and lockfile behaviour available until the vinext build and browser checks are accepted.
4. For Next.js 16+, Cloudflare's automatic `cf init` path selects vinext, while `wrangler setup` / `wrangler deploy` select OpenNext. Do not run either blindly: choose the adapter deliberately and check the Node.js-in-Middleware limitation before accepting an OpenNext build.
5. Add the selected adapter's production build to CI and pass the full route, security-header, 404, robots/sitemap and visual QA suite on the target runtime.
6. Confirm the actual Cloudflare account, Worker name, canonical domain, DNS access, TLS, required bindings and secret storage. Deploy a protected preview first. Test real enquiry delivery only after the recipient and policy gates are closed.
7. Keep indexing disabled until a dated release approval is recorded and every applicable public gate passes.

Cost note: the current Workers Free allowance includes 100,000 requests per day with a 10 ms CPU limit per invocation. The Workers Paid plan starts at USD 5 per month. This is a plan limit, not a performance estimate for Atelier Aurelia, so confirm the selected adapter's actual CPU usage before relying on Free for production.

Do not commit API keys, SMTP credentials, provider tokens, DNS tokens or `.env` files.

**Current result:** blocked. No host, production project, canonical origin, DNS or production TLS has been verified.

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

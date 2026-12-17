# Atelier Aurelia — Client Demo Distribution Readiness

**Last reviewed:** 17 December 2026  
**Project purpose:** Client-facing jewellery website concept demo by AESTHENIXtech  
**Audience:** Prospective jewellery brands and retailers  
**Current distribution decision:** **HOLD — PUBLIC HOSTING, CONTACT DESTINATION AND LIVE QA ARE NOT YET VERIFIED**

## 1. Correct project purpose

Atelier Aurelia is a concept brand and premium jewellery website demonstration created by AESTHENIXtech. It is a sales and portfolio asset intended to show prospective jewellery clients the visual direction, editorial presentation, navigation, collection storytelling and website engineering AESTHENIXtech can deliver.

It is **not** an operating jewellery retailer, a real jewellery house, or a production storefront for accepting consumer orders.

This document is the active readiness record for sharing the demo with prospective clients. The previous enquiry-led retailer assessment remains available as a separate production-readiness reference; its retailer-specific blockers must not be presented as blockers to a static concept demo.

## 2. What the demo may show

- Editorial jewellery imagery and concept collection pages.
- A premium brand identity, art direction, responsive layouts and navigation.
- Conceptual content that is clearly identified as illustrative.
- Browser-local selection or comparison interactions, provided the UI continues to explain that selections are stored only on the visitor's device and are not submitted to the brand.

The demo must not imply that Atelier Aurelia is a real business or that it has real stock, prices, product specifications, certifications, warranty terms, shipping services, returns, customer support or an order process.

**Required public disclosure:**

> Atelier Aurelia is a concept jewellery brand created by AESTHENIXtech as a website demonstration. Product, pricing, availability and policy references are illustrative. This demonstration does not accept orders, payments or customer enquiries.

The concept label appears in the shared site announcement and the fuller disclosure appears in the shared footer. Root metadata also identifies the site as a concept showcase. Keep both visible on every public route.

## 3. Demo distribution gates

| Gate | Evidence and current state | Decision |
|---|---|---|
| Clear concept disclosure | Shared header label, footer disclosure and concept metadata are included in this change. Verify them on the deployed URL and representative mobile/desktop routes. | **IMPLEMENTED IN SOURCE; DEPLOYED CHECK PENDING** |
| Product and transaction safety | verifiedProducts and published product slugs remain empty. No checkout or payment collection is enabled. Do not add fake commercial claims. | **PASS BY CURRENT SCOPE; RETAIN GUARDS** |
| Data collection | No retailer enquiry endpoint or customer form is required for this demo. Do not add a form, analytics tracker or personal-data collection without a separately approved purpose and privacy notice. | **PASS BY CURRENT SCOPE; KEEP DATA COLLECTION OFF** |
| Media rights | The 33 approved assets were reviewed against current Pexels commercial-use terms, CC0 1.0 and The Met Open Access CC0 policy. The source terms permit the described public client-demo / agency-portfolio use, subject to the non-endorsement, no-product-claims and other non-copyright-rights limits in [the media rights review](demo-portfolio-media-rights-review.md). Keep every UNKNOWN, HOLD and REJECT asset excluded. | **PASS — APPROVED ASSETS ONLY; RESTRICTIONS DOCUMENTED** |
| Visual completeness | The 80 full-taxonomy image coverage findings are not a requirement to create 15 images for every category in a curated concept demo. Review the exact routes used in the pitch. Hide, remove from navigation or complete any route that looks unfinished; never fill gaps with unapproved assets. | **CONDITIONALLY ACCEPTABLE — ROUTE QA REQUIRED** |
| Agency identity and contact | The footer credits AESTHENIXtech. No verified public agency contact URL, email or phone has been supplied in this repository review, so no invented contact link or non-functional contact form is added. Include a verified AESTHENIXtech contact channel in the message that accompanies the demo. Add an on-site CTA only after its destination is confirmed. | **CREDIT PRESENT; WEBSITE CTA PENDING VERIFIED DESTINATION** |
| Hosting and HTTPS | Static export and media pruning passed [CI run #93](https://github.com/ASHISHDAITH/atelier-aurelia/actions/runs/50129318112): 78 routes generated, 111 unapproved/unused files removed, exactly 33 approved rendered image files retained, two local fonts validated and 75 HTML files scanned. The Render Blueprint syntax/invariant check also passed in [CI run #99](https://github.com/ASHISHDAITH/atelier-aurelia/actions/runs/50129926848). No Render account, service, public URL, DNS or live TLS endpoint has been connected or verified. | **STATIC EXPORT PASS; HOSTING ACCOUNT AND LIVE DEPLOYMENT PENDING** |
| Search visibility | Keep robots access and indexing disabled for the demo. Do not submit a sitemap or enable search indexing. The site is being distributed directly to prospects, not launched as a public retailer. | **KEEP DISABLED** |
| Master asset safety | The 98 source photographs remain at C:\jwellery\photo and must not be moved or edited. The 871-file checksum check was performed on the source machine only; it is not an independent backup. | **PRESERVE; BACKUP IS A SEPARATE ASSET-PROTECTION TASK** |

## 4. Explicitly not required for this demo

The following are requirements for operating a real jewellery business, not for a static, clearly disclosed concept demonstration:

- Atelier Aurelia legal entity, tax identifiers, registered address or retailer customer-support contact.
- A retailer /enquire route, enquiry API, recipient inbox, customer service SLA or CRM integration.
- Public privacy, shipping, returns, refund, warranty, hallmarking, repair or made-to-order policies for a retailer that does not exist.
- Verified inventory, product SKUs, sale prices, stock availability, checkout, payment gateways or delivery estimates.
- Completing the 15-image Pexels quota for every one of the 44 taxonomy groups.
- A commercial retailer launch approval.

These items must stay disabled or unpublished. They become relevant only if the project is separately commissioned and re-scoped as a real retailer website.

An independent encrypted backup and restore drill are still strongly recommended to protect the source media and project files. They are not a substitute for the media-rights review and are tracked separately from demo distribution.

## 5. Hosting and share procedure

**Selected hosting path: Render Static Site (Hobby workspace).** The demo contains no server-side data, authentication, order processing, checkout, payment collection or customer-enquiry endpoint. Query-string search and collection filters now run in client components, while collection and discovery pages are generated at build time. This makes a static CDN deployment suitable for the current concept-demo scope.

Render currently lists static sites as always free to deploy, with a global CDN and managed TLS for custom domains. Its Hobby workspace includes 5 GB of monthly outbound bandwidth; static-site traffic and build minutes count against the workspace's included monthly usage. Usage beyond included allowances can incur supplementary charges or service/build restrictions depending on billing setup. Do not add a payment method or accept billable usage without reviewing the live account usage and billing controls. [Render pricing](https://render.com/pricing) · [Free deployments and usage limits](https://render.com/docs/free).

**Blueprint:** [render.yaml](../render.yaml)  
**Build runtime:** Node.js `22.23.5`, pinned in [`.node-version`](../.node-version) and consumed by Render and GitHub Actions.  
**Service name:** `atelier-aurelia-client-demo`  
**Expected default host after creation:** `https://atelier-aurelia-client-demo.onrender.com`  
**Publish directory:** `./out`  
**Runtime compute:** none for static delivery.

The Render Blueprint sets the Next.js canonical origin, keeps search indexing disabled, applies site security headers, and redirects the legacy `/collections/gifting` alias. The generated alias file is deliberately omitted because Render serves an existing file before evaluating a redirect rule. The build-time pruning script allows exactly the 33 public image derivatives marked both `APPROVED` and `RenderedInPublicUI=true` in the rights register; the two locally bundled font assets emitted by Next.js remain under `/_next/static/media`. All other media under `public/media`, including original source folders and videos, is removed from the published output. [Render Blueprint specification](https://render.com/docs/blueprint-spec) · [Redirect and rewrite rules](https://render.com/docs/redirects-rewrites).

Before sending the URL:

1. Connect the Render account and import the repository. Select only the `feat/static-demo-export` branch for the first review deployment.
2. Review the Blueprint diff before applying it. Create only the static site service. Do not create a Node web service, database, background worker or paid compute.
3. Confirm the service is on the free static-site offering and review workspace bandwidth/build usage before adding any payment method.
4. Wait for the build to pass, then confirm the service URL is stable and responds over HTTPS.
5. Test the homepage, all collection pages, discovery routes, search with query strings, selection pages, the gifting redirect, 404 page, responsive layouts, navigation, local images, fonts, keyboard use and reduced-motion behaviour.
6. Verify the concept disclosure appears in the header/footer, and that no checkout, enquiry form, payment, analytics, external trackers or personal-data collection is enabled.
7. Confirm `robots.txt`, HTML metadata and `X-Robots-Tag` continue to block indexing; this is a direct-share demo, not a public retailer launch.
8. Confirm the deployed static output contains only the 33 approved rendered images plus Next.js's two required font files. No originals, unapproved assets, source backups or videos may be publicly addressable.
9. Include a verified AESTHENIXtech contact channel in the message sent to prospects. Do not add an on-site CTA or form until a real destination is confirmed.

**Account-side status:** The GitHub branch and Render Blueprint are prepared, but the Render account is not connected. No Render service has been created, no payment method has been added, and no deployment or hosting charge has been initiated. The old `fly.toml` and its CI validation remain as a container fallback only; Fly.io is not the selected path for this free static demo. Vercel Hobby remains unused.

## 6. Current verified technical baseline

- Node runtime pin: `.node-version` specifies Node.js 22.23.5; GitHub Actions and Render static builds both read this file to keep the tested build runtime aligned.
- Review branch: `feat/static-demo-export`; base feature branch: `feat/phase-4c-private-selection`; pull request [#4](https://github.com/ASHISHDAITH/atelier-aurelia/pull/4) remains a draft. The branch does not target or modify `main`.
- Application: standard Next.js 16.4.6, with the Node 22 standalone container path preserved and a Render static export path targeting `./out`.
- Previous application baseline: [CI run 50120225590](https://github.com/ASHISHDAITH/atelier-aurelia/actions/runs/50120225590), **passed** for lint, TypeScript, unit tests, production build, whitespace, catalogue and Met archive checks, HTTP/security/robots smoke tests, Docker build/runtime and Fly TOML validation.
- Static export/media allowlist: [CI run #93](https://github.com/ASHISHDAITH/atelier-aurelia/actions/runs/50129318112), **passed**. Next.js generated 78 routes; the pruning tool removed 111 unapproved or unused files; exactly 33 approved rendered image derivatives remained in `out/media`; exactly two local fonts remained under `out/_next/static/media`; all 75 generated HTML files were scanned and 35 media/font references validated.
- Full post-Blueprint verification: [CI run #99](https://github.com/ASHISHDAITH/atelier-aurelia/actions/runs/50129926848), **passed** end to end, including the Render Blueprint check and the static export/prune gate.
- Client-side media guard verification: [CI run #105](https://github.com/ASHISHDAITH/atelier-aurelia/actions/runs/50130641733), **passed** end to end. The pruner also asserts that the browser cross-filter, discovery pages and editorial collection component apply the cleared-media predicate before rendering legacy references.
- Render Blueprint: `render.yaml` defines a free static site, CDN-served `./out` output, HTTPS/TLS, security headers, noindex headers and the legacy gifting redirect. A Ruby/YAML syntax and invariant check passed in [CI run #99](https://github.com/ASHISHDAITH/atelier-aurelia/actions/runs/50129926848).
- Product and indexing safety: `verifiedProducts = []`; no product route is publishable. Keep robots and noindex restrictions active.
- Rights: 48 local public media references passed Phase 31 integrity checks; 33 approved assets have a documented client-demo/portfolio licence-scope review in [demo-portfolio-media-rights-review.md](demo-portfolio-media-rights-review.md). The static output contains only the 33 approved rendered image derivatives.
- 80 full-taxonomy media coverage findings remain. They are not a demo-wide image quota, but the routes included in the prospect presentation still need live visual review.
- 98 master photographs remain untouched.
- No Render account is connected, no static site service has been created, and no public demo URL/TLS endpoint is verified. No hosting charge has been initiated.

## 7. Separate production retailer status

A real jewellery retailer launch remains **NO-GO / NOT AUTHORIZED**. It would require a separately verified retailer identity, product and claims evidence, suitable policies, approved customer-data and enquiry handling, independent backup, production hosting, domain/TLS, monitoring and a dated release approval.

See [the commercial retailer launch assessment](enquiry-led-editorial-launch-readiness.md) for those requirements. Do not use its NO-GO status to describe the readiness of this client-demo project.

## 8. Source repository visibility — separate exposure to resolve

The GitHub repository is currently public. Its committed `public/media/` tree contains 144 files totalling approximately 143 MB. Asset-register comparison found 66 files that match approved derivative/original records and 78 files that are HOLD, UNKNOWN, REJECT or unregistered. The approved static website build pruner removes all files outside the 33 approved rendered derivatives from `out/`, but this does **not** remove source files from the public Git repository or its commit history.

This is a separate source-asset exposure. Anyone with access to the public repository can inspect or clone committed files independently of the deployed demo site. Do not describe the source files as protected merely because the public build is pruned.

Owner decision required before claiming the project source assets are private:
- Make the repository private, which changes its visibility and may affect collaborators, forks and external access; or
- Approve a controlled removal/history rewrite for the unapproved source media, after creating and verifying a separate backup.

Neither operation has been performed. Repository visibility and Git history have been left unchanged.

## 9. Release rule

**Do not distribute a public demo URL until a stable HTTPS deployment has passed the route, disclosure, approved-media and security checks above.** The reviewed 33 approved images can be used for the described client demo subject to the restrictions in the rights review. AESTHENIXtech may share private screenshots or a recorded walkthrough using only media whose usage is cleared for that purpose.

No production retailer launch, order-taking, customer enquiry collection or search-indexed publication is authorized by this document.


### Static-host experiment

A separate branch, `feat/static-demo-export`, is testing a Next.js static export for Render Static Sites. This is an alternative to the always-on Fly container and is intended to keep the demo at zero compute cost. The experiment moves query-string handling into client components, uses build-time route allowlists, and moves the former Proxy checks, gifting redirect and response headers into the Render Blueprint. It must pass the same lint/typecheck/test/build/security route checks before it is selected. It is not a public deployment, and no Render account or service has been created.

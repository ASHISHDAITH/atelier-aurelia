# Atelier Aurelia — Client Demo Distribution Readiness

**Last reviewed:** 17 December 2026  
**Project purpose:** Client-facing jewellery website concept demo by AESTHENIXtech  
**Audience:** Prospective jewellery brands and retailers  
**Current distribution decision:** **HOLD — RIGHTS SCOPE AND PUBLIC HOSTING ARE NOT YET VERIFIED**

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
| Media rights | The Phase 31 record reports 48 valid local public asset references, 33 rights-register approvals and no public unverified, missing or remote references. However, the register describes many approvals as editorial use. Confirm the exact licence terms permit this public agency portfolio/client-pitch use before sharing the deployed URL. Keep every UNKNOWN, HOLD and REJECT asset excluded. | **HOLD — SCOPE CONFIRMATION REQUIRED** |
| Visual completeness | The 80 full-taxonomy image coverage findings are not a requirement to create 15 images for every category in a curated concept demo. Review the exact routes used in the pitch. Hide, remove from navigation or complete any route that looks unfinished; never fill gaps with unapproved assets. | **CONDITIONALLY ACCEPTABLE — ROUTE QA REQUIRED** |
| Agency identity and contact | The footer credits AESTHENIXtech. No verified public agency contact URL, email or phone has been supplied in this repository review, so no invented contact link or non-functional contact form is added. Include a verified AESTHENIXtech contact channel in the message that accompanies the demo. Add an on-site CTA only after its destination is confirmed. | **CREDIT PRESENT; WEBSITE CTA PENDING VERIFIED DESTINATION** |
| Hosting and HTTPS | A standard Next.js 16 Node container passed CI build/runtime checks. A provisional Fly.io config is present, but no Fly app, hosting account, public URL, DNS, TLS certificate or deployment has been verified. The connected Vercel team is on Hobby; do not use that plan for this agency-facing commercial pitch asset. | **HOLD — HOST AND PUBLIC URL NOT DEPLOYED** |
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

The next shareable build must use the existing standard Next.js 16.4.6 application in the validated Node 22 container path. Do not migrate the production source to vinext/Cloudflare Workers as part of this demo release; the pinned compatibility scan reported partial support for project-critical cache, Turbopack and image behaviour.

A provider subdomain with HTTPS is acceptable for an initial prospect presentation. A custom domain is optional for the first demo share. Before sending the URL:

1. Choose a provider account and review the actual monthly estimate, egress and storage charges. Do not assume free usage is a hard spending cap.
2. Deploy the exact feature-branch commit and confirm the URL is stable and served over HTTPS.
3. Confirm the public disclosure is present on the homepage and representative collection/discovery pages at desktop and mobile widths.
4. Check navigation, internal links, image/video loading, 404 behaviour, reduced-motion behaviour, selection messaging and response security headers on the live URL.
5. Verify that no route exposes private files, .cache content, environment variables, source backups, or unapproved media.
6. Reconfirm that checkout, payment, customer forms, analytics and search indexing remain disabled.
7. Send the demo with a separate, accurate AESTHENIXtech contact channel and explain that the site is a concept, not a live jewellery shop.

Do not create a Fly app, add a payment method, deploy infrastructure or incur hosting charges until the owner has reviewed and accepted the provider estimate.

## 6. Current verified technical baseline

- Working branch: feat/phase-4c-private-selection.
- Current application path: standard Next.js 16.4.6 with a Node 22 standalone container build.
- Latest CI before this scope change: [run 50118150943](https://github.com/ASHISHDAITH/atelier-aurelia/actions/runs/50118150943), passed on commit 7a000da1f3dfdcbeb8cf16558c9a137a2b9c318c.
- Latest post-change application verification: [run 50120225590](https://github.com/ASHISHDAITH/atelier-aurelia/actions/runs/50120225590), **passed** on application commit da55695d35d18cd911941c59217229cc51a43515. It includes lint, TypeScript, unit tests, production Next.js build, whitespace, catalogue and Met archive integrity, HTTP/security/robots smoke checks, Docker build/runtime and Fly TOML validation. Subsequent branch commits updated documentation and the demo decision JSON only; no application source changed after the verified application commit.
- Container build and local container runtime checks passed in CI. This does not prove a public deployment.
- verifiedProducts = []; no product route is publishable.
- robotsDisallowAll = true while the release/indexing gates are closed.
- 48 local public media references passed integrity checks in the Phase 31 evidence; 33 assets are listed as approved, but the exact usage scope still needs confirmation for client-demo distribution.
- 80 full-taxonomy media coverage findings remain. They are not a demo-wide image quota, but visible route quality must pass a focused review.
- 98 master photographs remain untouched.
- No hosting app or public demo URL is currently verified.

## 7. Separate production retailer status

A real jewellery retailer launch remains **NO-GO / NOT AUTHORIZED**. It would require a separately verified retailer identity, product and claims evidence, suitable policies, approved customer-data and enquiry handling, independent backup, production hosting, domain/TLS, monitoring and a dated release approval.

See [the commercial retailer launch assessment](enquiry-led-editorial-launch-readiness.md) for those requirements. Do not use its NO-GO status to describe the readiness of this client-demo project.

## 8. Release rule

**Do not distribute a public demo URL until the media licence scope is confirmed and a stable HTTPS deployment has passed the route, disclosure and security checks above.** AESTHENIXtech may still share private screenshots or a recorded walkthrough using only media whose usage is cleared for that purpose.

No production retailer launch, order-taking, customer enquiry collection or search-indexed publication is authorized by this document.

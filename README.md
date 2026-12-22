# Atelier Aurelia — The House of Light

> Luxury jewellery editorial client demo by **AESTHENIXtech**. Built with Next.js 16.5.3, React 19, TypeScript, and Tailwind CSS 4, featuring responsive collections, curated `4:5` vitrine galleries, and a browser-local selection experience.
> **Concept presentation only:** no verified product inventory, pricing guarantees, checkout, concierge backend, accounts, or sales.

## Architecture & Creative Direction

- **Creative Direction:** *The Obsidian Maison* — deep nocturnal obsidian (`#090A0C`) and carbon (`#17191D`) grounds paired with warm archival porcelain (`#F3F0E9`), restrained antique champagne (`#B49A70` / `#C7AD83`), local *Cormorant Garamond* display typography, and *Manrope* interface copy ([`DESIGN.md`](DESIGN.md)).
- **Interactive Refinement Layer:** Zero-dependency [`MaisonEnhancementRuntime`](components/layout/maison-enhancement-runtime.tsx) delivering a GPU-composited `1px` champagne reading horizon (`.scroll-horizon`), fine-pointer vitrine spotlights, loupe pointer halos, frosted obsidian mega-menus, and first-paint-safe below-the-fold scroll reveals (`prefers-reduced-motion: reduce` safe, `CLS = 0`).
- **Editorial Catalogue & Private Selection Guardrails:** `verifiedProducts` and `publishedProductSlugs` remain strictly empty (`[]`). No fabricated SKU, assay, gemstone specification, or `Product` JSON-LD is published. The browser-local selection tray (`/selection`, `/selection/compare`) stores up to 6 verified product IDs locally only.
- **Media Provenance & Category Coverage:** `15/15` canonical jewellery categories display `16`–`146` distinct curated studies (`OEI-0001..0163` = `133` active + `30` held, `13` cleared `FEI-*` including `FEI-0042`, `17` CC0 `MET-*` historical pieces isolated to `/collections/maison`, and owner-attested `AA-0065` hero film with poster [`public/media/atelier-aurelia-premium-homepage-cover.webp`](public/media/atelier-aurelia-premium-homepage-cover.webp)). Original `98` masters remain untouched under `C:\jwellery\photo`.

## Prerequisites

- **Node.js:** `20.9+` (developed on `Node 26` / `npm 11`).
- **Cloudflare Workers (optional local preview / deploy):** `wrangler` (`devDependencies`).

## Install & Run Locally

```powershell
npm.cmd ci
npm.cmd run dev
```

Open `http://localhost:3000`.

## Quality, QA & Security Commands

```powershell
npm.cmd run validate:category-media
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run security:smoke
npm.cmd run start
```

## Cloudflare Workers Free Deployment

Configured for **$0 Cloudflare Workers Static Assets** (`@opennextjs/cloudflare` + `staticAssetsIncrementalCache` in [`open-next.config.ts`](open-next.config.ts) and [`wrangler.jsonc`](wrangler.jsonc) — zero paid R2, D1, KV, or Images bindings):

```powershell
npm.cmd run cf:build
npm.cmd run cf:preview
npm.cmd run cf:deploy
```

Prelaunch indexing lock (`/robots.txt` `Disallow: /`, empty `/sitemap.xml`) and conditional `HSTS` remain enforced via server environment gates ([`lib/indexing-policy.ts`](lib/indexing-policy.ts), [`lib/env-contract.ts`](lib/env-contract.ts)). See [`docs/cloudflare-deployment.md`](docs/cloudflare-deployment.md).

## Project Structure

```text
DESIGN.md                  Authoritative design tokens, typography, and motion spec
app/                       Next.js App Router pages, metadata, and Obsidian Maison CSS
components/home/           Homepage hero film/poster, Generation Edit, editorial sections
components/catalogue/      Shared Cover, Progressive EditorialGallery, RelatedCollections
components/discovery/      Discovery views, facet cross-filters, verified catalogue boundary
components/layout/         Header, mega-menus, mobile modal, runtime enhancements, footer
components/selection/      Device-local selection provider, tray, and comparison tables
lib/                       Catalogue taxonomy, media provenance registries, security & indexing gates
public/media/              Verified phase stills/films, open-editorial CC0/Unsplash assets, cover art
docs/                      Phase architecture, media provenance registers, QA & Cloudflare deployment
scripts/                   Validation gates, security smoke checks, Phase 25–31 verification scripts
```

## Key Documentation

- [Authoritative Design Spec (`DESIGN.md`)](DESIGN.md)
- [Creative Direction & Grid](docs/design.md) · [Design System Tokens](docs/design-system.md)
- [Cloudflare Workers Free Setup](docs/cloudflare-deployment.md)
- [Route & Page Audit](docs/page-audit.md) · [Responsive QA](docs/responsive-qa.md)
- [Media Asset Register](docs/media-asset-register.md) · [Media Rights Register](docs/media-rights-register.md)
- [Editorial Cover Provenance (`OEI-0121`–`0163`)](docs/phase32/editorial-cover-provenance.md)
- [Quality Gates](docs/quality-gates.md) · [Project Brain](brain.md) · [Task Checklist](task.md) · [Changelog](CHANGELOG.md)

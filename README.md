# Atelier Aurelia

Atelier Aurelia is a **client-facing concept demo** created by **AESTHENIXtech** to pitch premium jewellery website design and engineering to prospective jewellery brands. It is a concept brand, not an operating retailer. Product, pricing, availability and policy references are illustrative; the site does not accept orders, payments or customer enquiries. This repository is a fresh application and does not contain recovered source code from the former project.

The application includes editorial collection discovery, responsive navigation, search, filters and a browser-local selection interface to demonstrate the intended experience. `verifiedProducts` and the public product allowlist are intentionally empty: no item is a verified product, and no real catalogue is being sold. There is no cart, checkout, payment collection, order processing, customer enquiry endpoint or account system. The original masters remain at `C:\jwellery\photo`; do not edit or move them.

## Prerequisites

- Node.js 24 or newer (Next.js 16.4.6 requires Node.js 20.9+, while the selected ESLint 10 release requires Node.js 20.19+, 22.13+, or 24+).
- npm 11 or a compatible npm release.

Versions used for this Phase 1 setup are listed in [`docs/decisions/0001-initial-stack.md`](docs/decisions/0001-initial-stack.md).

## Install and run

```powershell
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Quality commands

```powershell
npm run lint
npm run typecheck
npm run build
npm test
npm run security:smoke
npm run start
```

`start` serves the most recent successful production build.

## Project structure

```text
app/                       App Router, root layout, metadata, global CSS
components/home/            Editorial sections and reduced-motion-aware hero video
components/catalogue/        Shared collection template filters and native video cards
components/discovery/        Search, product cards, dossier and verified product gallery
components/layout/           Header, native-dialog mobile navigation, footer
components/selection/        Device-local selection provider, tray and comparison views
lib/catalogue.ts             Canonical taxonomy, collections and editorial concepts
lib/discovery.ts             Active-product validation, search, filters and media allowlists
lib/selection.ts             Versioned local persistence, active-ID validation and comparison values
lib/media-manifest.ts        Stable source ID to selected media copy mapping
public/media/phase1/          Phase 1 stills and AA-0065 hero film
public/media/phase2/          Selected stills and nine additional recovered films
docs/                        Architecture, taxonomy, provenance, full media review, QA
brain.md                     Persistent project context
task.md                      Phase checklist and pending work
CHANGELOG.md                 Verified implementation changes
```

The root `photo/`, `recovery/`, and archive paths are excluded by `.gitignore`. App copies are selected editorial assets and byte-identical to their identified source. All source rights, product facts, imagery provenance and releases are pending review. AA-0065 is the only autoplaying film; other films have native controls and `preload="none"`. No jewellery item is represented as a verified product.

## Documentation

- [Client demo distribution readiness](docs/demo-distribution-readiness.md)
- [Client demo media rights review](docs/demo-portfolio-media-rights-review.md)
- [Architecture](docs/architecture.md)
- [Design system](docs/design-system.md)
- [Media provenance](docs/media-provenance.md)
- [Full media library](docs/media-library.md)
- [Catalogue taxonomy and validation](docs/catalog-taxonomy.md)
- [Benchmark adaptation](docs/benchmark-adaptation.md)
- [Video placement](docs/video-placement.md)
- [Development workflow](docs/development-workflow.md)
- [Quality gates](docs/quality-gates.md)
- [Phase 4C selection and comparison report](docs/phase4c-selection-report.md)
- [Phase 3 implementation report](docs/phase3-implementation-report.md)
- [Initial stack decision](docs/decisions/0001-initial-stack.md)
- [Current project brain](brain.md)
- [Task checklist](task.md)

## Git and GitHub

Git is initialized in this application root only. The private GitHub repository [`ASHISHDAITH/atelier-aurelia`](https://github.com/ASHISHDAITH/atelier-aurelia) is configured as `origin` on `main`. The initial push completed on 2026-11-24 and preserved the existing local history through `4437f7f` (`Fix offline font loading and production build`). The local working tree was clean after the push. No original `photo/` or `recovery/` folder paths were tracked; selected app media copies under `public/media/` are part of the application and remain subject to the rights review below. No secrets or build output are tracked.

The repository is private. Its code backup does not replace a separate physical backup of the original recovered-media set, which remains pending. The local source hash snapshot is integrity evidence, not a backup.

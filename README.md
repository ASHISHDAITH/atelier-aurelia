# Atelier Aurelia

Atelier Aurelia is a new reconstruction of an editorial luxury-jewellery experience under the creative direction **The House of Light**. This repository is a fresh application; it does not contain recovered source code from the former project.

The Phase 1 homepage uses five selected image copies from the recovered media folder. The original masters remain at `C:\jwellery\photo`; do not edit or move them. Product data, catalogue, shopping, booking, concierge backend, and accounts are future phases.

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
npm run start
```

`start` serves the most recent successful production build.

## Project structure

```text
app/                       App Router, root layout, metadata, global CSS
components/home/            Server-rendered editorial sections
components/layout/          Header, native-dialog mobile navigation, footer
lib/site-config.ts          Shared anchor navigation
public/media/phase1/         Five selected, byte-identical recovered image copies
docs/                       Architecture, design, provenance, workflow, quality gates
brain.md                     Persistent project context
task.md                      Phase checklist and pending work
CHANGELOG.md                 Verified implementation changes
```

The root `photo/`, `recovery/`, and archive paths are excluded by `.gitignore`. Only selected image copies are stored under `public/media/phase1/`. No video is used or autoplayed.

## Documentation

- [Architecture](docs/architecture.md)
- [Design system](docs/design-system.md)
- [Media provenance](docs/media-provenance.md)
- [Development workflow](docs/development-workflow.md)
- [Quality gates](docs/quality-gates.md)
- [Initial stack decision](docs/decisions/0001-initial-stack.md)
- [Current project brain](brain.md)
- [Task checklist](task.md)

## Git and GitHub

Git is initialized in this application root only. The staged-file review includes only the app, documentation, and five selected image copies; no raw media set, recovery files, secrets, or build output is tracked. The local initial commit follows the Phase 1 checks and review. GitHub CLI is currently unauthenticated, so no remote repository has been created or pushed. A private GitHub repository is the recommendation once account access is available.

The original recovered-media set still has no verified independent physical backup. The local source hash snapshot is integrity evidence, not a backup.

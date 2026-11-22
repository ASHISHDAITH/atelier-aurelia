# Development Workflow

## Local prerequisites

Use Node.js 24+ and npm. Next.js 16.4.6 itself requires Node.js 20.9+, while ESLint 10.15.0 requires a newer supported Node line. Node 26.13.1 LTS and npm 11.20.0 were used to create this setup.

## Reproducible local commands

From `C:\jwellery\atelier-aurelia`:

```powershell
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm run start
```

Keep `package-lock.json` committed and use `npm ci` for a clean install. Do not install additional packages without a clear need and compatibility check.

## Git boundaries

- Initialize Git only inside `C:\jwellery\atelier-aurelia`.
- Never initialize at `C:\jwellery` because it contains the recovered originals.
- `.gitignore` excludes environment secrets, build output, caches, archives, recovery trees, and local backup folders. `.env.example` is allowed only when it contains no secrets.
- Inspect `git status` and the complete staged diff before every commit.
- The initial local commit is made only after lint, typecheck, production build, runtime verification, asset checks, and final diff review pass.
- Do not create a public GitHub repository. A private remote is planned, but GitHub CLI is not authenticated.

## Original media handling

Read originals from `C:\jwellery\photo`; copy only specifically selected files into `public/media/phase1/`. Compare source and destination size and SHA-256, and update `docs/media-provenance.md`. Never move, rename, recompress, overwrite, or delete source originals. The full-media physical backup remains pending outside this repository.

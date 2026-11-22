# Changelog

## 2026-11-23 — Phase 1 foundation and editorial homepage

- Scaffolded a new Next.js App Router project at `C:\jwellery\atelier-aurelia` using `create-next-app`; Git initialization was disabled during scaffold.
- Selected releases after npm registry and peer checks: Next.js 16.4.6, React/React DOM 19.3.1, Tailwind CSS 4.3.5, TypeScript 6.0.3, ESLint 9.39.5, and `eslint-config-next` 16.4.6. TypeScript 7.0.2 and ESLint 10.15.0 were queried but not retained because the Next stack's bundled parser/plugins do not currently support those versions.
- Replaced the generated starter view with a responsive editorial homepage, design tokens, metadata, favicon, semantic anchor navigation, and an accessible mobile menu.
- Copied five selected still-image assets to `public/media/phase1/` and recorded source, destination, size, and SHA-256 in `docs/media-provenance.md`.
- No product catalogue, shopping flow, booking form, backend, or account functionality was added.
- `npm run typecheck`, `npm run lint`, and `npm run build` pass. The production build statically prerenders `/`, `/_not-found`, and `/icon.svg`.
- Phase 0 independent physical backup remains pending; this session did not modify the original masters or recovery records.

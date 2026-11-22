# Architecture

## Application boundary

This is a fresh reconstruction. The application root is `C:\jwellery\atelier-aurelia`; the recovered source-media root is `C:\jwellery\photo`; recovery records live in `C:\jwellery\recovery`. Do not create or initialize app files in the workspace root.

## App Router structure

- `app/layout.tsx`: document language, self-hosted font declarations, global styles, SEO and Open Graph metadata.
- `app/page.tsx`: composes shared header, editorial home sections, and footer.
- `app/not-found.tsx`: branded missing-page view.
- `components/home/`: server-rendered editorial sections and heading primitive; `CinematicHeroMedia` is a small client boundary for motion preference, visibility, and playback fallback.
- `components/layout/`: shared header/footer and mobile menu.
- `lib/site-config.ts`: the shared list of in-page navigation anchors.
- `public/media/phase1/`: five selected recovered JPGs and one selected recovered MP4, each recorded in `media-provenance.md`.

Pages and components are Server Components unless browser state or events are required. `MobileNavigation` is the only client boundary and uses a native modal dialog so the browser handles modal focus containment and restoration. There is no external data fetch, product catalog, API, database, booking, or account functionality in Phase 1.

## Media rendering

Local static images are rendered through `next/image` with explicit dimensions inferred from the source inventory, responsive `sizes`, and meaningful alt text. The hero poster is the only `priority` image. Other images remain lazy by default. A native MP4 video is added only while the hero is in view and reduced-motion/data-saver settings allow it; it is muted, inline, looped, and metadata-preloaded. The original portrait remains behind it as the static poster and playback fallback. Source/destination mapping is documented in `media-provenance.md`.

Original files are not resized, recompressed, or modified. The selected MP4 is copied unchanged; do not infer product facts, certification, availability, rights, or origin from filenames or the imagery.

## Routing and metadata

The Phase 1 navigation links to actual homepage anchors: `#expressions`, `#maison`, and `#private-salon`. Metadata uses `https://atelier-aurelia.example` as a reserved placeholder base; configure a verified production origin before publication. No business address, contact channel, social account, or legal route is invented.

The footer copyright year is a static token in `lib/site-config.ts`. The generated Next.js configuration enables Cache Components, which requires deterministic prerendered output; refresh the year token when the calendar year changes.

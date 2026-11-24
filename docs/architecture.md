# Architecture

## Application boundary

This is a fresh reconstruction. The application root is `C:\jwellery\atelier-aurelia`; the recovered source-media root is `C:\jwellery\photo`; recovery records live in `C:\jwellery\recovery`. Do not create or initialize app files in the workspace root.

## App Router structure

- `app/layout.tsx`: document language, locally bundled `next/font/local` font declarations, global styles, SEO and Open Graph metadata. Font files are build-local assets; font resolution does not call Google Fonts.
- `app/page.tsx`: composes shared header, editorial home sections, and footer.
- `app/not-found.tsx`: branded missing-page view.
- `app/collections/[slug]/page.tsx`: one statically generated editorial collection template for the configured audience, gemstone, metal, gifting, high-jewellery and Maison paths.
- `components/home/`: server-rendered editorial sections and heading primitive; `CinematicHeroMedia` is a small client boundary for motion preference, visibility, and playback fallback.
- `components/catalogue/`: composable browser-side visual-theme filters and native controlled editorial video cards.
- `components/layout/`: shared header/footer and mobile menu.
- `lib/site-config.ts`: primary and footer route navigation.
- `lib/catalogue.ts`: canonical facet taxonomy and non-commercial editorial asset concepts; verified products remain empty.
- `lib/media-manifest.ts`: stable recovered asset ID to app path, source hash, placement and caveat map.
- `public/media/phase1/`: five selected recovered JPGs and one selected recovered MP4, each recorded in `media-provenance.md`.
- `public/media/phase2/`: selected stills and nine selected MP4 copies, each identity/hash recorded in the provenance table and manifest.
- `app/fonts/`: Latin variable WOFF2 copies for Cormorant Garamond and Manrope plus SIL Open Font License 1.1 attribution and license text. Next bundles these local sources into its static media output without an extra public copy.

Pages and components are Server Components unless browser state or events are required. `MobileNavigation` uses a native modal dialog; the filter panel is a small client component. The editorial dataset is not a product catalogue. There is no external data fetch, API, database, booking, checkout, or account functionality.

## Media rendering

Local static images are rendered through `next/image` with explicit dimensions inferred from the source inventory, responsive `sizes`, and meaningful alt text. The hero poster is the only `priority` image. Other images remain lazy by default. A native MP4 video is added only while the hero is in view and reduced-motion/data-saver settings allow it; it is muted, inline, looped, and metadata-preloaded. The original portrait remains behind it as the static poster and playback fallback. Source/destination mapping is documented in `media-provenance.md`.

Non-hero films render with native controls, no preload, and a local poster; they do not autoplay. Gifting keeps gift imagery first, AA-0098 preparation second, and AA-0003 sealed/ribbon presentation last.

Original files are not resized, recompressed, or modified. The selected MP4 is copied unchanged; do not infer product facts, certification, availability, rights, or origin from filenames or the imagery.

## Routing and metadata

Primary navigation links to real collection routes and the homepage Private Salon anchor. Metadata uses `https://atelier-aurelia.example` as a reserved placeholder base; configure a verified production origin before publication. No business address, contact channel, social account, fulfilment details, or legal route is invented.

Collection routes are explicitly enumerated at build time. SEO metadata describes editorial studies, not inventory. No Product/Offer structured data or buy flows are generated. The full 88-image and 10-video source inventory, visual suggestions and caveats are in `media-library.md`.

The footer copyright year is a static token in `lib/site-config.ts`. The generated Next.js configuration enables Cache Components, which requires deterministic prerendered output; refresh the year token when the calendar year changes.

## Phase 4B security boundary

- `proxy.ts` enforces canonical collection route slugs and only the explicitly published product slug set; the latter remains empty until products are verified. The request-boundary check is needed because streamed/PPR not-found pages may carry a 200 status.
- `lib/security-config.ts` centralizes response headers and the tested route allowlists. The Next image optimizer is limited to local `/media/**` sources; remote image hosts are not enabled.
- Security headers include nosniff, strict-origin referrer policy, frame denial, restricted permissions, and a report-only CSP. CSP is intentionally not enforced: the actual headless browser check recorded 17 expected report-only inline Next bootstrap notices. Nonce enforcement needs a rendering architecture that can issue per-request nonces.
- HSTS is a deployment gate after a real HTTPS domain is configured. No accounts, API, payment, persistent user input, database, or external service are currently present.

## Phase 4C private selection

- `lib/selection.ts` contains deterministic six-item selection and comparison helpers. Every restored identifier is checked against server-provided products filtered through the existing active-record validator. Editorial assets are not in that product list.
- The root layout supplies only validated active products with one approved primary image to `SelectionProvider`; no gallery or editorial asset dataset is copied into the client feature boundary. The current list is empty because `verifiedProducts` is empty.
- The provider starts with an empty server-compatible state, reads browser storage after hydration, then persists the normalized version-1 `{ version, productIds }` payload. Reads/writes are guarded; storage denial/quota failure leaves the feature in memory. `storage` events synchronize tabs.
- The local key is `atelier-aurelia:private-selection:v1`. It contains stable product IDs only, never contact details, notes, tokens or product copies. This is unencrypted browser storage and is not sent to the Maison.
- `/selection` and `/selection/compare` are server-rendered route shells with small client content boundaries. Comparison presents a semantic table and scrolls within its own region on narrow screens; product facts are drawn only from validated product records and missing values remain “Not provided”.
- A native modal dialog provides the shared tray, browser focus containment, Escape dismissal and opener-focus restoration. There is no server endpoint or account dependency.

# Phase 14 — Visual and Browser Verification

**Status:** Not performed in a browser; no current screenshots were captured. The user’s Edge session was not controlled.

## Environment observed

- Production build succeeded from the primary checkout.
- The server started successfully at `http://127.0.0.1:3100` after confirming the port was free.
- The command environment could not reach that loopback listener (`ETIMEDOUT`) even after a permitted network call.
- Codex’s isolated browser service timed out at service discovery; it did not open a browser tab.
- No installed Playwright/Puppeteer browser harness was found in the project or local browser-cache paths inspected.
- Therefore no browser render, console/network inspection, keyboard run, video playback test or responsive screenshot is claimed.

## Source-level findings only

- `app/collections/[slug]/page.tsx` applies `collection-hero--high-jewellery` only for the `high-jewellery` slug.
- `app/globals.css` scopes the stronger left-to-middle shade to `.collection-hero--high-jewellery .collection-hero-shade`; no other collection shade is targeted by this selector.
- At mobile widths, the existing homepage announcement and hero copy use bounded widths, gutters and `overflow-wrap` behavior. The folio is inset from both page gutters and right-aligned.
- These source facts do not establish perceived image separation, readability, no clipping, correct focal points, no horizontal overflow or runtime behavior. Those require screenshots and browser observation.
- The production layout uses local font files through `next/font/local`. The successful build provides current build-level confirmation; it does not replace a browser font/render inspection.

## User-led browser checklist

The production server launched for this check is at `http://127.0.0.1:3100`. If it is no longer running, start it from `C:\jwellery\atelier-aurelia` with `npm.cmd run start -- --hostname 127.0.0.1 --port 3100` after confirming the successful build is still current.

### Capture genuine screenshots

Save actual browser captures under `docs/phase14/evidence/screenshots/` with names that include route and viewport, for example `home-desktop-1440x900.png` and `high-jewellery-mobile-390x844.png`. Do not reuse Phase 6 or Phase 13 before images as current captures.

Priority route/view pairs:

| Route | Desktop | Mobile |
| --- | --- | --- |
| `/` | 1440×900 | 390×844 |
| `/collections/high-jewellery` | 1440×900 | 390×844 |
| `/collections/gifts` | 1440×900 | 390×844 |
| `/collections` | 1440×900 | 390×844 |
| `/search` | 1440×900 | 390×844 |
| `/selection` | 1440×900 | 390×844 |
| `/selection/compare` | 1440×900 | 390×844 |

Also check responsive layout at 360×800, 430×932, 768×1024, 1024×768, 1280×800 and 1920×1080. Record any horizontal scrolling, truncated copy, overlap, broken crops, unexpected empty-state content or console errors.

### Verify pages and HTTP behavior

- Open `/`, `/collections`, `/collections/women`, `/collections/men`, `/collections/kids`, `/collections/gifts`, `/collections/diamond`, `/collections/emerald`, `/collections/ruby`, `/collections/sapphire`, `/collections/pearls`, `/collections/precious-metals`, `/collections/high-jewellery`, `/collections/maison`, `/collections/jewellery`, `/collections/silver`, `/collections/platinum`, `/search`, `/selection` and `/selection/compare`.
- Confirm `/collections/gifting` redirects to `/collections/gifts` with status 308.
- Confirm an unknown collection and `/products/phase14-invalid-check` return 404.
- Review browser console and failed network requests on home, High Jewellery, Gifts and Search.
- Check image loading and `/_next/image`; confirm there are no unexpected external media/font requests.

### Visual and interaction checks

- High Jewellery: inspect the title over the image at desktop and mobile; verify text separation while the necklace remains visible, and check that other collection routes retain their prior overlay.
- Homepage mobile: read the full announcement, description and folio at 360, 390 and 430 widths; verify no text is clipped and the folio stays inside both gutters.
- Navigation: operate desktop and mobile menu by pointer and keyboard; check destinations, opening/closing, visible focus, Escape behavior, focus entry and restoration.
- Search/discovery: submit normal and malformed queries, compose filters, sort, and inspect the genuine empty catalogue state.
- Selection: inspect the empty state and comparison path. Do not add mock product records.
- Videos: check AA-0065 homepage hero, AA-0098 gift-preparation, and AA-0003 gift-presentation poster, controls, muted/inline behavior where configured, reduced-motion/data-saver/static fallback, playback, and network errors.
- Accessibility: inspect skip link, landmarks/headings, accessible names, alt text, contrast, zoom/reflow, keyboard focus and reduced motion. Run a fresh Axe scan only if an existing approved tool is available; save its actual raw output and review incomplete findings.

Record date, browser/version, exact viewport, route, outcome, console/network issues and genuine screenshot filename. These checks remain pending until actual observations are recorded.

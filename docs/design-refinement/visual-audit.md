# Atelier Aurelia visual audit

**Scope:** source review plus isolated local production screenshots captured before this refinement. This is not browser release QA.

## Design plan

| Area | Atelier Aurelia direction |
| --- | --- |
| Color | Warm Ivory `#EDE7DC`, Parchment `#D8CCBA`, Espresso `#2A211C`, Aged Champagne `#B49A70`, Forest `#263C32`, Midnight `#1B242D` |
| Type | Locally bundled Cormorant Garamond for editorial display; Manrope for navigation, body copy, and controls. Preserve existing weights, scale, tracking, and line-height. |
| Layout | Desktop keeps a spacious, image-led editorial hero with left-aligned copy and a quiet bottom-right folio. Mobile keeps that same composition, with readable copy and every label contained inside the page gutters. |
| Principles | Let the portrait and the two-line “Light, held in form” headline carry the identity. Keep navigation and supporting copy restrained. Use visible focus and reduced-motion behavior already present in the application. Treat imagery as internal review material until rights are cleared. |

### Composition sketch

```text
Desktop                         Mobile
┌─────────────────────────────┐  ┌──────────────────┐
│ navigation        wordmark  │  │ menu   wordmark  │
│                             │  ├──────────────────┤
│  quiet label     portrait   │  │ label            │
│  Light, held     portrait   │  │ Light, held      │
│  in form.        portrait   │  │ in form.         │
│  short copy      portrait   │  │ wrapped copy     │
│  two clear links portrait   │  │ links            │
│              folio          │  │          folio   │
└─────────────────────────────┘  └──────────────────┘
```

The hero copy is left aligned to the same page gutter as the rest of the content. The desktop image remains the defining visual; mobile preserves its portrait crop while allowing text to wrap within the viewport.

## Review against the brief

The plan retains the supplied house identity, colors, local fonts, existing content hierarchy, and low-motion editorial character. It does not add a generic card system, new accent colors, extra eyebrow labels, or decorative animation. The only implementation change is a mobile containment correction prompted by the captured overflow: the announcement, supporting paragraph, and decorative folio must not extend past the viewport.

The requested UI/UX Pro Max skill could not be installed safely because its published CLI does not implement the documented `--dry-run` option; Python 3 is also unavailable and must not be installed automatically. The review therefore uses the installed Frontend Design skill and the repository’s existing design and benchmark documentation. No claim is made that UI/UX Pro Max research was used.

## Observed issues

1. **Mobile announcement clipping:** the centered announcement extends beyond the right edge at the captured 390 px viewport.
2. **Mobile hero copy clipping:** the description stays on a long line and is clipped at the right edge.
3. **Mobile folio clipping:** the decorative hero index exceeds the available width near the bottom-right corner.
4. **Evidence limitation:** the Gifts capture retained a nonzero scroll position and is excluded. Only the home desktop, home mobile, and empty selection desktop captures are retained as pre-change evidence. No post-change browser capture or release QA is claimed.

## Audit source and limits

Reviewed the home page, site header, global CSS, font loading, design system, benchmark adaptation, security/release records, and Phase 12 media clearance summary. Desktop hero rules are unchanged by the proposed mobile-only CSS. Browser console, keyboard/focus, video, and rights checks remain open. All 30 registered media assets remain `UNKNOWN`; the commercial publication decision remains **NOT CLEARED**.

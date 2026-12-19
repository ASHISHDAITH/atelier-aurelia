---
name: atelier-aurelia-design-system
description: Govern CSS custom properties, 4px spacing scale, 12/8/4 96rem reference grid alignment, and typography clamps in app/globals.css and app/phase18f-homepage.css. Use when auditing token drift, adding layout containers, or refactoring stylesheets across Atelier Aurelia.
---

# Atelier Aurelia Design System

Enforce one unified styling token architecture across every route without CSS Module collisions or duplicate overrides.

## Trigger & Inputs
Invoke when editing `app/globals.css`, `app/phase18f-homepage.css`, `app/phase18a.css`, `app/phase18d.css`, `app/layout.tsx`, or `docs/design-system.md`.

## Procedure
1. **Token Check:** Reuse `:root` tokens in `app/globals.css` (`--color-onyx`, `--color-carbon`, `--color-graphite`, `--color-porcelain`, `--color-champagne`, `--color-platinum`, `--color-bordeaux`, `--space-1`..`--space-32`, `--content-width: 96rem`).
2. **Grid Alignment:** Desktop `>= 1200px` (`12` cols, `48–64px` gutters), Tablet `768–1199px` (`8` cols, `24–32px` gutters), Mobile `<= 767px` (`4` cols, `18–22px` gutters). Align `.section-wrap`, `.header-inner`, `.footer-inner`, `.collection-hero-copy`, and `.met-archive-inner` unless intentional full-bleed media applies.
3. **Turbopack CSS Safety:** Because `next.config.ts` compiles CSS with `@tailwindcss/turbopack`, never place component layout styles inside `*.module.css`; declare global semantic classes in `app/globals.css`.
4. **Font Lock:** Use only local WOFF2 variables (`--font-editorial` Cormorant Garamond, `--font-interface` Manrope) configured in `app/layout.tsx`.

## Output Format
- Token diff summary (no raw hex values added outside `:root`).
- Breakpoint & container alignment confirmation (`0px` overflow target).

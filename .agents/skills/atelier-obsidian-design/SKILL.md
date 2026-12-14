---
name: atelier-obsidian-design
description: Project-specific visual design system and browser QA standard for Atelier Aurelia ("The House of Light", creative direction "The Obsidian Maison"). Use before styling, editing layout CSS, writing visible copy, or verifying built routes.
---

# Atelier Aurelia — Obsidian Maison Design System

Follow this project standard whenever modifying layout, typography, colour tokens, components, or visible interface text.

## Colour & Surface Tokens (`app/globals.css`)
- **Black Onyx:** `#090A0C` (`--color-onyx`) — Hero base, announcement bar, Maison footer
- **Carbon:** `#17191D` (`--color-carbon`) — Sticky header, full-bleed `.breadcrumbs`, dark editorial bands
- **Graphite:** `#272A30` (`--color-graphite`) — Holding art and feature containers
- **Porcelain:** `#F3F0E9` (`--color-porcelain`) — Editorial light sections and readable dark-surface copy
- **Antique Champagne:** `#B49A70` (`--color-champagne`) — Hairline accents, monogram outlines, focus accents
- **Platinum Mist:** `#B7BDC5` (`--color-platinum`) — Secondary dark-surface metadata
- **Deep Bordeaux:** `#40232D` (`--color-bordeaux`) — Restrained closing-section background depth

Do not add duplicate token layers inside `app/phase18a.css` or `app/phase18d.css` or CSS Modules (`next.config.ts` compiles `*.css` via `@tailwindcss/turbopack`, stripping CSS module class hashes — keep all scoped styles in `app/globals.css` or `app/phase18f-homepage.css`).

## Typography & Reference Grid
- Local variable fonts only (`Cormorant Garamond` `--font-editorial`, `Manrope` `--font-interface`); no remote font imports.
- Navigation, buttons, and eyebrows: `>= 0.72rem`. Body copy: `>= 0.875rem`. No all-uppercase multi-sentence paragraphs.
- Container: `--content-width: 96rem` across `.section-wrap`, `.header-inner`, `.footer-inner`, `.collection-hero-copy`, and `.met-archive-inner`.
- Breakpoints: Desktop `>= 1200px` (`12` cols, `48–64px` gutters), Tablet `768–1199px` (`8` cols, `24–32px` gutters), Mobile `<= 767px` (`4` cols, `18–22px` gutters).

## Brand Copy & Closing Section Rules
- Keep English fine-jewellery terminology. Never reintroduce `Private Salon`, `Salon`, `Private club`, or `Appointment lounge` into visible UI copy. Keep URL paths (including `/collections/maison`) intact.
- Preserve the closing section (`Fine Jewellery` / `Every detail, considered.` / `Explore the Collections`) and the 4-column footer (`Jewellery Collections`, `Discover`, `Precious Materials`).

## Mandatory Verification
- Run `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd test`, `npm.cmd run build`, and `git diff --check`.
- Inspect rendered desktop, tablet, and mobile screenshots in headless Chrome against `next start` (`0px` horizontal overflow, zero broken images, zero console/network errors).

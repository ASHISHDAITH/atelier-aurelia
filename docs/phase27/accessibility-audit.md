# Phase 27 â€” Accessibility Certification Report (WCAG 2.2 Level AA)

**Target:** WCAG 2.2 Level AA (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, `best-practice`)
**Automated Scanner:** `axe-core` (`node_modules/axe-core/axe.min.js`) injected cleanly into headless Chrome CDP (`16` full scans across `8` page categories Ã— Desktop `1440x900` and Mobile `390x844`).
**Manual Browser Verification:** Keyboard `Tab`/focus order, `Escape` closing, focus restoration, `prefers-reduced-motion` emulation, heading hierarchy, and visual inspection of screenshots.

---

## 1. Automated `axe-core` Audit Summary (Before -> After)

- **Baseline Findings Fixed:**
  1. `label-content-name-mismatch` (**Serious**, WCAG 2.5.3 Label in Name): `7` baseline elements resolved to **`0`** across all pages (`.brand-lockup` in header & footer, `.hero-video-toggle`, `.generation-card--*`, `.current-edit-feature-image`).
  2. `region` (**Moderate**, landmark containment): `.announcement` top banner resolved cleanly via `aria-label="House announcement" role="region"` (**`0`** violations across all pages).
  3. `/search` Duplicate `<h1>`: Resolved (`h1Count: 2` -> **`1`**).
- **Post-Fix Automated Result:** **`0` critical, `0` serious, `0` moderate, `0` minor violations across all `16` `axe-core` scans.**

---

## 2. Manual Keyboard, Focus & Motion Checks

- **Mobile Navigation Dialog (`MobileNavigation`):** Verified click/keyboard open (`isOpen: true`, focus lands cleanly inside `#mobile-menu`), `Escape` (`cancel` event) closes dialog (`isClosedAfterEsc: true`), and native browser `<dialog>` focus returns automatically to `BUTTON.mobile-menu-toggle` (`focusReturnedToToggle: true`).
- **Reduced Motion (`prefers-reduced-motion: reduce`):** Emulated in Chrome CDP on `/`; hero `<video>` stays unmounted (`videoMountedUnderReducedMotion: false`) with static poster + clear `Play film (hero editorial video)` toggle intact.
- **Landmarks & Skip Link:** Single `<main id="main-content" tabIndex={-1}>`, banner `<header>`, `<nav>`, `<footer className="site-footer">`, announcement `role="region"`, and `#main-content` skip link verified on every route.
- **Touch & Contrast Limitation Note:** Automated `axe-core` + manual keyboard/reduced-motion/screenshot inspection passed `100%`; formal external assistive screen-reader testing (NVDA/VoiceOver user walkthrough) remains documented as an owner manual sign-off recommendation before Phase 28 commercial launch.

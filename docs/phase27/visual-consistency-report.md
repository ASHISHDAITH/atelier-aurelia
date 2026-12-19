# Phase 27 â€” Visual Consistency & Design QA Report

**Design Identity Verified:** `THE OBSIDIAN MAISON â€” THE HOUSE OF LIGHT`
**Palette:** Black Onyx `#090A0C`, Carbon `#17191D`, Graphite `#272A30`, Porcelain `#F3F0E9`, Antique Champagne `#B49A70`, Platinum Mist `#B7BDC5`, Deep Bordeaux `#40232D`
**Typography:** Local Cormorant Garamond + Manrope

---

## 1. Visual Findings Audited & Resolved

1. **`320x720` Narrow Mobile Header Overlap (`app/globals.css`):**
   - **Observed (`home-320.png` baseline):** Centered `.brand-lockup` collided slightly with left-aligned `MENU` toggle at `320px` width.
   - **Fix:** Added `@media (max-width: 359px)` tightening `.header-inner` to `grid-template-columns: auto 1fr`, hiding `.header-spacer`, right-aligning `.brand-lockup`, and compacting `.brand-mark` (`1.95rem`) â€” leaving `>= 360px` layouts untouched while giving crisp separation at `320px` (verified in regenerated `home-320.png`).
2. **`/search` Excess Top Gap Above Search Form (`app/search/page.tsx`):**
   - **Fix:** Trimmed inner `.search-hero` top padding and outer header bottom spacing so `/search` maintains balanced editorial rhythm alongside `CLS = 0` (`search-1440.png`).
3. **12-Viewport Responsive Sweep (`1920x1080` down to `320x720`):** `0` horizontal overflows across all `60` route Ã— viewport checks (`scrollWidth <= clientWidth`), balanced 12/8/4 grids, clean empty-catalogue cards (`0 verified pieces`), and consistent Obsidian/Porcelain alternation.

# Atelier Aurelia — Responsive Visual & Interactive QA Summary (`docs/responsive-qa.md`)

**Tested Target Viewports:** `1920x1080`, `1440x900`, `1280x800`, `919x900`, `768x1024`, `390x844`, `360x800`, `320x720` (`60` automated responsive checks + `4` Cloudflare Worker hero captures + `15`-category desktop & mobile Chrome verification).

| Breakpoint | Layout Behaviour Verified | Measured Result |
|---|---|---|
| Desktop (`1920px`, `1440px`, `1280px`) | 12-col max `96rem` measure; full-bleed hero with dark negative-space left typography + illuminated collar/earring on right; 3-col collection cards & `4:5` vitrine plates | `overflowX <= 0`, `heroTop === headerBottom` (`117px`), `0` broken images, `0` console errors |
| Tablet (`919px`, `768px`) | 8-col fluid gutters (`1.5–2rem`); 2-col editorial reference & collection grids; clean header wrap prevention | `0` horizontal overflow, `0` axe violations |
| Mobile (`390px`, `360px`, `320px`) | Sticky mobile header + focus-trapped dialog menu (`Esc` returns focus); hero stacks `3:2` portrait cleanly above `#090A0C` headline/CTAs (zero overlap over necklace/earring); `collection-editorial-reference-grid` 2-column vitrine (`381px–767px`) collapsing to 1 column (`<= 380px`) | `overflowX === 0`, compact readable CTA without clipping on `320px`, `0` broken images |

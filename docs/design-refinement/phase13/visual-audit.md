# Phase 13 visual audit

**Date:** 2026-12-11
**Checkout:** feat/phase-4c-private-selection at 0e8636159dd24e4b73ff32e73db4557116d5c78f
**Scope:** source review and retained historical screenshots. No Phase 13 browser render was available at audit time; do not treat old captures as current before/after evidence.

## Skill and role use

Both project-local skill files were verified and read in full: frontend-design at .agents/skills/frontend-design/SKILL.md and frontend-code-review at .agents/skills/frontend-code-review/SKILL.md. The review skill records pin 033d1c5d8bccc311fc3c4362690a482016651b96; its MIT license is present. The injected skill list for this session did not expose either name, so direct file use is recorded rather than claiming session discovery. The existing frontend-design pin and Apache 2.0 license were preserved. UI/UX Pro Max remains uninstalled.

The audit used the documented responsibilities for jewellery creative direction, art direction, premium UX, frontend engineering, product media, accessibility and performance. They were review perspectives, not active agents.

## Design plan

| Axis | Phase 13 direction |
| --- | --- |
| Color | Keep the locked Warm Ivory, Parchment, Espresso, Forest, Oxblood, Midnight and champagne brand hues. Readable text variants may derive from existing champagne/ink colors. Strengthen only the left-side shadow, derived from the existing shared overlay color, on the High Jewellery hero. |
| Type | Keep locally hosted Cormorant Garamond and Manrope, their existing scale and line breaks. |
| Layout | Keep the current header, left-aligned collection copy and full-bleed imagery. Make the High Jewellery headline field quieter while its central image remains the focal point. Preserve the clean text-only collection directory. |
| Principles | One visual lead per route, generous negative space, restrained editorial tone, responsive image crops, no invented products, no extra motion, and no added assets. |

### Composition sketch

```text
High Jewellery hero — current                       Refined intent
┌─────────────────────────────────────┐             ┌─────────────────────────────────────┐
│ title     title/image compete       │             │ quiet shadow field     jewellery   │
│ headline across bright detail       │   →         │ headline                remains    │
│ copy and image share the same area  │             │ copy                    luminous  │
└─────────────────────────────────────┘             └─────────────────────────────────────┘
```

The text remains left aligned to the existing page gutter. The change is a localized shadow gradient, not a new panel, color, font, image, or layout system.

## Critique before implementation

The existing hero image and headline are already distinctive. A new card system, replacement photography, gold-on-black theme, 3D widget, extra eyebrow labels, or scattered animation would dilute the house direction and/or imply a verified item. The collection directory is intentionally typography-led and its generous rows read as an editorial index; adding image tiles would add no verified collection facts and would increase use of rights-unknown media. Keep both unchanged.

A prior retained High Jewellery screenshot shows the bright, centered necklace crossing behind the headline. A stronger left-to-center shadow lets the display type read cleanly without hiding the piece. Only that route receives the revised overlay. The global reduced-motion override already covers transitions, animations and smooth scrolling, so it is retained without redundant CSS.

## Route and component review

- **Homepage:** the portrait, two-line “Light, held in form.” headline and restrained Maison/Sélection sections provide a clear focal hierarchy. Prior mobile source work bounds the announcement, copy and folio; no new hero treatment is warranted without a fresh browser render.
- **Collection index and all collection routes:** one taxonomy drives route headings, cover mappings and shared discovery templates. The index is a calm text directory; individual landings carry their distinct editorial imagery and title. Audience, metal/stone appearance and occasion remain clearly caveated as editorial, not product facts.
- **High Jewellery:** clear title, image-led campaign frame and visible editorial disclaimer. In retained 1440×900 evidence the central necklace is bright beneath the title. Apply a route-specific dark falloff on the copy side.
- **Search, filters, sort, product cards and quick dossier:** source review confirms verified-product data is the sole publishing path. Since verifiedProducts is empty, there are no real product cards/dossiers to visually review and the empty catalogue state must remain honest.
- **Product page, gallery and zoom:** templates support approved gallery imagery and native dialog navigation, but no published product can reach them while the approved catalogue is empty. Preserve behavior; defer rendered evaluation until verified records and cleared product media exist.
- **Selection, comparison and empty states:** source preserves the empty selection state and only stores approved product identifiers. Do not add sample products for visual density.
- **Navigation and footer:** responsive desktop/mobile structures already share the locked tokens and visible global focus treatment. Do not change interaction code absent fresh browser evidence.
- **Video:** user-initiated native controls, no preload, existing posters and motion-aware hero behavior stay intact.

## Research references considered

The curated 50-repository catalog and its license/security review were consulted. 3D candidates included Madewill/3D-Jewelry-webgi and regard2462/Facette; jewellery design context included mrachinskiy/jewelcraft. Their license and stack obligations make copying code/assets inappropriate for this phase. No external code, styles, images, logos, models or media are reused. See the 3D recommendation for the no-model decision.

## Evidence limits

Retained screenshots at docs/design-refinement/evidence/before and docs/phase6/evidence/screenshots are historical and predate this Phase 13 checkout; they are context only and are not relabelled as current before/after pairs. The primary checkout has a partial node_modules tree (Next, React, TypeScript, Tailwind and local binaries are missing or invalid), and localhost:3000 did not respond. The phase4a-baseline directory is not a Git checkout; a 13-path source/config/lock comparison found differences in app/globals.css and app/collections/[slug]/page.tsx, so it is not treated as synchronized or used for verification. Therefore fresh local browser, visual screenshot, console, route, keyboard, video or post-change checks remain unavailable. See visual-verification-report.md.

All 30 media entries remain UNKNOWN. Product truth, source media, assets and rights status are unchanged.


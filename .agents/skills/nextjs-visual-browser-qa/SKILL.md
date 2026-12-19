---
name: nextjs-visual-browser-qa
description: Execute real Chromium CDP multi-viewport inspection, interactive drawer/menu/filter verification, image integrity checks, and screenshot visual review against production Next.js builds. Use whenever UI components, routes, or styles are updated.
---

# Next.js Visual Browser QA

Verify built visual quality and client interactivity in real Chromium across desktop, tablet, and mobile viewports — never infer layout health from DOM checks alone.

## Trigger & Inputs
Invoke after `npm.cmd run build` completes when validating homepage, `/collections/*`, `/discover/*`, `/search`, `/selection`, or layout/CSS edits.

## Execution Protocol
1. **Clean Production Run:** Start `npm.cmd run start -- --port <port>` ephemerally within one verification command, probing readiness first.
2. **Viewport Matrix:** Capture & inspect screenshots in `scratch/` at all seven widths: `1920×1080`, `1440×900`, `1280×800`, `1024×768`, `919×903`, `390×844`, and `360×800`.
3. **Runtime Telemetry Assertions:** Record per route: `scrollWidth <= clientWidth` (`overflowX === false`), zero `complete === true && naturalWidth === 0` images, zero `console.error`/`pageerror`/HTTP `>= 400` responses, zero forbidden `salon` text, and live keyboard focus/menu/Selection-drawer checks.
4. **Visual Inspection:** Open saved PNGs with `read_file` to inspect header wrapping, breadcrumb backdrop contrast, card crop framing, exhibition gradient scrims, and footer grid spacing.

## Output Format
- Viewport matrix table + interactive flow results + list of inspected PNG paths and visual defects resolved.

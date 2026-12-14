# User-Led Accessibility Checklist

This checklist does not authorize Codex to control Edge. The Phase 10 brief requires fresh explicit authorization before any browser control. The prior session ended with a physical Escape command and must not be resumed or worked around.

## Local URL and build

- Previous Phase 8 observation used http://127.0.0.1:3100/. This is historical and may be stale; do not assume the port is still active.
- Start or identify the intended local production server yourself. Verify the running process and listening port. Request the exact URL and record its HTTP response.
- In Microsoft Edge, confirm the address bar exactly matches the verified local origin and the loaded build corresponds to the current source.
- Record date, Edge version, viewport, route and build identity. Do not use an unrelated tab/account.
- Capture genuine screenshots for desktop (1440x900) and mobile (390x844 and 360x800), with route and viewport in filenames.

## Routes to inspect

1. Homepage
2. Collection index
3. Gifts
4. Women
5. High Jewellery
6. Search
7. Selection Tray
8. Comparison

## Keyboard and focus

- Begin at page start and use Tab/Shift+Tab to check logical order and visible focus.
- Activate and verify the skip link reaches main content.
- Operate primary navigation, collection disclosure controls and search using the keyboard.
- Open/close mobile navigation, use Escape, and confirm focus returns to its opener.
- Test search input and result/empty state.
- Test selection actions and comparison controls in the empty catalogue state; do not invent product records.
- Confirm no keyboard trap and that focus is not lost or hidden.

## Semantics and assistive technology

- Check page landmarks, one clear H1, heading hierarchy, link purpose and button names.
- Review image alternatives for meaningful content versus decorative images.
- Inspect video controls, accessible description, pause/play behavior and reduced-motion fallback.
- With Windows Narrator if available, check navigation, headings, links, search labels/status and video controls.

## Visual accessibility

- Test browser zoom and text scaling, content reflow and horizontal overflow.
- Check visible focus and text contrast.
- Verify statuses are not communicated by color alone.
- Check reduced-motion behavior.

## Fresh Axe evidence

After the verified URL is open, run Axe against the local page. Save the actual JSON, not a fabricated summary. Include violations, passes, incomplete items, rule IDs, affected selectors/nodes, impact and descriptions. Record the exact URL, route, Edge version, date and viewport. Manually triage incomplete checks. Axe results do not certify WCAG conformance.

## Record each finding

For each route and check, record method, expected behavior, observed result, reproduction steps, severity, screenshot/reference and remediation or remaining limitation. Do not mark a check passed unless it was performed.

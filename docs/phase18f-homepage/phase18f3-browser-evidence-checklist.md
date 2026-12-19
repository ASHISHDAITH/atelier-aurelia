# Phase 18F.3 — Browser evidence checklist

**Review URL:** record only after the launcher verifies server ownership and exact build.  
**Build ID:** `rrdfI2ZGBB8ALMUVSmv24`  
**Expected title:** `Atelier Aurelia — The House of Light`

Save genuine Edge captures under `docs/phase18f-homepage/evidence/after/`. Record the route and viewport dimensions in each filename or in the evidence index. Do not edit or fabricate captures. The Maison page/video is outside this phase.

## Runtime identity gate

- [ ] `.next/BUILD_ID` exactly matches the expected build.
- [ ] Dynamic loopback port was confirmed absent from `netstat` before launch.
- [ ] `Start-Process` PID and start time recorded.
- [ ] PID remains alive and is a Node process.
- [ ] `netstat -ano -p tcp` LISTENING row for the exact port has the same PID.
- [ ] TCP connection succeeds.
- [ ] Homepage responds HTTP 200 with exact title.
- [ ] Uncached homepage HTML contains the expected build ID and excludes the old ID.
- [ ] Build-specific manifest returns HTTP 200 and matches the local build manifest.
- [ ] Session, stdout, and stderr logs retained under the user-local Phase 18F Temp folder.
- [ ] Launcher opened the verified URL in normal Microsoft Edge.

## Responsive captures and visual review

Capture a genuine screenshot at each viewport:

- [ ] Desktop — 1904 × 918
- [ ] Desktop — 1440 × 900
- [ ] Tablet — 768 × 1024
- [ ] Mobile — 390 × 844

For each viewport, review and record:

- [ ] Announcement strip is legible and aligned.
- [ ] Primary navbar is balanced; centred logo, monogram, wordmark, and tagline do not overlap.
- [ ] Navigation typography, hover, and active states are clear.
- [ ] Search and Private Selection controls are aligned and usable.
- [ ] Hero image/poster, video, title, supporting copy, and CTAs are visible and composed correctly.
- [ ] “A study in quiet radiance” has balanced columns and spacing.
- [ ] “Form in focus” has coordinated heading, note, image proportions, stagger, and captions.
- [ ] “Find a point of view” has consistent grid widths and responsive spacing.
- [ ] Jewellery, Silver, and Platinum destination artwork feels finished without implying products.
- [ ] Footer layout and links are visible and usable.
- [ ] No horizontal overflow, clipped text, broken image, or unexpected layout shift.
- [ ] Spacing and reading order are appropriate at this viewport.

## Interaction and accessibility smoke checks

- [ ] Tab through header, hero, destination links, and footer; focus remains visible.
- [ ] Open and close the mobile menu with keyboard; verify Escape, focus containment, and return focus.
- [ ] On a fine pointer, the editorial cursor appears only over linked destination cards and follows the pointer without blocking clicks.
- [ ] Blank space, search, text inputs, and other controls retain the system pointer.
- [ ] On touch viewport/device emulation, custom cursor is absent and links remain operable.
- [ ] Under `prefers-reduced-motion: reduce`, custom cursor, image zoom, and arrow motion are suppressed.
- [ ] Browser back and forward navigation work after following a collection destination.

## Homepage film review

- [ ] AA-0065 source is the expected homepage film; do not substitute media.
- [ ] Confirm playback in Edge and record that visible frames change over time.
- [ ] Pause and resume; verify the control label and pressed state follow actual playback.
- [ ] Verify muted inline playback.
- [ ] Verify poster before playback and fallback after a simulated/observed load failure where safe.
- [ ] Verify reduced-motion behavior and the manual playback control.
- [ ] Record Console errors and Network failures or unexpected media requests.
- [ ] Attach genuine evidence and record observations, browser version, route, and viewport.

## Findings and disposition

| Area | Pass / issue | Evidence filename or observation |
| --- | --- | --- |
| Desktop 1904 × 918 | Pending | |
| Desktop 1440 × 900 | Pending | |
| Tablet 768 × 1024 | Pending | |
| Mobile 390 × 844 | Pending | |
| Header and navigation | Pending | |
| Homepage sections and destination cards | Pending | |
| Keyboard/focus and responsive interaction | Pending | |
| Console and Network | Pending | |
| AA-0065 playback | Pending | |

Do not mark acceptance complete until genuine Edge observations and screenshots have been attached and reviewed. This checklist does not close Phase 3A's separate rights, backup, or release gates.

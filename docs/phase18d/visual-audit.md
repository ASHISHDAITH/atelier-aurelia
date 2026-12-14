# Phase 18D visual audit

## Source-backed findings

| Area | Finding | Change |
| --- | --- | --- |
| Header | `app/globals.css` put a Porcelain rectangle and padding behind the centered brand link while the header itself was dark. | Removed the rectangle and retained the monogram, complete wordmark, tagline, navigation, search and Selection Tray destinations. |
| Homepage | The hero poster and AA-0065 film were mapped; the play/pause affordance was absent and stale playing state could obscure the poster after scroll exit/re-entry. | Added a visible play/pause/retry button and reset state as the hero leaves view. Poster remains the stable fallback. |
| Selected Expressions | Three images had subtly different proportions and the middle card's large offset made captions feel disconnected. | Kept a restrained stagger and aligned the image ratio and caption rhythm. |
| Collection directory | Empty collection image mappings rendered a repeated monogram. | Replaced only unmapped slots with an abstract line and collection-name plate; assigned media is unchanged. |
| Journey routes | Routes without a mapped asset created a tall text-only hero. | Added a small, clearly abstract editorial study, with no claim that it represents jewellery or product. |
| Maison | Copy column could become too narrow near tablet widths. | Widened the copy track and use one-column order on smaller screens. |
| Salon and Current Edit | Deep Forest was a core section background, outside the Phase 18D palette. | Reframed those sections in Carbon/Graphite; Bordeaux is limited to a thin accent. |
| Footer | Grouping was present, but link labels were very small. | Increased contrast and minimum text size in the active stylesheet. |

## What remains unverified

This report is based on source inspection and the supplied Phase 18A/18C screenshots, not a post-change Edge rendering. No screenshot was fabricated. Browser layout, visual contrast after compositing, keyboard focus, console/network and real video playback still need actual Edge review. See [`responsive-review.md`](responsive-review.md) and [`browser-evidence-index.md`](browser-evidence-index.md).

## Deliberate restraint

No new campaign imagery was added because the current project media register still has 30 `UNKNOWN` publication statuses. The new typographic treatments resolve empty media frames for local review while the missing-media shot list specifies the production work needed after rights clearance.

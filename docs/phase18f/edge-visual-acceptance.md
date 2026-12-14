# Phase 18F Edge visual acceptance

**Status: NOT RUN — the required persistent owner-desktop server has not yet been started.**

The prior Phase 18E Edge test used a temporary InPrivate window and returned `ERR_CONNECTION_REFUSED` / `ERR_CONNECTION_TIMED_OUT`; it did not load the site and is not visual evidence. The next attempt must use the URL printed by `scripts/phase18f/Start-AtelierAurelia-EdgeReview.ps1` in a normal Edge window on that same desktop, followed by Ctrl+Shift+R.

Do not report a visual pass until the homepage and representative routes remain reachable through navigation and back to the homepage. Inspect logo/wordmark, header proportions, Obsidian palette and Porcelain transitions, typography, crops, placeholders, spacing, footer, hero poster/controls, missing media and horizontal overflow. Note incomplete content honestly; no redesign is authorized here.


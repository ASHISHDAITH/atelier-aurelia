# Phase 18D browser evidence index

## Available baseline evidence

Seven owner-supplied before screenshots are preserved in [`docs/phase18a/evidence/before`](../phase18a/evidence/before/). They predate the Phase 18D changes and are not after evidence. The owner also supplied website walkthrough recordings in `C:\Users\Admin\Videos\Screen Recordings`; those are review captures, not campaign films.

## Phase 18D after evidence

No genuine after screenshot has been captured in this execution. No file in this index is fabricated or a browser acceptance claim.

| Evidence needed | Route / test | Status |
| --- | --- | --- |
| Desktop screenshot | `/`, 1440×900 | Pending manual Edge |
| Tablet screenshot | `/collections`, 768×1024 | Pending manual Edge |
| Mobile screenshot | `/`, 390×844 | Pending manual Edge |
| Small mobile screenshot | `/discover/occasion/travel-signatures`, 360×800 | Pending manual Edge |
| Route review | Collections, wearer, occasion, expression, Current Edit, Maison, Private Salon | Pending manual Edge |
| Video review | Homepage AA-0065 and Maison AA-0002; element diagnostics and real playback | Pending manual Edge |
| Console/Network | all reviewed routes, media request and errors | Pending manual Edge |

## Owner capture checklist

1. Confirm the local production URL and build ID from `runtime-verification.md` before using Edge.
2. Capture unedited Edge screenshots at the sizes above; keep address bar or note route and viewport alongside each image.
3. On desktop, activate Play, Pause, Resume and test scroll-out/scroll-in. Record the video element's `currentSrc`, `readyState`, `networkState`, `paused`, `currentTime`, `duration`, `videoWidth`, `videoHeight` and `error`; note whether `play()` resolves.
4. Test mobile poster and manual play, reduced motion/data saver, browser Back/Forward, keyboard focus and selection controls. Save Console and Network findings without credentials.
5. Place genuine evidence under `docs/phase18d/evidence/` and append filenames, route, viewport, date and operator to this index.

Do not add invoices, personal billing records, account screenshots or private Adobe evidence to the Git repository.

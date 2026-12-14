# Phase 18F video playback review

**Status: NOT RUN — no video frame progression was observed in the required persistent Edge session.**

| Film | Source | Poster | Required actual-browser test |
| --- | --- | --- | --- |
| Homepage hero AA-0065 | `/media/phase1/model-wearing-diamond-necklace-editorial.mp4` | `/media/phase1/hero-editorial-portrait.jpg` | Poster, initial load, autoplay behavior, Play/Pause/Resume, visible frame progression, reduced motion, fallback and Network response |
| Maison arrival / shop-opening reference AA-0002 | `/media/phase2/aa-0002.mp4` | `/media/phase1/maison-interior.jpg` | Poster, Play/Pause/Resume, visible frame progression and Network response |

The prior H.264/AAC file probe and AA-0065 HTTP HEAD are inherited metadata/delivery evidence only. They do not establish playback. Record `currentSrc`, `readyState`, `networkState`, `paused`, `currentTime`, `duration`, `videoWidth`, `videoHeight`, `error`, and whether `play()` resolves. Do not call the depicted boutique an Atelier Aurelia location without evidence.


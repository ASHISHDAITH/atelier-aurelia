# Phase 18D shop-opening / cinematic film debug report

## Route identity

No route or component called “shop opening” was found in the app source. The nearest arrival story is AA-0002 on `/collections/maison`. That clip depicts a boutique entrance and is not evidence that the place belongs to Atelier Aurelia. The homepage cinematic hero is the separate AA-0065 film. The supplied website walkthrough is not a campaign film and was not mapped into the app.

## AA-0065 hero source diagnostics

| Check | Finding |
| --- | --- |
| Source | `/media/phase1/model-wearing-diamond-necklace-editorial.mp4`, manifest ID AA-0065 |
| Source copy | 2,806,201 bytes; SHA-256 `525f6f020e71f1065e6ee2ac7a76d78d767796a6cb1112868211e25778a5704d` |
| Probe metadata | H.264 video, AAC audio, 1920×1080, 8.165 s container duration, approximately 11.76 fps; media provenance record |
| Poster | `/media/phase1/hero-editorial-portrait.jpg`; exists and remains underneath film |
| Component behavior | muted, loop, `playsInline`, metadata preload, desktop in-view autoplay when motion/data preference allows; mobile/reduced-motion/data-saver receives poster |
| CSP | Media is allowed from `'self'` by the project’s report-only CSP; this is not an enforced policy or proof of browser playback |
| Edge element values / `play()` | NOT OBSERVED; no real Edge session evidence available at report time |
| Network request / play-pause-resume / loop seam | NOT OBSERVED in Edge; previous source notes flag a possible visible loop seam |

## Correction

The in-view observer previously unmounted the video on exit without clearing `isPlaying`. On re-entry, a new video could inherit the old “playing” class and obscure the poster while loading. The component now clears playing/user-pause state when it leaves view, exposes an accessible Play/Pause/Retry button, handles manual playback on reduced-motion/data-saver/mobile, and keeps the poster visible until the `playing` event. Playback errors return to the poster. Muted playback remains in place.

This source correction is not a playback acceptance result. Verify in Edge: `currentSrc`, `readyState`, `networkState`, `paused`, `currentTime`, `duration`, `videoWidth`, `videoHeight`, `error`; call `play()` from the button, observe resolve/reject; pause/resume; scroll out/in; test mobile poster then manual play, reduced motion/data saver, console and Network.

## Encoding and derivative status

FFmpeg/ffprobe are installed. No derivative was created: the present H.264/AAC 1080p source has a valid probe record and no verified playback failure that justifies a transcode. Master media in `C:\jwellery\photo` remains untouched. The existing AA-0065 hash is recorded above; output profile/hash/delivery path are **not applicable** because no output was produced.

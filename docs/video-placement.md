# Editorial Video Placement

Every film has one primary placement. AA-0065 is the only default autoplay film. The homepage hero video is muted, inline and played only while its hero frame is in view, on desktop and mobile when reduced-motion is not requested and data-saver is not enabled. The approved OEI-0004 still remains visible as the poster/fallback. The project owner supplied an attestation on 2026-12-18 that the video is owner-created/owned or covered by commercial-use permission; the register records that attestation without claiming independent review of a separate licence document. All other videos use native controls, `preload="none"`, inline playback, a static poster and user-initiated playback. They do not autoplay on scroll. No external player or video SDK is used. Native controls remain available for tracks with audio; review captions if speech is confirmed.

| ID | Primary placement | Implementation note |
|---|---|---|
| AA-0065 | Homepage cinematic hero | Muted, inline, in-view autoplay; poster fallback; reduced-motion/data-saver guard. Loop seam needs owner review. |
| AA-0018 | Diamond editorial introduction | Native controlled film, gemstone identity unverified. |
| AA-0055 | High Jewellery macro study | Controlled detail film; stone-like subject is not graded or certified. |
| AA-0069 | Women contained editorial module | Multi-view/storyboard moments stay inside a contained frame, not full-bleed. |
| AA-0063 | Men collection story | Controlled, with audience/material inference caveat. |
| AA-0039 | Kids heirloom still-life story | Sampled frames show jewellery on marble; no child wearing scene. |
| AA-0076 | Precious Metals surface study | White-metal appearance only; never label silver or platinum. |
| AA-0098 | Gifts step 2 — preparation | “Prepared with care”; hands place necklace in open box. Not recipient unboxing. |
| AA-0003 | Gifts step 3 — final presentation | Ribboned packaging comes after preparation. No fulfillment promise. |
| AA-0002 | The Maison arrival story | Depicted boutique is not represented as an Atelier Aurelia location. |

Gift video posters are distinct, local frame extracts: AA-0098 uses `public/media/phase2/posters/aa-0098-poster.jpg` sampled at 5.0 seconds (necklace placed in the open box); AA-0003 uses `public/media/phase2/posters/aa-0003-poster.jpg` sampled at 4.0 seconds (finished ribboned presentation). Confirm the visible poster and playback in Edge before release; this has not yet had browser review.

## Gifting order

1. Gift stills establish the visual context.
2. AA-0098 shows a necklace being placed into an open jewellery box (“Prepared with care”).
3. AA-0003 shows final ribboned presentation.

No video currently demonstrates recipient unboxing. Any shipping, gift wrapping, personalization, delivery, return or appointment feature requires operational confirmation before copy is added.

## Delivery and accessibility

- Native MP4, no additional player dependency.
- Only AA-0065 has default autoplay; it is muted and inline on desktop and mobile, and mounted only under the visibility/reduced-motion/data-saver safeguards.
- Other films have controls and no preload; their MP4 bytes are not fetched until playback is requested by the browser.
- Poster images use local known-dimension assets. A poster remains usable if video is unavailable.
- Check the audio track and provide captions/transcript if speech is present. Current review identifies an AAC track, but does not certify whether spoken words occur.
- Check transfer and playback in a browser before launch; keep real network and viewport measurements in `quality-gates.md`.

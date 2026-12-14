# Codex Media Handoff — Placement and Delivery

**Status:** Planning handoff only. No media files were added to the app.

## 1. Source-pack findings

The supplied 73-page Visual Reference & Media Dossier includes the seven latest site screenshots, earlier page references, campaign stills, product-photo studies, four contact sheets for the 88-still Phase 2 archive, a video-frame index, a 23-file MP4 inventory, the ten-film editorial sequence, and the 98-entry source placement map. The benchmark is appended as a 19-page appendix and was also supplied separately. The dossier explicitly treats its imagery as design reference rather than product facts or rights clearance.

The supplied video recording is a website screen capture (88.733 seconds, 1906×910 at 30 fps), not a campaign film. It is review evidence only and must not be added to public media.

## 2. Adobe Stock editorial placement suggestions

These are destination suggestions, not confirmed product matches or approval to use.

| Adobe Stock ID | Owner-reported subject | Proposed editorial role | Review notes |
| --- | --- | --- | --- |
| 562397229 | Gold necklace on black | Homepage still/poster study or Selected Expressions | Keep as an editorial image; do not replace the existing hero film automatically. |
| 443896203 | Bracelets and ring on black stone | Jewellery/Precious Metals editorial card | Don't turn the image into a SKU or infer metal purity. |
| 344981130 | Pearl and diamond earrings | Pearls or Diamond collection editorial path | No verified stone grades, product identity or availability. |
| 548631691 | Diamond ring on dark background | Diamond/High Jewellery detail study | Editorial only until matched to a verified catalogue record. |
| 191639416 | Woman wearing jewellery | Women wearer story or Maison editorial | Review model release, usage scope and representation. |
| 143191304 | Jeweller polishing a ring | Maison craftsmanship / High Jewellery process film | Do not imply the footage shows Atelier Aurelia's workshop or services. |
| 469822055 | Jeweller engraving a gemstone | Maison craftsmanship / gemstone editorial film | Do not imply stone origin, provenance or an in-house service. |

All seven remain HOLD until the reconciliation CSV contains evidence for billing, license scope and required releases. Binaries are not in the dossier or local website.

## 3. Existing ten-film plan to retain as a future reference

The dossier's source-film plan gives the following conceptual allocations:

1. Model wearing diamond necklace — homepage hero; only candidate for page-level autoplay, muted, with responsive poster, `playsInline`, metadata preload, pause-offscreen and reduced-motion fallback.
2. Diamond collection introduction — Diamond/High Jewellery; user initiated or play-on-view.
3. Luxury diamond necklace macro — High Jewellery detail module; no generic product linkage.
4. Model wearing necklace portrait sequence — Women editorial/product-gallery context; deliberate crop.
5. Men's jewellery collection film — Men editorial; no inferred product facts.
6. Kids/heirloom film — Kids/Heirloom story; do not imply a child is wearing the jewellery unless footage confirms it.
7. Precious-metals collection film — Materials editorial; do not infer silver/platinum or purity from appearance.
8. Woman placing a necklace in a box — Gifts / prepared with care; not recipient unboxing.
9. Camera tracking luxury packaging — Gift presentation, after the preparation clip; not proof of recipient delivery.
10. Camera entering a luxury boutique — Maison/Private Salon mood; do not imply a real owned location or address.

The ten-film map is not a playback report. The supplied 23 local MP4 files include alternate encodes and screen/workflow captures. Keep source masters, delivery encodes, posters and screen recordings classified separately. Test `currentSrc`, ready/network state, paused, duration, dimensions, `error`, and `play()` only in a real browser before declaring playback.

## 4. Proposed staging layout

Keep all incoming/licensed media outside `public/` and outside the 88-source original archive until reconciliation and approval:

```text
media-handoff/
  adobe-stock/
    incoming/photos/       # downloaded Stock originals, one per exact ID
    incoming/videos/       # downloaded Stock originals, one per exact ID
    evidence/<stock-id>/   # private, redacted license/release evidence references
    derivatives/           # generated only after use is approved; retain source hash
    manifest.csv           # reconcile against adobe-stock-reconciliation.csv
```

Do not place private invoices, receipts, account screenshots or personal information in the Git repository. Record only a restricted evidence reference and the approval result in the project manifest. Do not modify or rename the supplied source masters; use clearly linked derivatives for web delivery.

When and only when an asset is approved, a later implementation can copy an optimized derivative to an explicit, rights-reviewed `public/media/...` path, then document source ID, source SHA-256, derivative SHA-256, dimensions/duration, crop/poster, alt/caption text, route mapping, license scope, release checks, and approved owner. Never point catalogue product records to an editorial-only Stock image without an independently verified product relationship.

## 5. Existing website reference notes — no code change in this handoff

The supplied screenshots and dossier flag the header's isolated pale monogram tile, blank collection placeholders, sparse Travel Signatures discovery content, caption/crop alignment in Selected Expressions, and the Maison heading/split. These are visual handoff notes, not fresh Edge acceptance. The dossier proposes a draft **Obsidian Maison** palette; it differs from the already implemented Phase 18A token set. Treat it as a creative option for a future design decision, not as authority to overwrite current tokens during media intake. The green Salon is a distinct existing brand chapter and should not be changed as part of the Stock handoff.

The supplied 2026 benchmark is inspiration for UX patterns only. Do not copy competitor assets, exact layouts, branding, or proprietary motifs.

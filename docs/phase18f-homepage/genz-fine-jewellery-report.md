# The New Generation — Fine Jewellery Editorial Edit

**Date:** 2026-12-13  
**Scope:** Homepage editorial section, free editorial-image acquisition, routing and media provenance  
**Status:** Implemented in local prototype; browser visual acceptance and publication clearance remain open

## Experience

The homepage now introduces **The New Generation** directly after the House of Light introduction and before the existing expression study. The title is **Fine jewellery, your own expression.** Four image-led links offer Men, Boys, Women and Girls editorial paths in one dark Obsidian section, using porcelain type, the local Cormorant Garamond and Manrope families, and aged-champagne details.

The desktop layout is a four-column campaign plate with intentionally varied image proportions and a staggered Women image. Tablet and mobile switch to a controlled two-column grid. Links retain visible keyboard focus, and the restrained image scale effect is disabled under reduced motion. The CSS has responsive rules for the requested viewport bands (1904, 1440, 768 and 390 px); no live Edge visual inspection or screenshot evidence was captured for this implementation.

| Editorial path | Destination | Image treatment |
| --- | --- | --- |
| Men | `/collections/men` | Two rings on a pale textured ground, framed in the dark card |
| Boys | `/collections/kids` | Pale beaded bracelet on a geometric stand; product-only visual, no age suitability implied |
| Women | `/collections/women` | Looped bracelet against a pale reflective surface, slightly staggered |
| Girls | `/collections/kids` | Beaded bracelet with a blue faceted center, cropped toward the object; no material or gemstone identity claimed |

The notices below the cards say that the images are editorial references, the labels are navigation only, no product range is verified, Boys and Girls lead to the existing Kids page, and no child-specific product, safety, age suitability, availability or recommendation is established. They explicitly put product review and purchase decisions with adults or guardians. No identifiable child or adult model imagery is used.

## Research use

Research is used as an art-direction input, not a promise about individual tastes. McKinsey/Business of Fashion's 2027 survey reports different Gen Z purchase frequency and per-item spending across sampled regions and categories. IIGJ and Professional Jeweller articles discuss self-expression, layering, mixed metals, sculptural shapes and meaningful details; the latter reports UK search terms. These sources do not establish universal preferences, and the section's copy avoids presenting them that way.

- [McKinsey / Business of Fashion, State of Fashion 2027](https://www.mckinsey.com/industries/retail/our-insights/state-of-fashion) — regional differences and survey limits informed the non-universal positioning.
- [Indian Institute of Gems & Jewellery, How Gen Z Is Shaping the Future of Jewellery](https://iigj.org/2026/01/19/how-gen-z-is-shaping-the-future-of-jewellery/) — directional ideas around versatile styling, layering, mixed finishes and self-expression.
- [Professional Jeweller, Mixed metal is set to define 2026 jewellery trends](https://www.professionaljeweller.com/jewellery-trends-define-2026/) — UK search-data context for mixed metals, sculptural form, colour and stacking.

The final composition emphasizes contrast, repetition and varied still-life framing. It does not add trend claims, product facts, materials, certification, price, stock, availability, suitability, customisation services or a children’s catalogue.

## Acquired images and rights

Four Pexels originals were downloaded from the individual photo pages marked **Free**. Each row records the contributor, source page, official license, download date, source dimensions, SHA-256, local WebP path, focal point and approval state in [`free-editorial-image-register.csv`](../media-handoff/free-editorial-image-register.csv). Their homepage slots and responsive crop points are in [`free-editorial-image-placement-matrix.csv`](../media-handoff/free-editorial-image-placement-matrix.csv).

| Asset | Pexels source | Contributor | Original size | Original SHA-256 | Local output |
| --- | --- | --- | --- | --- | --- |
| FEI-0010 | [17261921](https://www.pexels.com/photo/close-up-of-rings-17261921/) | Ihsan Adityawarman | 5472 × 3648 | `36F91F9DBE827C1B5394DEA782FB63391DB632CFE99600288FE6FDE4DA90795E` | 2200 × 1467 WebP, 268,982 bytes |
| FEI-0011 | [8100402](https://www.pexels.com/photo/white-bracelet-on-a-white-table-8100402/) | Nataliya Vaitkevich | 4160 × 6240 | `333E3758DE24517C04DA023B233DA069C0CC4A56C96ECEE66E2D0955D86C355C` | 1733 × 2600 WebP, 252,512 bytes |
| FEI-0012 | [12194336](https://www.pexels.com/photo/gold-and-silver-link-bracelet-on-a-holder-12194336/) | Melike B | 3171 × 3086 | `C4D944DA84EB7020EEECC62209EBF4364641EAD8C916B893F2B5F02B86061966` | 2200 × 2141 WebP, 107,802 bytes |
| FEI-0013 | [10330851](https://www.pexels.com/photo/a-close-up-shot-of-a-jewelry-10330851/) | Anastasiia Lopushynska | 3293 × 4939 | `FA685E76A2220F1064A8D57781522F2F6C8FD5EC465EF3BD28E958C9E05791AB` | 1734 × 2600 WebP, 222,316 bytes |

Pexels states its images can be used on websites and that attribution is optional. Its terms also state that additional intellectual-property, design, trademark, privacy or other rights may apply, that Pexels does not warrant those rights are cleared, and that permission review remains the user's responsibility. Therefore all four assets are marked **prototype-only**, not production approved. The selected images contain no person, but the jewellery designs have not been independently rights-cleared. See [Pexels License](https://www.pexels.com/license/) and [Pexels Terms](https://www.pexels.com/terms-of-service/).

The four WebP files are format/size derivatives only. Originals remain in `public/media/free-editorial/originals/`, and the existing FEI-0001 prototype plus the eight previously rejected originals remain preserved. The optimizer at `scripts/phase18f/optimize-free-editorial.mjs` reproduces all current FEI outputs using the already installed `sharp` dependency.

## Catalogue, routing and safeguards

- Men and Women point to their existing collections. Boys and Girls point to the existing Kids collection; no new routes were added.
- The four image records are kept in `lib/free-editorial-media.ts`, separate from `lib/catalogue.ts` and product data.
- `verifiedProducts` remains empty. No image is presented as Atelier Aurelia stock.
- Prior Phase 18F.7 media records and the seven Adobe Stock holds were not changed. All previously recorded media rights remain as they were.
- All four new records are marked prototype-only; no publication approval, licence for a jewellery design, product identity, age suitability or child safety is inferred.

## Verification

The source-page Free status, downloaded originals, dimensions, SHA-256 values, derivatives, and exact destination paths were checked locally. The placement matrix has 71 rows (67 preserved route rows plus four new homepage image slots); the acquisition register has 13 rows (9 preserved rows plus four acquisitions). The production build output contains the New Generation heading and all three destination patterns (Men, Women and the existing Kids route).

Automated verification on 2026-12-13:

- `npm.cmd run lint` — passed.
- `npm.cmd run typecheck` — passed.
- `npm.cmd test` — passed, 39/39.
- `npm.cmd run build` — passed with Next.js 16.4.6; 83 output entries; build ID `E4EK7kUwbG1UBdXHFBt2O`.
- `git diff --check` — passed; Git emitted only existing LF/CRLF conversion notices.

Still outstanding:

- Review the section in real Edge at 1904 × 918, 1440 × 900, 768 × 1024 and 390 × 844; capture genuine screenshots.
- Check the four destination links, keyboard focus, console and Network in a real browser.
- Complete rights review for depicted jewellery designs before publication.

No browser acceptance, publication clearance, new product data or commercial-release readiness is claimed. No files were staged or committed, and nothing was pushed or deployed.

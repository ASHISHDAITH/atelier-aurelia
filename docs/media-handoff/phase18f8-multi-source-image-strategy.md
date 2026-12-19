# Phase 18F.8 — Multi-source image acquisition strategy

Use several sources because contemporary commercial/editorial photography and historical object photography serve different jobs. A platform or museum-level statement is a discovery signal, not asset-level publication clearance.

## Source roles

| Source | Best-fit use | Record-level requirements | Do not imply |
|---|---|---|---|
| Pexels | Contemporary jewellery still life, styling, lifestyle, and craftsmanship | Use the individual photo page and official free-download path; save contributor, source ID, applicable terms, original file, hash, dimensions, visible third-party content review, and local derivative | A Pexels license alone does not clear depicted trademarks, designs, people, property, or endorsement. Keep models/brands out unless releases/permissions are established |
| Unsplash | Contemporary editorial/lifestyle imagery where individual composition and depicted rights are suitable | Verify the individual asset is not Unsplash+ or another restricted/paid asset; record source, creator, license/terms, file hash, and rights review | The standard photo copyright license does not grant all rights in recognizable people, marks, or depicted works |
| Pixabay | Contemporary still life and supporting decorative photography | Verify each individual asset and current Pixabay Content License; record contributor, source ID, exact page, hash, derivative, and third-party review | Pixabay is not the public domain, and its license limitations and third-party rights still apply |
| The Metropolitan Museum of Art Open Access | Historical jewellery objects, gemstone heritage, period craft, archival editorial | Require the object record to identify the image/work as Open Access/public domain; use official API `isPublicDomain` and `primaryImage` values; preserve object ID, title, maker, date, culture, medium, image URL, record URL, download date, and attribution data | Historic object photography is context/heritage, not a current Atelier Aurelia item, product specification, source claim, or endorsement |
| Cleveland Museum of Art Open Access | Historical jewellery objects and collection/context pages | Require record-level CC0 designation (for API, verify the rights field is `CC0`); use the museum's record and downloadable image endpoint; preserve object ID and metadata with the file hash | A museum-wide open-access program does not make every record or every depicted third-party element automatically suitable |
| Rijksmuseum | Dutch/European historical jewellery and decorative arts context | Inspect the individual record's copyright notice and require Public Domain Mark or CC0; preserve object identifier, rights label, image URL, record URL, and metadata | A collection API or general policy does not override an individual record marked otherwise |

## Rights and use gates

1. Separate contemporary licensed stock from historical public-domain/CC0 material in both metadata and page presentation.
2. Only museum assets with a record-level OA/CC0/PDM indication count as rights-approved for the image copyright layer. Still review recognizable people, brands, protected designs, property, culturally sensitive content, and context/endorsement risks.
3. Keep stock imagery out of product cards and verified product galleries. Keep museum artifacts in a clearly labelled heritage/editorial context.
4. Keep the creator, source, record/asset identifier, license basis, source snapshot date, downloaded-original SHA-256, derivative path, crop points, and decision record for every acquired image.
5. Do not infer gemstone species, metal purity, provenance, value, certification, or availability from an image. Historical object metadata can be quoted only as the museum's catalog description, with attribution and a distinct historical context label.
6. A candidate counts toward the coverage target only after the image file, record, rights checks, relevance review, and local delivery path all pass. Rejected/held candidates and duplicate source hashes do not count.

## Source references

- Pexels License and Terms: <https://www.pexels.com/license/> and <https://www.pexels.com/terms-of-service/>
- Unsplash License and third-party rights guidance: <https://unsplash.com/license>, <https://unsplash.com/terms>, and <https://help.unsplash.com/en/articles/2612329-releases-and-trademarks>
- Pixabay Content License Summary: <https://pixabay.com/service/license-summary/>
- The Met Open Access and Image/Data resources: <https://www.metmuseum.org/hubs/open-access> and <https://www.metmuseum.org/policies/image-resources>
- Cleveland Museum of Art Open Access and API: <https://www.clevelandart.org/open-access> and <https://www.clevelandart.org/open-access-api>
- Rijksmuseum data services and policy: <https://data.rijksmuseum.nl/about/> and <https://acc.data.rijksmuseum.nl/policy>

## Current state

This strategy is now documented; it does not add image candidates or change clearance statuses. The current register still has 0 publication-approved photos, so the 15-image minimums remain unmet. Museum sourcing can broaden the historical/editorial layer, but it cannot replace the need for contemporary, relevant imagery for current wearer, occasion, and collection routes.

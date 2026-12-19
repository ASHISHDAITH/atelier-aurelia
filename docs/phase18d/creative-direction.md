# Phase 18D creative direction

## The Obsidian Maison

The site is framed as a house at dusk: onyx and carbon hold the navigation, hero, Maison transitions and footer; porcelain sections give the editorial images room; champagne marks small wayfinding details; platinum mist carries quiet secondary information; Bordeaux appears only as a restrained focus/Salon detail. The silhouette and typography stay familiar. The memorable choice is the unbroken dark house frame with precise pale interruptions, rather than adding decorative animation or more copy.

### Design plan

- **Palette:** Black Onyx `#090A0C`, Carbon `#17191D`, Graphite `#272A30`, Porcelain `#F3F0E9`, Antique Champagne `#B49A70`, Platinum Mist `#B7BDC5`, Deep Bordeaux `#40232D`.
- **Type:** local Cormorant Garamond for editorial headings and Manrope for interface/body copy. Their existing font files and variable ranges stay in use; no remote font request is added.
- **Layout:** left-aligned editorial copy on an asymmetric two-column grid; image edges and captions follow a consistent column; on mobile the copy precedes its image, with one column and no forced image gap.
- **Principles:** use existing mapped media only in the already documented local editorial placements; treat unmapped areas as intentionally unassigned graphic studies, never as fictional products; keep the Selection Tray and navigation accessible and recognizable.

```text
Desktop homepage:  [large hero / left-aligned type]  [full bleed film + image fallback]
                   [porcelain image study / three aligned frames]
                   [dark collection atlas / image or typographic study]
                   [Maison image]                    [wide copy]
Mobile:            [house identity + menu]
                   [poster/film + heading + action]
                   [one column at a time, aligned captions]
```

The plan was reviewed against the existing screenshots and code. The previous pale tile behind the centered monogram was a CSS background attached to the brand link; the implementation removes that patch and restores the full wordmark on the shared shell. Blank collection tiles no longer repeat a large “A”; they use a fine-line typographic study with the collection's existing label. No replacement jewellery image or product fact is fabricated.

## Scope and publication boundary

This is a local editorial design refinement. Existing app media remains rights-pending and cannot be treated as commercially cleared. No new uncertain media mapping, Adobe Stock file, Firefly result, generated asset, product record, price or claim was added.

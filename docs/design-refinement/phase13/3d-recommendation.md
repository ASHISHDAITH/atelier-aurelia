# Phase 13 3D presentation recommendation

**Recommendation:** Do not implement 3D jewellery presentation in this phase.

## Evidence

- verifiedProducts is intentionally empty, so there is no approved product record or actual product-specific function to attach to a viewer.
- The repository has editorial stills/posters/videos but no GLB, glTF, USDZ, OBJ or FBX jewellery model. A generic spinning placeholder would imply geometry/material facts not supported by the catalogue.
- All 30 app media assets remain UNKNOWN for rights; no 3D model or source/derivative clearance was located.
- The local app has no Three.js or React Three Fiber dependency. Adding one would increase client bundle, loading, graphics memory and mobile GPU cost before a justified need exists.

## Technology assessment for a later, asset-led phase

- **Three.js:** direct control over cameras, physically based materials, lighting and interaction; also requires substantial scene lifecycle, accessibility fallback and device testing work.
- **React Three Fiber:** idiomatic scene composition for a React product view, but adds framework/dependency and rendering complexity. It is justified only if interactive inspection is a confirmed product requirement.
- **Model formats:** glTF/GLB are suitable delivery candidates for web; USDZ may support an intentional iOS Quick Look path. Formats must come from approved manufacturing/visualization output, not be synthesized from the current stills.
- **Lighting/materials:** require a true approved metal finish, environment map and controlled tone mapping. Gem materials need stone-specific optical work and should not be inferred from a photo.
- **Mobile/performance:** keep model delivery opt-in or user initiated, use a poster/fallback, budget compressed model/texture size, test mid-range devices and avoid autoplay animation. No model should block the static editorial page.
- **Accessibility:** keep an equivalent still image and text, provide named controls operable by keyboard, respect reduced motion, and never make rotation the only way to inspect essential information.

## Revisit criteria

Reassess only when a verified product record has a rights-cleared, accurate 3D model; there is a concrete inspection task that still images cannot serve; product-fact and appearance claims are reviewed; and mobile performance/accessibility budgets are accepted. Until then, use the existing optimized image gallery and editorial film patterns.

No library, model, code or asset was added during Phase 13.


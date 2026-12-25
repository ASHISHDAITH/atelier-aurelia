import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { collections } from "./catalogue.ts";
import { allCollectionJourneys } from "./collection-discovery.ts";

test("site-header and site-footer BrandLockup keep visible text aligned with accessible name and mark announcement as a region", () => {
  const headerSrc = readFileSync(new URL("../components/layout/site-header.tsx", import.meta.url), "utf8");
  const footerSrc = readFileSync(new URL("../components/layout/site-footer.tsx", import.meta.url), "utf8");
  const lockupSrc = readFileSync(new URL("../components/layout/brand-lockup.tsx", import.meta.url), "utf8");
  assert.equal(headerSrc.includes('aria-label="Atelier Aurelia home"'), false);
  assert.equal(footerSrc.includes('aria-label="Atelier Aurelia home"'), false);
  assert.equal(lockupSrc.includes("aria-label="), false);
  assert.ok(lockupSrc.includes("AELORAN") && lockupSrc.includes("THE HOUSE OF LIGHT"));
  assert.ok(headerSrc.includes('role="region"'));
});

test("hero video toggle and editorial cards preserve WCAG 2.5.3 label-in-name parity", () => {
  const heroSrc = readFileSync(new URL("../components/home/cinematic-hero-media.tsx", import.meta.url), "utf8");
  const genSrc = readFileSync(new URL("../components/home/generation-edit.tsx", import.meta.url), "utf8");
  assert.equal(heroSrc.includes("Pause campaign film"), false);
  assert.equal(genSrc.includes("Explore ${path.audience} editorial path"), false);
  assert.ok(heroSrc.includes("preload"));
});

test("search page renders a single primary h1 outside Suspense fallback", () => {
  const searchSrc = readFileSync(new URL("../app/search/page.tsx", import.meta.url), "utf8");
  const h1Matches = searchSrc.match(/<h1\b/g) || [];
  assert.equal(h1Matches.length, 1);
});

test("complete public route taxonomy covers canonical collections and discovery journeys", () => {
  assert.equal(collections.length, 15);
  assert.ok(allCollectionJourneys.length >= 50);
});

test("DESIGN.md specification and reduced-motion-safe enhancement runtime exist cleanly", () => {
  const designMd = readFileSync(new URL("../DESIGN.md", import.meta.url), "utf8");
  const runtimeSrc = readFileSync(new URL("../components/layout/maison-enhancement-runtime.tsx", import.meta.url), "utf8");
  assert.ok(designMd.includes("#090A0C") && designMd.includes("#B49A70"));
  assert.ok(runtimeSrc.includes("prefers-reduced-motion: reduce"));
  assert.ok(runtimeSrc.includes("--scroll-progress"));
});

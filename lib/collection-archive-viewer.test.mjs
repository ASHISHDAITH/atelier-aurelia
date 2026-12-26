import test from "node:test";
import assert from "node:assert/strict";

test("collection editorial images open a semantic native dialog viewer", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../components/catalogue/collection-story.tsx", import.meta.url), "utf8");
  assert.match(source, /<dialog[\s\S]*aria-labelledby="collection-viewer-caption"/);
  assert.match(source, /showModal\(\)/);
  assert.match(source, /onCancel=\{closeViewer\}/);
  assert.match(source, /aria-label=\{`Open image \$\{index\} of \$\{total\}/);
});

test("collection archive viewer supports keyboard, previous/next and cyclic navigation", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../components/catalogue/collection-story.tsx", import.meta.url), "utf8");
  assert.match(source, /event\.key === "ArrowLeft"/);
  assert.match(source, /event\.key === "ArrowRight"/);
  assert.match(source, /aria-label="Previous image"/);
  assert.match(source, /aria-label="Next image"/);
  assert.match(source, /\(current - 1 \+ viewerAssets\.length\) % viewerAssets\.length/);
  assert.match(source, /\(current \+ 1\) % viewerAssets\.length/);
});

test("viewer retains each image's original source, contributor, licence and disclaimer", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../components/catalogue/collection-story.tsx", import.meta.url), "utf8");
  assert.match(source, /activeAsset\.sourcePage/);
  assert.match(source, /activeAsset\.licenseUrl/);
  assert.match(source, /activeAsset\.contributor/);
  assert.match(source, /Editorial image only/);
});

test("viewer styling supports touch-sized controls and reduced motion", async () => {
  const { readFile } = await import("node:fs/promises");
  const css = await readFile(new URL("../components/catalogue/collection-story.module.css", import.meta.url), "utf8");
  assert.match(css, /@media \(max-width: 760px\)/);
  assert.match(css, /viewerStep/);
  assert.match(css, /object-position: var\(--story-image-position-mobile/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /::backdrop/);
});

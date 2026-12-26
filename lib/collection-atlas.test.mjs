import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const page = readFileSync(new URL("../app/collections/page.tsx", import.meta.url), "utf8");
const component = readFileSync(new URL("../components/catalogue/collection-atlas.tsx", import.meta.url), "utf8");
const styles = readFileSync(new URL("../components/catalogue/collection-atlas.module.css", import.meta.url), "utf8");
const directory = readFileSync(new URL("../components/catalogue/collection-directory.tsx", import.meta.url), "utf8");

const chapters = [
  "discover-by-wearer",
  "discover-by-occasion",
  "discover-by-expression",
  "the-current-edit",
  "editorial-cross-filter",
  "existing-collections",
  "house-heritage",
];

test("Collection Atlas is present after the index hero and every chapter destination exists", () => {
  assert.ok(page.includes("<CollectionAtlas />"));
  assert.ok(page.includes("<section aria-labelledby=\"house-heritage-title\" className=\"maison-editorial-note section-wrap\" id=\"house-heritage\">"));
  for (const id of chapters) {
    assert.ok(component.includes(`id: "${id}"`), `Atlas should include ${id}`);
    const destinationExists = id === "existing-collections"
      ? directory.includes(`id="${id}"`)
      : page.includes(`id="${id}"`);
    assert.ok(destinationExists, `Collections page should provide ${id}`);
  }
});

test("Collection Atlas exposes semantic chapter navigation and current-location state", () => {
  assert.ok(component.includes('aria-label="Collection chapters"'));
  assert.ok(component.includes('aria-current={active ? "location" : undefined}'));
  assert.ok(component.includes("href={`#${chapter.id}`}"));
  assert.ok(component.includes("requestAnimationFrame(updateActiveChapter)"));
  assert.ok(component.includes('scrollIntoView({ block: "nearest", inline: "center", behavior: "auto" })'));
  assert.ok(component.includes('aria-hidden="true" className={styles.signature}'));
});

test("Collection Atlas has mobile horizontal navigation, sticky layout and reduced-motion support", () => {
  assert.ok(styles.includes("position: sticky"));
  assert.ok(styles.includes("overflow-x: auto"));
  assert.ok(styles.includes("@media (max-width: 767px)"));
  assert.ok(styles.includes("@media (prefers-reduced-motion: reduce)"));
  assert.ok(styles.includes("scroll-margin-top"));
});

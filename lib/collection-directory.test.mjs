import test from "node:test";
import assert from "node:assert/strict";
import { collections } from "./catalogue.ts";
import { getCanonicalCollectionCoverAsset, getFreeEditorialAssetsForCollection } from "./free-editorial-media.ts";
import {
  collectionDirectoryCategories,
  filterCollectionDirectoryItems,
  getCollectionDirectoryCategory,
} from "./collection-directory.ts";

const items = collections.map((collection, index) => {
  const category = getCollectionDirectoryCategory(collection.slug);
  const cover = getCanonicalCollectionCoverAsset(collection.slug);
  return {
    slug: collection.slug,
    label: collection.label,
    eyebrow: collection.eyebrow,
    title: collection.title,
    position: index + 1,
    categoryId: category.id,
    categoryLabel: category.label,
    image: cover?.image ?? null,
    referenceCount: getFreeEditorialAssetsForCollection(collection.slug).length,
  };
});

test("all 15 collections appear once and receive one of the five editorial browse categories", () => {
  assert.equal(items.length, 15);
  assert.equal(new Set(items.map((item) => item.slug)).size, 15);
  const categoryIds = collectionDirectoryCategories.filter(({ id }) => id !== "all").map(({ id }) => id);
  assert.deepEqual(new Set(items.map((item) => item.categoryId)), new Set(categoryIds));
  assert.equal(items.filter(({ categoryId }) => categoryId === "wearer").length, 3);
  assert.equal(items.filter(({ categoryId }) => categoryId === "colour").length, 5);
  assert.equal(items.filter(({ categoryId }) => categoryId === "material").length, 3);
  assert.equal(items.filter(({ categoryId }) => categoryId === "gifting").length, 1);
  assert.equal(items.filter(({ categoryId }) => categoryId === "house").length, 3);
});

test("category filters return only matching collection routes and all collections by default", () => {
  assert.deepEqual(filterCollectionDirectoryItems(items, "all", "").map(({ slug }) => slug), collections.map(({ slug }) => slug));
  assert.deepEqual(filterCollectionDirectoryItems(items, "wearer", "").map(({ slug }) => slug), ["women", "men", "kids"]);
  assert.deepEqual(filterCollectionDirectoryItems(items, "colour", "").map(({ slug }) => slug), ["diamond", "emerald", "ruby", "sapphire", "pearls"]);
  assert.deepEqual(filterCollectionDirectoryItems(items, "material", "").map(({ slug }) => slug), ["precious-metals", "silver", "platinum"]);
  assert.deepEqual(filterCollectionDirectoryItems(items, "gifting", "").map(({ slug }) => slug), ["gifts"]);
  assert.deepEqual(filterCollectionDirectoryItems(items, "house", "").map(({ slug }) => slug), ["high-jewellery", "maison", "jewellery"]);
});

test("search matches labels, page titles, themes and slugs across multiple words", () => {
  assert.deepEqual(filterCollectionDirectoryItems(items, "all", "high jewellery").map(({ slug }) => slug), ["high-jewellery"]);
  assert.deepEqual(filterCollectionDirectoryItems(items, "all", "surface metal").map(({ slug }) => slug), ["precious-metals"]);
  assert.deepEqual(filterCollectionDirectoryItems(items, "all", "green focus").map(({ slug }) => slug), ["emerald"]);
  assert.deepEqual(filterCollectionDirectoryItems(items, "all", "  HERITAGE  ").map(({ slug }) => slug), ["maison"]);
});

test("category and text search combine and return an empty result safely", () => {
  assert.deepEqual(filterCollectionDirectoryItems(items, "colour", "blue").map(({ slug }) => slug), ["sapphire"]);
  assert.deepEqual(filterCollectionDirectoryItems(items, "material", "green").map(({ slug }) => slug), []);
  assert.deepEqual(filterCollectionDirectoryItems(items, "all", "not-a-real-chapter").map(({ slug }) => slug), []);
  assert.equal(filterCollectionDirectoryItems(items, "all", "   ").length, 15);
});

test("every collection preview uses an approved local image and existing focal-point record", () => {
  for (const item of items) {
    const cover = getCanonicalCollectionCoverAsset(item.slug);
    assert.ok(cover, `missing cover for ${item.slug}`);
    assert.equal(cover.publicationStatus, "approved-editorial-use");
    assert.ok(item.image?.startsWith("/media/"));
    assert.ok(cover.focalPoint.desktop);
    assert.ok(cover.focalPoint.mobile);
    assert.ok(item.referenceCount > 0);
  }
});

test("collections index renders the interactive directory rather than the static card grid", async () => {
  const { readFile } = await import("node:fs/promises");
  const route = await readFile(new URL("../app/collections/page.tsx", import.meta.url), "utf8");
  const component = await readFile(new URL("../components/catalogue/collection-directory.tsx", import.meta.url), "utf8");
  assert.match(route, /<CollectionDirectory items=\{directoryItems\} \/>/);
  assert.match(route, /getFreeEditorialAssetsForCollection\(item\.slug\)/);
  assert.match(component, /aria-label="Filter collections by theme"/);
  assert.match(component, /aria-pressed=\{selected\}/);
  assert.match(component, /aria-live="polite"/);
  assert.doesNotMatch(component, /aria-label=\{`Explore \$\{item\.label\} collection`\}/);
  assert.match(component, /type="search"/);
  assert.match(component, /No matching chapter/);
  assert.match(component, /Reset filters/);
  assert.doesNotMatch(route, /collection-index-grid/);
});

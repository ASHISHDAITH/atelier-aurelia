import test from "node:test";
import assert from "node:assert/strict";
import { collections } from "./catalogue.ts";
import { getCollectionJourney } from "./collection-journey.ts";
import { getCanonicalCollectionCoverAsset } from "./free-editorial-media.ts";

test("every collection resolves to the correct previous and next chapter", () => {
  for (let index = 0; index < collections.length; index += 1) {
    const current = collections[index];
    const journey = getCollectionJourney(collections, current.slug);
    assert.ok(journey, `missing journey for ${current.slug}`);
    assert.equal(journey.current.slug, current.slug);
    assert.equal(journey.position, index + 1);
    assert.equal(journey.total, collections.length);
    assert.equal(journey.previous.slug, collections[(index - 1 + collections.length) % collections.length].slug);
    assert.equal(journey.next.slug, collections[(index + 1) % collections.length].slug);
    assert.notEqual(journey.previous.slug, current.slug);
    assert.notEqual(journey.next.slug, current.slug);
  }
});

test("the collection index forms a continuous loop at both ends", () => {
  const first = getCollectionJourney(collections, collections[0].slug);
  const last = getCollectionJourney(collections, collections.at(-1).slug);
  assert.ok(first && last);
  assert.equal(first.previous.slug, collections.at(-1).slug);
  assert.equal(first.previousWraps, true);
  assert.equal(first.nextWraps, false);
  assert.equal(last.next.slug, collections[0].slug);
  assert.equal(last.nextWraps, true);
  assert.equal(last.previousWraps, false);
});

test("unknown slugs and undersized indexes safely return no journey", () => {
  assert.equal(getCollectionJourney(collections, "not-a-collection"), null);
  assert.equal(getCollectionJourney([], "women"), null);
  assert.equal(getCollectionJourney([collections[0]], collections[0].slug), null);
});

test("collection detail routes replace the flat related-links list with CollectionJourney", async () => {
  const { readFile } = await import("node:fs/promises");
  const route = await readFile(new URL("../app/collections/[slug]/page.tsx", import.meta.url), "utf8");
  const component = await readFile(new URL("../components/catalogue/collection-journey.tsx", import.meta.url), "utf8");
  assert.match(route, /<CollectionJourney collections=\{collections\} currentSlug=\{slug\} \/>/);
  assert.doesNotMatch(route, /RelatedCollections/);
  assert.match(component, /getCanonicalCollectionCoverAsset/);
  assert.match(component, /href=\{`\/collections\/\$\{collection\.slug\}`\}/);
  assert.match(component, /Return to all collections/);
});

test("collection journey exposes an accessible position indicator and responsive reduced-motion styling", async () => {
  const { readFile } = await import("node:fs/promises");
  const component = await readFile(new URL("../components/catalogue/collection-journey.tsx", import.meta.url), "utf8");
  const css = await readFile(new URL("../components/catalogue/collection-journey.module.css", import.meta.url), "utf8");
  assert.match(component, /aria-label="Journey through collections"/);
  assert.match(component, /role="progressbar"/);
  assert.match(component, /aria-valuenow=\{journey\.position\}/);
  assert.match(component, /aria-valuemax=\{journey\.total\}/);
  assert.match(css, /@media \(max-width: 760px\)/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /:focus-visible/);
});


test("every previous and next journey card resolves to an approved editorial cover", () => {
  for (const collection of collections) {
    const journey = getCollectionJourney(collections, collection.slug);
    assert.ok(journey);
    for (const neighbour of [journey.previous, journey.next]) {
      const cover = getCanonicalCollectionCoverAsset(neighbour.slug);
      assert.ok(cover, `missing approved cover for ${neighbour.slug}`);
      assert.equal(cover.publicationStatus, "approved-editorial-use");
      assert.match(cover.image, /^\/media\//);
      assert.ok(cover.focalPoint.desktop);
      assert.ok(cover.focalPoint.mobile);
    }
  }
});

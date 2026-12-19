import assert from "node:assert/strict";
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { collections } from "./catalogue.ts";
import { allCollectionJourneys } from "./collection-discovery.ts";
import {
  canonicalCollectionCoverIds,
  getCanonicalCollectionCoverAsset,
  getFreeEditorialAssetsForCollection,
  getFreeEditorialAssetsForJourney,
} from "./free-editorial-media.ts";

test("all 15 canonical categories have >= 15 distinct local verified editorial images and unique raster covers", () => {
  assert.equal(collections.length, 15);
  const seenCovers = new Set();

  for (const collection of collections) {
    const cover = getCanonicalCollectionCoverAsset(collection.slug);
    assert.ok(cover, `Missing cover image for ${collection.slug}`);
    assert.equal(cover.publicationStatus, "approved-editorial-use");
    assert.equal(cover.image.endsWith(".svg"), false);
    assert.equal(seenCovers.has(cover.id), false, `Duplicate cover ID ${cover.id}`);
    seenCovers.add(cover.id);
    assert.equal(canonicalCollectionCoverIds[collection.slug], cover.id);

    const assets = getFreeEditorialAssetsForCollection(collection.slug);
    const ids = new Set(assets.map((a) => a.id));
    const files = new Set(assets.map((a) => a.image));
    assert.equal(ids.size, assets.length, `Duplicate asset IDs in ${collection.slug}`);
    assert.equal(files.size, assets.length, `Duplicate image files in ${collection.slug}`);
    assert.ok(
      assets.length >= 15,
      `Expected >= 15 distinct images in ${collection.slug}, got ${assets.length}`
    );

    for (const asset of assets) {
      assert.equal(asset.publicationStatus, "approved-editorial-use");
      const abs = path.resolve(process.cwd(), "public", asset.image.slice(1));
      assert.ok(existsSync(abs) && statSync(abs).size > 0, `Missing asset on disk: ${asset.image}`);
    }
  }
});

test("every discovery journey has >= 1 approved photographic study (no blank covers)", () => {
  for (const journey of allCollectionJourneys) {
    const assets = getFreeEditorialAssetsForJourney(journey.dimension, journey.slug);
    assert.ok(
      assets.length >= 1,
      `Discovery journey ${journey.dimension}:${journey.slug} has 0 editorial photographs`
    );
  }
});

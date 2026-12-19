import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { collections } from "./catalogue.ts";
import { allCollectionJourneys } from "./collection-discovery.ts";
import {
  canonicalCollectionCoverIds,
  getCanonicalCollectionCoverAsset,
  getFreeEditorialAsset,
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
    assert.ok(ids.has(cover.id), `Cover ${cover.id} is not tagged for ${collection.slug}`);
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


test("homepage audience cards use distinct approved editorial images matched to their navigation paths", () => {
  const source = readFileSync(
    path.resolve(process.cwd(), "components/home/generation-edit.tsx"),
    "utf8",
  );
  const expected = [
    { audience: "Men", imageId: "OEI-0107", route: "/collections/men", collection: "men" },
    { audience: "Boys", imageId: "OEI-0010", route: "/collections/kids", collection: "kids" },
    { audience: "Women", imageId: "OEI-0042", route: "/collections/women", collection: "women" },
    { audience: "Girls", imageId: "OEI-0075", route: "/collections/kids", collection: "kids" },
  ];
  const actual = [...source.matchAll(/audience:\s*"([^"]+)"[\\s\\S]*?imageId:\s*"([^"]+)"[\\s\\S]*?route:\s*"([^"]+)"/g)]
    .map((match) => ({ audience: match[1], imageId: match[2], route: match[3] }));

  assert.deepEqual(
    actual,
    expected.map(({ audience, imageId, route }) => ({ audience, imageId, route })),
  );
  assert.equal(new Set(actual.map((card) => card.imageId)).size, expected.length);

  for (const card of expected) {
    const asset = getFreeEditorialAsset(card.imageId);
    assert.ok(asset, `Missing audience image ${card.imageId}`);
    assert.equal(asset.publicationStatus, "approved-editorial-use");
    assert.ok(
      asset.collections?.includes(card.collection),
      `Audience image ${card.imageId} is not tagged for ${card.collection}`,
    );
  }
});

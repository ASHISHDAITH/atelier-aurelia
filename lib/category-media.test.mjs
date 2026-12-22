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
  getJourneyCoverAsset,
} from "./free-editorial-media.ts";

test("all 15 canonical categories have >= 15 distinct local verified editorial images and unique raster covers", () => {
  assert.equal(collections.length, 15);
  assert.deepEqual(canonicalCollectionCoverIds, {
    women: "OEI-0125",
    men: "OEI-0126",
    kids: "OEI-0127",
    gifts: "FEI-0035",
    diamond: "OEI-0128",
    emerald: "FEI-0042",
    ruby: "OEI-0129",
    sapphire: "OEI-0130",
    pearls: "OEI-0131",
    "precious-metals": "OEI-0132",
    "high-jewellery": "OEI-0133",
    maison: "OEI-0134",
    jewellery: "OEI-0135",
    silver: "OEI-0136",
    platinum: "OEI-0137",
  });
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

test("every discovery journey has >= 1 approved photographic study and a valid cover (no blank covers)", () => {
  for (const journey of allCollectionJourneys) {
    const assets = getFreeEditorialAssetsForJourney(journey.dimension, journey.slug);
    assert.ok(
      assets.length >= 1,
      `Discovery journey ${journey.dimension}:${journey.slug} has 0 editorial photographs`
    );
    const cover = getJourneyCoverAsset(journey.dimension, journey.slug);
    assert.ok(cover, `Missing cover for ${journey.dimension}:${journey.slug}`);
    assert.equal(cover.publicationStatus, "approved-editorial-use");
    assert.equal(cover.image.endsWith(".svg"), false);
    const abs = path.resolve(process.cwd(), "public", cover.image.slice(1));
    assert.ok(existsSync(abs) && statSync(abs).size > 0, `Missing cover file: ${cover.image}`);
  }
});


test("homepage audience cards use distinct approved editorial images matched to their navigation paths", () => {
  const source = readFileSync(
    path.resolve(process.cwd(), "components/home/generation-edit.tsx"),
    "utf8",
  ).replace(/\r\n/g, "\n");
  const expected = [
    { audience: "Men", imageId: "OEI-0121", route: "/collections/men", collection: "men" },
    { audience: "Boys", imageId: "OEI-0122", route: "/collections/kids", collection: "kids" },
    { audience: "Women", imageId: "OEI-0123", route: "/collections/women", collection: "women" },
    { audience: "Girls", imageId: "OEI-0124", route: "/collections/kids", collection: "kids" },
  ];
  assert.equal((source.match(/audience:/g) ?? []).length, expected.length);
  assert.equal(new Set(expected.map((card) => card.imageId)).size, expected.length);

  for (const card of expected) {
    const declaration = `audience: "${card.audience}",\n    imageId: "${card.imageId}",\n    route: "${card.route}"`;
    assert.ok(source.includes(declaration), `Incorrect image or route for ${card.audience}`);
    const asset = getFreeEditorialAsset(card.imageId);
    assert.ok(asset, `Missing audience image ${card.imageId}`);
    assert.equal(asset.publicationStatus, "approved-editorial-use");
    assert.ok(
      asset.collections?.includes(card.collection),
      `Audience image ${card.imageId} is not tagged for ${card.collection}`,
    );
  }
});


test("the product empty-state image does not repeat the pending catalogue caption", () => {
  const source = readFileSync(
    path.resolve(process.cwd(), "components/discovery/product-discovery.tsx"),
    "utf8",
  );
  assert.equal(
    source.includes("Editorial visual study · Verified catalogue record pending"),
    false,
  );
});


test("Emerald collection cover uses the approved emerald-and-diamond ring photograph", () => {
  const cover = getCanonicalCollectionCoverAsset("emerald");
  assert.ok(cover);
  assert.equal(cover.id, "FEI-0042");
  assert.equal(cover.sourcePage, "https://www.pexels.com/photo/elegant-emerald-and-diamond-ring-on-black-background-32792086/");
  assert.equal(cover.publicationStatus, "approved-editorial-use");
  assert.equal(cover.image, "/media/free-editorial/optimized/fei-0042.jpg");
  assert.ok(cover.collections?.includes("emerald"));
  assert.ok(
    existsSync(path.resolve(process.cwd(), "public", cover.image.slice(1))),
    "Emerald cover image must exist as a local asset",
  );
});

test("carved thumb-ring cylinders, coins, vases, cases, and round SVG fallback rings stay out of public galleries", () => {
  const excludedIds = new Set([
    "OEI-0002", "OEI-0003", "OEI-0011", "OEI-0013", "OEI-0019", "OEI-0027", "OEI-0034",
    "OEI-0048", "OEI-0051", "OEI-0056", "OEI-0057", "OEI-0058", "OEI-0059", "OEI-0060",
    "OEI-0061", "OEI-0072", "OEI-0074", "OEI-0076", "OEI-0086", "OEI-0098", "OEI-0099",
    "OEI-0100", "OEI-0104", "OEI-0108", "OEI-0109", "OEI-0110", "OEI-0111", "OEI-0112",
    "OEI-0113", "OEI-0114",
  ]);
  for (const collection of collections) {
    const publicIds = getFreeEditorialAssetsForCollection(collection.slug).map((asset) => asset.id);
    for (const id of excludedIds) {
      assert.equal(publicIds.includes(id), false, `${id} should not render publicly in ${collection.slug}`);
    }
  }
  const globalsCss = readFileSync(path.resolve(process.cwd(), "app/globals.css"), "utf8");
  assert.equal(globalsCss.includes(".journey-hero-study::before"), false);
  assert.equal(globalsCss.includes(".journey-hero-study i {"), false);
});

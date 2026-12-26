import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { collections } from "./catalogue.ts";
import { getCanonicalCollectionCoverAsset, getFreeEditorialAssetsForCollection } from "./free-editorial-media.ts";

const featuredRoutes = ["jewellery", "women", "men", "gifts", "high-jewellery"];

test("homepage collection gateway uses five intentional entry routes with approved local covers", () => {
  assert.equal(new Set(featuredRoutes).size, featuredRoutes.length);
  for (const slug of featuredRoutes) {
    assert.ok(collections.some((collection) => collection.slug === slug), `unknown collection route ${slug}`);
    const cover = getCanonicalCollectionCoverAsset(slug);
    assert.ok(cover, `missing cover for ${slug}`);
    assert.equal(cover.publicationStatus, "approved-editorial-use");
    assert.ok(cover.image.startsWith("/media/"));
    assert.ok(cover.focalPoint.desktop);
    assert.ok(cover.focalPoint.mobile);
    assert.ok(getFreeEditorialAssetsForCollection(slug).length > 0);
  }
});

test("homepage routes directly to the full collection index and keeps the Light Index", async () => {
  const home = await readFile(new URL("../components/home/editorial-home.tsx", import.meta.url), "utf8");
  const gateway = await readFile(new URL("../components/home/home-collection-gateway.tsx", import.meta.url), "utf8");
  assert.match(home, /href="\/collections"/);
  assert.match(home, /<LightIndex studies=\{lightIndexStudies\} \/>/);
  assert.match(home, /<HomeCollectionGateway \/>/);
  assert.doesNotMatch(home, /collections\.map\(\(collection, index\)/);
  assert.match(gateway, /href="\/collections"/);
  assert.match(gateway, /Browse all 15 collections/);
  for (const slug of featuredRoutes) assert.ok(gateway.includes(`"${slug}"`));
});

test("homepage gateway uses accessible, visible card names and keeps editorial-only disclosure", async () => {
  const gateway = await readFile(new URL("../components/home/home-collection-gateway.tsx", import.meta.url), "utf8");
  const css = await readFile(new URL("../components/home/home-collection-gateway.module.css", import.meta.url), "utf8");
  assert.match(gateway, /aria-label="Featured collection chapters"/);
  assert.match(gateway, /<strong>\{item\.label\}<\/strong>/);
  assert.doesNotMatch(gateway, /aria-label=\{`Explore/);
  assert.match(gateway, /Editorial navigation only/);
  assert.match(css, /@media \(max-width: 767px\)/);
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /:focus-visible/);
});

test("homepage hero has an obvious direct entry to the collections index", async () => {
  const home = await readFile(new URL("../components/home/editorial-home.tsx", import.meta.url), "utf8");
  assert.match(home, /Explore all 15 collections/);
  assert.match(home, /href="\/collections"/);
  assert.match(home, /Read the Light Index/);
});

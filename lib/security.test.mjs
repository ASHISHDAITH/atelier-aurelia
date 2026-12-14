import test from "node:test";
import assert from "node:assert/strict";
import { findPublishedProduct, parseDiscoveryFilters } from "./discovery.ts";
import { editorialVideos, getVideo } from "./media-manifest.ts";
import { collections, verifiedProducts } from "./catalogue.ts";
import { collectionRouteAliases, collectionRouteSlugs, publishedProductSlugs } from "./security-config.ts";

test("search input is length-bounded and repeated parameters are ignored", () => {
  const longQuery = "a".repeat(500);
  assert.equal(parseDiscoveryFilters({ q: longQuery }).q, "a".repeat(80));
  assert.equal(parseDiscoveryFilters({ q: ["first", "second"] }).q, "");
  assert.equal(parseDiscoveryFilters({ q: undefined }).q, "");
});

test("malformed facets and redirect-like values are rejected", () => {
  const filters = parseDiscoveryFilters({
    audience: "<script>",
    gemstone: "https://attacker.invalid/emerald",
    sort: "https://attacker.invalid",
    type: "ring",
  });
  assert.equal(filters.audience, "");
  assert.equal(filters.gemstone, "");
  assert.equal(filters.sort, "relevance");
  assert.equal(filters.type, "ring");
});

test("product resolution rejects traversal-like and unknown slugs", () => {
  assert.equal(verifiedProducts.length, 0);
  assert.equal(publishedProductSlugs.length, 0);
  for (const slug of ["missing-product", "../README.md", "%2e%2e%2fREADME.md", "https://attacker.invalid"]) {
    assert.equal(findPublishedProduct(verifiedProducts, slug), undefined);
  }
});

test("request-time collection slugs stay aligned with the canonical catalogue", () => {
  assert.deepEqual([...collectionRouteSlugs].sort(), collections.map(({ slug }) => slug).sort());
  assert.deepEqual(collectionRouteAliases, ["gifting"]);
});

test("media lookup accepts only known local video identifiers", () => {
  assert.equal(getVideo("AA-0098")?.src, "/media/phase2/aa-0098.mp4");
  assert.equal(getVideo("AA-0098")?.poster, "/media/phase2/posters/aa-0098-poster.jpg");
  assert.equal(getVideo("../aa-0098.mp4"), undefined);
  assert.equal(getVideo("https://attacker.invalid/video.mp4"), undefined);
  assert.ok(editorialVideos.every(({ src, poster }) => src.startsWith("/media/") && poster.startsWith("/media/")));
});

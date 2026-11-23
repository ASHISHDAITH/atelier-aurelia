import assert from "node:assert/strict";
import test from "node:test";
import { mobileNavGroups, mobileNavUtilityLinks } from "./site-config.ts";
import {
  filterProducts,
  findPublishedProduct,
  formatVerifiedPrice,
  getApprovedProductImages,
  getApprovedProductVideos,
  getPublishedProducts,
  nextGalleryIndex,
  parseDiscoveryFilters,
  productMatchesSearch,
} from "./discovery.ts";
import { validateVerifiedProduct } from "./catalogue.ts";

function verifiedProduct(overrides = {}) {
  return {
    productId: "test-product-01",
    sku: "AA-WOM-RIN-00001",
    slug: "gold-ring",
    name: "Aurelia Ring",
    status: "active",
    audience: "women",
    itemType: "ring",
    collectionSlugs: ["women", "gifts"],
    occasions: ["gift"],
    metal: { material: "yellow-gold", purity: "18k", evidenceId: "metal-source-1" },
    gemstones: [{ species: "Natural Diamond", grade: "VS1", caratWeight: 0.5, evidenceId: "stone-source-1" }],
    specifications: [{ name: "Ring size", value: 6, unit: "US", evidenceId: "size-source-1" }],
    price: { minorUnits: 250000, currency: "USD" },
    availability: "available",
    media: [{ assetId: "AA-0031", role: "primary", rightsStatus: "cleared", rightsEvidenceId: "rights-1" }],
    evidence: ["product-identity", "specifications", "availability"].map((fieldGroup) => ({ fieldGroup, sourceRecordId: "master-1", reviewerId: "reviewer-1", verifiedAt: "2026-11-23" })),
    seo: { title: "Aurelia Ring", description: "A considered ring of light." },
    ...overrides,
  };
}

const filters = (query = {}) => parseDiscoveryFilters(query);

test("validates complete active records and rejects missing or conflated material data", () => {
  assert.deepEqual(validateVerifiedProduct(verifiedProduct()), []);
  assert.ok(validateVerifiedProduct({ ...verifiedProduct(), metal: null }).some((issue) => issue.includes("Metal must use a distinct verified category")));
  assert.ok(validateVerifiedProduct({ ...verifiedProduct(), name: "" }).some((issue) => issue.includes("name")));
  assert.ok(validateVerifiedProduct({ ...verifiedProduct(), gemstones: [null] }).some((issue) => issue.includes("Gemstones")));
});

test("only active, validated records appear in discovery", () => {
  const products = [verifiedProduct(), verifiedProduct({ status: "draft", slug: "draft-piece" }), verifiedProduct({ metal: null, slug: "bad-piece" })];
  assert.equal(getPublishedProducts(products).length, 1);
});

test("audience, jewellery type, exact metal, gemstone and occasion filters compose", () => {
  const products = [
    verifiedProduct(),
    verifiedProduct({ productId: "test-2", sku: "AA-MEN-RIN-00002", slug: "silver-sign", name: "Silver Signet", audience: "men", metal: { material: "silver", evidenceId: "m2" }, gemstones: [] }),
  ];
  assert.deepEqual(filterProducts(products, filters({ audience: "women", type: "ring", metal: "yellow-gold", gemstone: "diamond", occasion: "gift" })).map((product) => product.slug), ["gold-ring"]);
  assert.equal(filterProducts(products, filters({ metal: "platinum" })).length, 0);
  assert.equal(filterProducts(products, filters({ metal: "silver" }))[0].slug, "silver-sign");
});

test("search matches approved product fields and invalid query facets are discarded", () => {
  assert.equal(productMatchesSearch(verifiedProduct(), "aurelia diamond"), true);
  assert.equal(productMatchesSearch(verifiedProduct(), "ruby"), false);
  const parsed = filters({ audience: ["women", "men"], metal: "../../etc", sort: "random", q: "x".repeat(120) });
  assert.equal(parsed.audience, "");
  assert.equal(parsed.metal, "");
  assert.equal(parsed.sort, "relevance");
  assert.equal(parsed.q.length, 80);
});

test("sorting is stable and keeps unknown prices last", () => {
  const products = [
    verifiedProduct({ slug: "z-ring", name: "Z Ring", price: { minorUnits: 30000, currency: "USD" } }),
    verifiedProduct({ productId: "test-2", slug: "a-ring", name: "A Ring", price: null }),
    verifiedProduct({ productId: "test-3", sku: "AA-WOM-RIN-00003", slug: "m-ring", name: "M Ring", price: { minorUnits: 10000, currency: "USD" } }),
  ];
  assert.deepEqual(filterProducts(products, filters({ sort: "price-asc" })).map((product) => product.slug), ["m-ring", "z-ring", "a-ring"]);
  assert.deepEqual(filterProducts(products, filters({ sort: "name" })).map((product) => product.slug), ["a-ring", "m-ring", "z-ring"]);
});

test("unknown product slugs and path-like slugs never resolve", () => {
  assert.equal(findPublishedProduct([verifiedProduct()], "gold-ring").slug, "gold-ring");
  assert.equal(findPublishedProduct([verifiedProduct()], "missing-piece"), undefined);
  assert.equal(findPublishedProduct([verifiedProduct()], "../photo/master.jpg"), undefined);
});

test("gallery navigation wraps and is safe with no images", () => {
  assert.equal(nextGalleryIndex(0, -1, 3), 2);
  assert.equal(nextGalleryIndex(2, 1, 3), 0);
  assert.equal(nextGalleryIndex(0, 1, 0), 0);
});

test("product image delivery requires a rights-cleared relationship and local asset mapping", () => {
  const product = verifiedProduct();
  const assets = [{ id: "AA-0031", image: "/media/phase1/hero-editorial-portrait.jpg", status: "needs-review" }];
  assert.equal(getApprovedProductImages(product, assets)[0].src, assets[0].image);
  assert.equal(getApprovedProductImages({ ...product, media: [{ ...product.media[0], rightsStatus: "pending" }] }, assets).length, 0);
  assert.equal(getApprovedProductImages({ ...product, media: [{ ...product.media[0], assetId: "../source.jpg" }] }, assets).length, 0);
});

test("product film delivery requires rights evidence and a known local video ID", () => {
  const product = verifiedProduct({ media: [
    { assetId: "AA-0031", role: "primary", rightsStatus: "cleared", rightsEvidenceId: "rights-1" },
    { assetId: "AA-0065", role: "video", rightsStatus: "cleared", rightsEvidenceId: "rights-video-1" },
  ] });
  assert.equal(getApprovedProductVideos(product)[0].id, "AA-0065");
  const pending = verifiedProduct({ media: [{ assetId: "AA-0065", role: "video", rightsStatus: "pending" }] });
  assert.equal(getApprovedProductVideos(pending).length, 0);
  const unknown = verifiedProduct({ media: [{ assetId: "EXTERNAL.mp4", role: "video", rightsStatus: "cleared", rightsEvidenceId: "rights-2" }] });
  assert.equal(getApprovedProductVideos(unknown).length, 0);
});

test("price presentation uses verified currency and suppresses null prices", () => {
  assert.equal(formatVerifiedPrice(verifiedProduct()), "$2,500.00");
  assert.equal(formatVerifiedPrice(verifiedProduct({ price: null })), undefined);
});

test("mobile navigation keeps four discovery groups and existing destinations", () => {
  assert.deepEqual(mobileNavGroups.map(({ label }) => label), ["By wearer", "By gemstone", "By material", "By experience"]);
  const destinations = [...mobileNavGroups.flatMap(({ links }) => links), ...mobileNavUtilityLinks];
  for (const href of [
    "/collections/women", "/collections/men", "/collections/kids",
    "/collections/diamond", "/collections/emerald", "/collections/ruby", "/collections/sapphire", "/collections/pearls",
    "/collections/precious-metals?metal=yellow-gold", "/collections/precious-metals?metal=rose-gold", "/collections/precious-metals?metal=white-gold",
    "/collections/silver", "/collections/platinum", "/collections/precious-metals",
    "/collections/gifts", "/collections/high-jewellery", "/collections/maison", "/#private-salon",
    "/collections/jewellery", "/collections", "/search",
  ]) assert.ok(destinations.some((link) => link.href === href), `Missing mobile navigation destination: ${href}`);
});

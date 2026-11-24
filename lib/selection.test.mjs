import test from "node:test";
import assert from "node:assert/strict";
import { verifiedProducts } from "./catalogue.ts";
import { addToSelection, clearSelection, formatAvailability, formatComparisonPrice, formatGemstones, formatProductMaterial, formatSpecifications, getActiveProductIds, getComparisonProducts, normalizeSelection, parseSelection, readSelection, removeFromSelection, SELECTION_STORAGE_KEY, writeSelection } from "./selection.ts";

function product(id, overrides = {}) {
  return {
    productId: id, sku: `AA-WOM-RIN-${String(Number(id.match(/\d+/)?.[0] ?? 1)).padStart(5, "0")}`, slug: `test-${id.toLowerCase()}`, name: `Verified test piece ${id}`,
    status: "active", audience: "women", itemType: "ring", collectionSlugs: ["women"], occasions: [],
    metal: { material: "yellow-gold", purity: "18k", evidenceId: "metal-evidence" },
    gemstones: [{ species: "diamond", grade: "VS1", caratWeight: 0.5, certificationId: "CERT-TEST", evidenceId: "gem-evidence" }],
    specifications: [{ name: "Width", value: 5, unit: "mm", evidenceId: "spec-evidence" }],
    price: { minorUnits: 0, currency: "USD" }, availability: "available",
    media: [{ assetId: "AA-TEST-IMAGE", role: "primary", rightsStatus: "cleared", rightsEvidenceId: "rights-evidence" }],
    evidence: ["product-identity", "specifications", "availability"].map((fieldGroup) => ({ fieldGroup, sourceRecordId: `${fieldGroup}-source`, reviewerId: "test-reviewer", verifiedAt: "2026-01-01" })),
    seo: { title: `Verified test piece ${id}`, description: "Isolated test fixture only." },
    ...overrides,
  };
}

const fixtureProducts = Array.from({ length: 7 }, (_, index) => product(`PID-${index + 1}`));
const activeIds = getActiveProductIds(fixtureProducts);
const emptyState = { version: 1, productIds: [] };

test("production verified product catalogue remains empty", () => {
  assert.deepEqual(verifiedProducts, []);
  assert.deepEqual([...getActiveProductIds(verifiedProducts)], []);
});

test("adds a valid active product and preserves selection order", () => {
  const one = addToSelection(emptyState, "PID-2", activeIds);
  const two = addToSelection(one.state, "PID-1", activeIds);
  assert.deepEqual(two.state.productIds, ["PID-2", "PID-1"]);
  assert.equal(two.message, "Added to selection.");
});

test("rejects duplicates without changing state", () => {
  const state = { version: 1, productIds: ["PID-1"] };
  const result = addToSelection(state, "PID-1", activeIds);
  assert.equal(result.changed, false);
  assert.equal(result.message, "This item is already selected.");
  assert.equal(result.state, state);
});

test("accepts exactly six and rejects a seventh without replacement", () => {
  const six = normalizeSelection(fixtureProducts.slice(0, 6).map(({ productId }) => productId), activeIds);
  assert.equal(six.productIds.length, 6);
  const seventh = addToSelection(six, "PID-7", activeIds);
  assert.equal(seventh.state, six);
  assert.match(seventh.message, /selection is full/i);
});

test("removes one item and clears the whole selection", () => {
  const state = { version: 1, productIds: ["PID-1", "PID-2"] };
  assert.deepEqual(removeFromSelection(state, "PID-1").state.productIds, ["PID-2"]);
  assert.deepEqual(clearSelection(), emptyState);
});

test("rejects unpublished, invalid and editorial-reference identifiers", () => {
  const draft = product("DRAFT", { status: "draft", sku: "AA-WOM-RIN-00008" });
  const ids = getActiveProductIds([...fixtureProducts, draft]);
  assert.equal(ids.has("DRAFT"), false);
  assert.equal(addToSelection(emptyState, "DRAFT", ids).changed, false);
  assert.equal(addToSelection(emptyState, "AA-0025", ids).changed, false);
  assert.equal(getActiveProductIds([product("BROKEN", { sku: "AA-WOM-RIN-00009", evidence: [] })]).has("BROKEN"), false);
});

test("normalization removes duplicate, stale and invalid identifiers and caps at six", () => {
  const result = normalizeSelection(["PID-1", "PID-1", "stale", 3, "PID-2", "PID-3", "PID-4", "PID-5", "PID-6", "PID-7"], activeIds);
  assert.deepEqual(result.productIds, ["PID-1", "PID-2", "PID-3", "PID-4", "PID-5", "PID-6"]);
});

test("restores valid IDs from versioned JSON and recovers malformed or unsupported data", () => {
  assert.deepEqual(parseSelection('{"version":1,"productIds":["PID-2","PID-1"]}', activeIds).productIds, ["PID-2", "PID-1"]);
  assert.deepEqual(parseSelection("{broken", activeIds), emptyState);
  assert.deepEqual(parseSelection("x".repeat(4097), activeIds), emptyState);
  assert.deepEqual(parseSelection('{"version":2,"productIds":["PID-1"]}', activeIds), emptyState);
  assert.deepEqual(parseSelection('{"version":1,"productIds":"PID-1"}', activeIds), emptyState);
});

test("missing storage, access errors, quota errors and malformed values degrade safely", () => {
  assert.deepEqual(readSelection(null, activeIds), emptyState);
  assert.deepEqual(readSelection({ getItem() { throw new Error("blocked"); }, setItem() {} }, activeIds), emptyState);
  const storage = { getItem: () => null, setItem() { throw new Error("quota"); } };
  assert.equal(writeSelection(storage, { version: 1, productIds: ["PID-1"] }), false);
  assert.equal(writeSelection(null, emptyState), false);
});

test("persists identifiers and schema version only", () => {
  let key; let value;
  const storage = { getItem: (name) => name === key ? value : null, setItem(name, data) { key = name; value = data; } };
  const state = { version: 1, productIds: ["PID-3", "PID-1"] };
  assert.equal(writeSelection(storage, state), true);
  assert.equal(key, SELECTION_STORAGE_KEY);
  assert.deepEqual(JSON.parse(value), state);
  assert.deepEqual(Object.keys(JSON.parse(value)).sort(), ["productIds", "version"]);
});

test("comparison requires two selections, supports six, and revalidates active records", () => {
  const one = { version: 1, productIds: ["PID-1"] };
  const six = { version: 1, productIds: ["PID-1", "PID-2", "PID-3", "PID-4", "PID-5", "PID-6"] };
  assert.equal(getComparisonProducts(one, fixtureProducts).length, 1);
  assert.equal(getComparisonProducts(six, fixtureProducts).length, 6);
  assert.equal(getComparisonProducts(six, fixtureProducts.slice(0, 3)).length, 3);
  assert.equal(getComparisonProducts({ version: 1, productIds: ["PID-1", "PID-1", "unknown"] }, fixtureProducts).length, 1);
});

test("comparison reports absent optional facts without inventing values", () => {
  const sparse = product("SPARSE", { sku: "AA-WOM-RIN-00010", metal: null, gemstones: [], specifications: [], occasions: [], price: null, availability: "unknown" });
  assert.equal(formatProductMaterial(sparse), "Not provided");
  assert.equal(formatGemstones(sparse), "Not provided");
  assert.equal(formatSpecifications(sparse), "Not provided");
  assert.equal(formatComparisonPrice(sparse.price), "Not provided");
  assert.equal(formatAvailability(sparse.availability), "Unknown");
});

test("null and zero public prices retain distinct meanings", () => {
  assert.equal(formatComparisonPrice(null), "Not provided");
  assert.equal(formatComparisonPrice({ minorUnits: 0, currency: "USD" }), "$0.00");
});

test("unknown and unavailable stock states are distinct", () => {
  assert.equal(formatAvailability("unknown"), "Unknown");
  assert.equal(formatAvailability("unavailable"), "Unavailable");
  assert.equal(formatAvailability("made-to-order"), "Made to order");
});

test("comparison preserves only product-record material, gemstone evidence and specifications", () => {
  const fixture = product("EVIDENCE", { sku: "AA-WOM-RIN-00011" });
  const result = getComparisonProducts({ version: 1, productIds: ["EVIDENCE"] }, [fixture]);
  assert.equal(formatProductMaterial(result[0]), "yellow-gold · 18k");
  assert.equal(formatGemstones(result[0]), "diamond · VS1 · 0.5 ct · Certificate CERT-TEST");
  assert.equal(formatSpecifications(result[0]), "Width: 5 mm");
  assert.equal(formatAvailability(result[0].availability), "Available");
});

test("selection comparison data has no image-derived facts", () => {
  const withImage = product("IMAGE", { sku: "AA-WOM-RIN-00012", media: [{ assetId: "AA-0025", role: "primary", rightsStatus: "cleared", rightsEvidenceId: "rights" }] });
  const compared = getComparisonProducts({ version: 1, productIds: ["IMAGE"] }, [withImage])[0];
  assert.equal(compared.gemstones[0].species, "diamond");
  assert.equal(compared.media[0].assetId, "AA-0025");
  assert.equal(formatGemstones(compared).includes("AA-0025"), false);
});

test("cross-tab storage payloads are independently revalidated", () => {
  const otherTabState = parseSelection('{"version":1,"productIds":["PID-1","PID-1","retired"]}', activeIds);
  assert.deepEqual(otherTabState.productIds, ["PID-1"]);
});

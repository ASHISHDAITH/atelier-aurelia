import assert from "node:assert/strict";
import test from "node:test";
import { editorialAssets, verifiedProducts } from "./catalogue.ts";
import {
  allCollectionJourneys,
  collectionDiscoveryTaxonomy,
  currentEditJourneys,
  filterEditorialAssets,
  getCollectionJourney,
  getJourneyAssets,
  getJourneyHref,
  parseEditorialDiscoveryFilters,
  validateCollectionJourneys,
} from "./collection-discovery.ts";

test("controlled discovery taxonomy maps every journey to one valid route", () => {
  assert.deepEqual(validateCollectionJourneys(), []);
  assert.equal(allCollectionJourneys.length, collectionDiscoveryTaxonomy.wearer.length + collectionDiscoveryTaxonomy.occasion.length + collectionDiscoveryTaxonomy.expression.length + collectionDiscoveryTaxonomy.currentEdit.length);
  assert.equal(new Set(allCollectionJourneys.map(({ dimension, slug }) => `${dimension}:${slug}`)).size, allCollectionJourneys.length);
  assert.equal(getJourneyHref("currentEdit:mixed-metals"), "/discover/current-edit/mixed-metals");
  assert.equal(getCollectionJourney("current-edit", "mixed-metals")?.dimension, "currentEdit");
});

test("journey validation catches unsupported routes, missing associations and broken cross-links", () => {
  const invalid = [{ ...allCollectionJourneys[0], slug: "not-allowed", editorialAssetIds: ["AA-NOT-REAL"], continueWith: ["occasion:not-real"] }];
  const issues = validateCollectionJourneys(invalid);
  assert.ok(issues.some((issue) => issue.includes("Unsupported discovery value")));
  assert.ok(issues.some((issue) => issue.includes("Unknown editorial asset")));
  assert.ok(issues.some((issue) => issue.includes("Unknown discovery path")));
});

test("cross filters only return imagery whose existing editorial tags support every selected path", () => {
  const filters = parseEditorialDiscoveryFilters({ wearer: "women", occasion: "wedding", expression: "timeless-heirloom" });
  const assets = filterEditorialAssets(filters);
  assert.deepEqual(assets.map(({ id }) => id), []);
  const compatible = filterEditorialAssets(parseEditorialDiscoveryFilters({ wearer: "women", occasion: "wedding" }));
  assert.deepEqual(compatible.map(({ id }) => id), ["AA-0025", "AA-0054"]);
  assert.deepEqual(parseEditorialDiscoveryFilters({ wearer: ["women", "men"], occasion: "made-up", currentEdit: "not-a-theme" }), { wearer: "", occasion: "", expression: "", currentEdit: "" });
  assert.deepEqual(filterEditorialAssets({ wearer: "", occasion: "", expression: "", currentEdit: "" }), []);
  const mixedMetalsEveryday = filterEditorialAssets(parseEditorialDiscoveryFilters({ currentEdit: "mixed-metals", occasion: "everyday" }));
  assert.deepEqual(mixedMetalsEveryday, []);
});

test("unmapped themes show empty states and curated visual references remain existing assets", () => {
  const mixedMetals = currentEditJourneys.find(({ slug }) => slug === "mixed-metals");
  const sculptural = currentEditJourneys.find(({ slug }) => slug === "sculptural-forms");
  assert.ok(mixedMetals && sculptural);
  assert.deepEqual(getJourneyAssets(mixedMetals), []);
  assert.ok(getJourneyAssets(sculptural).length > 0);
  assert.ok(getJourneyAssets(sculptural).every((asset) => editorialAssets.some(({ id }) => id === asset.id)));
  assert.deepEqual(verifiedProducts, []);
});

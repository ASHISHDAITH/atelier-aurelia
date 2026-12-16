import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { verifiedProducts } from "./catalogue.ts";
import { evaluateIndexingGate } from "./indexing-policy.ts";
import { publishedProductSlugs } from "./security-config.ts";

test("Phase 31 readiness summary JSON records accurate NO-GO blockers without fabricated clearances", () => {
  const summaryPath = path.resolve(process.cwd(), "docs/phase31/phase31-readiness-summary.json");
  assert.ok(existsSync(summaryPath), "Missing docs/phase31/phase31-readiness-summary.json");

  const summary = JSON.parse(readFileSync(summaryPath, "utf8"));
  assert.equal(summary.phase, 31);
  assert.deepEqual(summary.media.publicUnverifiedMediaRefs, []);
  assert.equal(summary.media.missingOrZeroByteRefs, 0);
  assert.equal(summary.media.remoteAssetRefs, 0);
  assert.equal(summary.media.masterPhotoCount, 98);
  assert.equal(summary.catalogue.verifiedProductsCount, 0);
  assert.equal(summary.catalogue.publishedProductSlugsCount, 0);
  assert.equal(summary.business.exposedPrivateDirsInPublic, 0);
  assert.equal(summary.finalDecision, "NO-GO — COMMERCIAL LAUNCH BLOCKED");

  assert.deepEqual(verifiedProducts, []);
  assert.deepEqual(publishedProductSlugs, []);
  assert.equal(evaluateIndexingGate({}).indexable, false);
});

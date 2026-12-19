import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { verifiedProducts } from "./catalogue.ts";
import { isHstsEnabled, isVerifiedCanonicalOrigin } from "./env-contract.ts";
import { evaluateIndexingGate, getPublicSitemapEntries } from "./indexing-policy.ts";
import { publishedProductSlugs } from "./security-config.ts";

function parseCsvRows(filePath) {
  const text = fs.readFileSync(path.resolve(process.cwd(), filePath), "utf8");
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n") {
      row.push(cell.replace(/\r$/, ""));
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell.replace(/\r$/, ""));
    rows.push(row);
  }
  const headers = rows[0];
  return rows
    .slice(1)
    .filter((entry) => entry.some(Boolean))
    .map((entry) => Object.fromEntries(headers.map((key, index) => [key, entry[index] ?? ""])));
}

test("Phase 28 commercial release guardrails stay closed without verified launch env", () => {
  assert.deepEqual(verifiedProducts, []);
  assert.deepEqual(publishedProductSlugs, []);
  assert.equal(isVerifiedCanonicalOrigin(process.env.ATELIER_CANONICAL_ORIGIN), false);
  assert.equal(isHstsEnabled({}), false);

  const gate = evaluateIndexingGate({});
  assert.equal(gate.indexable, false);
  assert.equal(gate.robotsDisallowAll, true);
  assert.equal(gate.sitemapEnabled, false);
  assert.deepEqual(getPublicSitemapEntries({}), []);
});

test("Phase 28 media disposition register reconciles all 107 assets without rendering REJECT files", () => {
  const rows = parseCsvRows("docs/phase28/media-asset-disposition-register.csv");
  assert.equal(rows.length, 107);

  const allowedDispositions = new Set(["APPROVED", "HOLD", "UNKNOWN", "REJECT"]);
  for (const row of rows) {
    assert.ok(allowedDispositions.has(row.Disposition), `Unexpected disposition for ${row.AssetID}: ${row.Disposition}`);
    if (row.Disposition === "REJECT") {
      assert.equal(row.RenderedInApp, "false", `Rejected asset ${row.AssetID} must never be rendered in public app`);
    }
  }

  const fei41 = rows.find((row) => row.AssetID === "FEI-0041");
  assert.equal(fei41?.Disposition, "HOLD");
  assert.equal(fei41?.RenderedInApp, "false");
});

test("Phase 28 commercial certification matrix records 23 gates and preserves NO-GO blockers", () => {
  const gates = parseCsvRows("docs/phase28/commercial-launch-certification.csv");
  assert.equal(gates.length, 23);

  const allowedResults = new Set([
    "PASS",
    "PASS WITH LIMITATION",
    "BLOCKED — OWNER ACTION REQUIRED",
    "FAIL",
    "NOT APPLICABLE",
    "NOT VERIFIED",
  ]);
  for (const gate of gates) {
    assert.ok(allowedResults.has(gate.Result), `Invalid classification on ${gate["Gate ID"]}: ${gate.Result}`);
    assert.ok(gate["Evidence file or reference"].length > 0, `${gate["Gate ID"]} missing evidence reference`);
  }

  const blockedCount = gates.filter((gate) => gate.Result === "BLOCKED — OWNER ACTION REQUIRED").length;
  assert.ok(blockedCount >= 10, `Expected commercial/infrastructure blockers in prelaunch certification matrix, got ${blockedCount}`);
});

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { verifiedProducts } from "./catalogue.ts";
import { evaluateIndexingGate } from "./indexing-policy.ts";
import { publishedProductSlugs } from "./security-config.ts";

function parseCsv(relPath) {
  const text = readFileSync(path.resolve(process.cwd(), relPath), "utf8");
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
    .map((entry) => Object.fromEntries(headers.map((key, idx) => [key, entry[idx] ?? ""])));
}

test("Phase 30 per-route media deficiency register matches all 80 strict validator findings", () => {
  const rows = parseCsv("docs/phase30/media-coverage-by-route.csv");
  assert.equal(rows.length, 80);
  for (const row of rows) {
    assert.ok(Number(row.RequiredDistinctPexels) >= 1);
    assert.ok(row.SuggestedOwnerDownloadCandidates.includes("pexels.com/photo/"));
  }
});

test("Phase 30 commercial readiness closure matrix enforces NO-GO decision & distinguishes evidence from implementation", () => {
  const matrix = parseCsv("docs/phase30/commercial-readiness-closure-matrix.csv");
  assert.equal(matrix.length, 10);
  const expectedCols = [
    "Workstream",
    "Gate ID",
    "Requirement",
    "Evidence expected",
    "Evidence received",
    "Verification method",
    "Verification result",
    "Owner approval",
    "Public use permitted",
    "Remaining action",
    "Release impact",
  ];
  assert.deepEqual(Object.keys(matrix[0]), expectedCols);

  const blocked = matrix.filter((row) => row["Verification result"].startsWith("BLOCKED"));
  assert.ok(blocked.length >= 6);
  assert.deepEqual(verifiedProducts, []);
  assert.deepEqual(publishedProductSlugs, []);
  assert.equal(evaluateIndexingGate({}).indexable, false);
});

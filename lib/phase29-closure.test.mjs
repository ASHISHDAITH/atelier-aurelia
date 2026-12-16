import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { verifiedProducts } from "./catalogue.ts";
import { evaluateIndexingGate } from "./indexing-policy.ts";
import { publishedProductSlugs } from "./security-config.ts";

function parseCsvRows(relPath) {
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

test("Phase 29 removes all UNKNOWN, HOLD, and REJECT media references from public app/ and components/", () => {
  const disallowed = /\/media\/phase[12]\/|["'`](?:AA-\d{4}|FEI-0001|FEI-0010|FEI-0011|FEI-0012|FEI-0013|FEI-0028|FEI-0041)["'`]/;
  for (const dir of ["app", "components"]) {
    const walk = (relDir) => {
      for (const ent of readdirSync(path.join(process.cwd(), relDir), { withFileTypes: true })) {
        const nextRel = path.join(relDir, ent.name);
        if (ent.isDirectory()) {
          walk(nextRel);
        } else if (/\.(ts|tsx|css)$/.test(ent.name)) {
          const content = readFileSync(path.join(process.cwd(), nextRel), "utf8");
          assert.equal(
            disallowed.test(content),
            false,
            `Public file ${nextRel} must not reference UNKNOWN or HOLD media`
          );
        }
      }
    };
    walk(dir);
  }
});

test("Phase 29 media disposition register confirms zero rendered HOLD, UNKNOWN, or REJECT records", () => {
  const rows = parseCsvRows("docs/phase29/media-disposition-register.csv");
  assert.equal(rows.length, 107);
  for (const row of rows) {
    if (row.RenderedInPublicUI === "true") {
      assert.equal(row.Disposition, "APPROVED", `Rendered asset ${row.AssetID} must be APPROVED`);
    }
  }
  const renderedApproved = rows.filter((row) => row.RenderedInPublicUI === "true");
  assert.equal(renderedApproved.length, 33);
});

test("Phase 29 keeps empty catalogue, closed indexing lock, private intake isolation, and NO-GO blockers", () => {
  assert.deepEqual(verifiedProducts, []);
  assert.deepEqual(publishedProductSlugs, []);
  assert.equal(evaluateIndexingGate({}).indexable, false);
  assert.equal(existsSync(path.resolve(process.cwd(), "public/phase29-owner-intake")), false);

  const closureRows = parseCsvRows("docs/phase29/commercial-release-closure-matrix.csv");
  assert.equal(closureRows.length, 10);
  const blocked = closureRows.filter((row) => row.Result.startsWith("BLOCKED"));
  assert.ok(blocked.length >= 6);
});

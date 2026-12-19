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

test("Phase 29 permits only register-approved legacy media references in public app/ and components/", () => {
  const rows = parseCsvRows("docs/phase29/media-disposition-register.csv");
  const approvedPublicPaths = new Set(
    rows.filter((row) => row.Disposition === "APPROVED" && row.RenderedInPublicUI === "true")
      .map((row) => row.PublicAssetPath),
  );
  const disallowedIds = new Set([
    ...rows.filter((row) => row.Disposition !== "APPROVED" || row.RenderedInPublicUI !== "true")
      .map((row) => row.AssetID),
    "FEI-0001", "FEI-0010", "FEI-0011", "FEI-0012", "FEI-0013", "FEI-0028", "FEI-0041",
  ]);
  const pathPattern = /(")(\/media\/phase[12]\/[^"\s)]+)\1/g;
  const idPattern = /(")([A-Z]+-\d{4})\1/g;

  for (const dir of ["app", "components"]) {
    const walk = (relDir) => {
      for (const ent of readdirSync(path.join(process.cwd(), relDir), { withFileTypes: true })) {
        const nextRel = path.join(relDir, ent.name);
        if (ent.isDirectory()) walk(nextRel);
        else if (/\.(ts|tsx|css)$/.test(ent.name)) {
          const content = readFileSync(path.join(process.cwd(), nextRel), "utf8");
          for (const match of content.matchAll(pathPattern)) {
            assert.ok(approvedPublicPaths.has(match[2]),
              "Public file " + nextRel + " references unapproved media: " + match[2]);
          }
          for (const match of content.matchAll(idPattern)) {
            assert.equal(disallowedIds.has(match[2]), false,
              "Public file " + nextRel + " references unapproved media ID: " + match[2]);
          }
        }
      }
    };
    walk(dir);
  }
});
test("Phase 29 retains the approved AA-0065 hero video with the premium static cover as poster and fallback", () => {
  const rows = parseCsvRows("docs/phase29/media-disposition-register.csv");
  const hero = rows.find((row) => row.AssetID === "AA-0065");
  assert.ok(hero);
  assert.equal(hero.Disposition, "APPROVED");
  assert.equal(hero.RenderedInPublicUI, "true");
  assert.equal(hero.PublicAssetPath, "/media/phase1/model-wearing-diamond-necklace-editorial.mp4");
  assert.ok(existsSync(path.resolve(process.cwd(), "public", hero.PublicAssetPath.slice(1))));

  const source = readFileSync(path.resolve(process.cwd(), "components/home/cinematic-hero-media.tsx"), "utf8");
  assert.match(source, /const poster = "\/media\/atelier-aurelia-premium-homepage-cover\.webp"/);
  assert.match(source, /const film = "\/media\/phase1\/model-wearing-diamond-necklace-editorial\.mp4"/);
  assert.match(source, /<video[\s\S]*?poster=\{poster\}/);
  assert.match(source, /<source src=\{film\} type="video\/mp4" \/>/);
  assert.match(source, /prefers-reduced-motion: reduce/);
  assert.ok(existsSync(path.resolve(process.cwd(), "public/media/atelier-aurelia-premium-homepage-cover.webp")));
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
  assert.equal(renderedApproved.length, 34);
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

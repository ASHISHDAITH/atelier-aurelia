import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const parseCsv = (text) => {
  const rows = []; let row = []; let cell = ""; let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (quoted && c === '"' && text[i + 1] === '"') { cell += '"'; i += 1; }
    else if (c === '"') quoted = !quoted;
    else if (c === "," && !quoted) { row.push(cell); cell = ""; }
    else if ((c === "\n" || c === "\r") && !quoted) {
      if (c === "\r" && text[i + 1] === "\n") i += 1;
      row.push(cell); cell = ""; if (row.some((value) => value.trim())) rows.push(row); row = [];
    } else cell += c;
  }
  if (cell.length || row.length) { row.push(cell); rows.push(row); }
  const [header, ...body] = rows;
  return body.map((cells) => Object.fromEntries(header.map((key, index) => [key.trim(), (cells[index] ?? "").trim()])));
};
const csvCell = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
const register = parseCsv(readFileSync(resolve(root, "docs/media-handoff/free-editorial-image-register.csv"), "utf8"));
const matrix = parseCsv(readFileSync(resolve(root, "docs/media-handoff/free-editorial-image-placement-matrix.csv"), "utf8"));
const heritage = parseCsv(readFileSync(resolve(root, "docs/media-handoff/open-access-heritage-image-register.csv"), "utf8"));
const heritageMatrix = parseCsv(readFileSync(resolve(root, "docs/media-handoff/open-access-heritage-placement-matrix.csv"), "utf8"));
const byId = new Map(register.map((asset) => [asset["Asset ID"], asset]));
const heritageById = new Map(heritage.map((asset) => [asset["Asset ID"], asset]));
const isApproved = (asset) => /approved for (?:publication|editorial use)/i.test(asset?.["Final approval status"] ?? "");
const isHeritageApproved = (asset) => asset?.["Record isPublicDomain"] === "true" && /CC0 Open Access/i.test(asset?.["Rights basis"] ?? "") && /Approved for historical editorial\/archive use/i.test(asset?.["Publication status"] ?? "");
const hashOf = (asset) => asset?.["Original SHA-256 hash"] || `${asset?.["Source platform"]}:${asset?.["Original platform asset ID"]}`;
const countFor = (ids) => new Set(ids.filter(Boolean).map((id) => byId.get(id)).filter(isApproved).map(hashOf)).size;
const outRows = [];
const add = (group, key, required, approved, historical, hold, rejected, blocker) => outRows.push([group, key, required, approved, historical, hold, rejected, Math.max(0, required - approved - historical), `${Math.min(100, Math.round(((approved + historical) / required) * 100))}%`, blocker]);
const coverageBlocker = (approved, historical, required, hold, rejected) => {
  if (approved + historical >= required) return historical ? "Historical archive only; not current product imagery" : "Minimum editorial image target met";
  const missing = Math.max(0, required - approved - historical);
  return `${approved} approved contemporary/editorial image(s); ${historical} historical-only; ${missing} more distinct images required; ${hold} HOLD/prototype and ${rejected} rejected record(s) excluded`;
};

for (const audience of ["men", "boys", "women", "girls"]) {
  const records = register.filter((asset) => asset.Category?.toLowerCase() === `genz-${audience}`);
  const approved = new Set(records.filter(isApproved).map(hashOf)).size;
  const hold = records.filter((asset) => /prototype|hold/i.test(asset["Final approval status"] ?? "")).length;
  const rejected = records.filter((asset) => /reject/i.test(asset["Final approval status"] ?? "")).length;
  add("Wearer", audience, 15, approved, 0, hold, rejected, coverageBlocker(approved, 0, 15, hold, rejected));
}
for (const row of matrix.filter((item) => item.Route?.startsWith("/discover/occasion/"))) {
  const ids = (row.ProposedAssetId ?? "").split(/[;, ]+/).filter(Boolean);
  const records = ids.map((id) => byId.get(id)).filter(Boolean);
  const approved = countFor(ids);
  const hold = records.filter((asset) => /prototype|hold/i.test(asset["Final approval status"] ?? "")).length;
  const rejected = records.filter((asset) => /reject/i.test(asset["Final approval status"] ?? "")).length;
  add("Occasion", row.Route, 15, approved, 0, hold, rejected, coverageBlocker(approved, 0, 15, hold, rejected));
}
for (const row of matrix.filter((item) => item.Route?.startsWith("/collections/") && !item.Route.includes("["))) {
  const ids = (row.ProposedAssetId ?? "").split(/[;, ]+/).filter(Boolean);
  const records = ids.map((id) => byId.get(id)).filter(Boolean);
  const historic = row.Route === "/collections/maison" ? new Set(heritageMatrix.filter((item) => item.Route === row.Route).map((item) => heritageById.get(item["Asset ID"])).filter(isHeritageApproved).map((asset) => asset["Original SHA-256"])).size : 0;
  const approved = countFor(ids);
  const hold = records.filter((asset) => /prototype|hold/i.test(asset["Final approval status"] ?? "")).length;
  const rejected = records.filter((asset) => /reject/i.test(asset["Final approval status"] ?? "")).length;
  add("Collection/material", row.Route, 15, approved, historic, hold, rejected, coverageBlocker(approved, historic, 15, hold, rejected));
}
const quantityHeaders = ["Group", "GroupKey", "Required", "ApprovedDistinctStock", "ApprovedDistinctHistoricalOnly", "Hold", "Rejected", "Missing", "CompletionPercent", "ExactBlocker"];
const quantityPath = resolve(root, "docs/media-handoff/phase18f9-image-quantity-report.csv");
writeFileSync(quantityPath, `${quantityHeaders.map(csvCell).join(",")}\n${outRows.map((row) => row.map(csvCell).join(",")).join("\n")}\n`);

const routeMap = new Map();
for (const row of matrix.filter((item) => item.Route)) {
  const prior = routeMap.get(row.Route) ?? { ...row, sections: [], ids: [] };
  prior.sections.push(row.Section);
  prior.ids.push(...(row.ProposedAssetId ?? "").split(/[;, ]+/).filter(Boolean));
  routeMap.set(row.Route, prior);
}
const routeRows = [...routeMap.values()].map((row) => {
  const ids = [...new Set(row.ids)];
  const stockCount = countFor(ids);
  const historicalCount = row.Route === "/collections/maison" ? new Set(heritageMatrix.filter((item) => item.Route === row.Route).map((item) => heritageById.get(item["Asset ID"])).filter(isHeritageApproved).map((asset) => asset["Original SHA-256"])).size : 0;
  let classification = "Supporting editorial / journey route";
  if (row.Route === "/") classification = "Homepage";
  else if (row.Route.startsWith("/collections/")) classification = row.Route === "/collections/maison" ? "Collection landing with historical archive" : "Collection / material landing";
  else if (row.Route.startsWith("/discover/occasion/")) classification = "Occasion landing";
  else if (row.Route.startsWith("/discover/wearer/")) classification = "Wearer journey";
  else if (row.Route.startsWith("/discover/expression/")) classification = "Expression journey";
  else if (row.Route.startsWith("/discover/current-edit/")) classification = "Current Edit journey";
  const status = historicalCount ? `${historicalCount} record-level CC0 historical images integrated` : stockCount ? `${stockCount} approved editorial images integrated` : ids.length ? "Mapped prototype only; not approved" : "No approved imported image mapped";
  return [row.Route, row.Page, classification, [...new Set(row.sections)].join("; "), ids.join(";"), stockCount, historicalCount, status];
});
if (new Set(routeRows.map((row) => row[0])).size !== 67) throw new Error(`Expected 67 distinct route rows; found ${new Set(routeRows.map((row) => row[0])).size}`);
const routeHeaders = ["Route", "Page", "Classification", "ImageBearingSection", "MappedAssetIds", "ApprovedEditorialDistinct", "HistoricalCC0Distinct", "ImageCoverageStatus"];
writeFileSync(resolve(root, "docs/media-handoff/phase18f9-route-image-coverage.csv"), `${routeHeaders.map(csvCell).join(",")}\n${routeRows.map((row) => row.map(csvCell).join(",")).join("\n")}\n`);
console.log(`Required image groups: ${outRows.length}`);
console.log(`Existing routes classified: ${routeRows.length}`);
console.log(`Heritage archive distinct CC0 images: ${heritage.filter(isHeritageApproved).length}`);
console.log(`Maison historical archive placements: ${heritageMatrix.length}`);

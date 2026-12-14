import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const registerPath = resolve(root, "docs/media-handoff/free-editorial-image-register.csv");
const matrixPath = resolve(root, "docs/media-handoff/free-editorial-image-placement-matrix.csv");

function parseCsv(text) {
  const rows = []; let row = []; let value = ""; let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted && ch === '"' && text[i + 1] === '"') { value += '"'; i += 1; }
    else if (ch === '"') quoted = !quoted;
    else if (ch === "," && !quoted) { row.push(value); value = ""; }
    else if ((ch === "\n" || ch === "\r") && !quoted) {
      if (ch === "\r" && text[i + 1] === "\n") i += 1;
      row.push(value); value = "";
      if (row.some((cell) => cell.trim())) rows.push(row);
      row = [];
    } else value += ch;
  }
  if (value.length || row.length) { row.push(value); rows.push(row); }
  const [header, ...body] = rows;
  return { header, records: body.map((cells) => Object.fromEntries(header.map((k, idx) => [k.trim(), (cells[idx] ?? "").trim()]))) };
}

const csvCell = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`;
function writeCsv(path, header, records) {
  const lines = [header, ...records.map((r) => header.map((k) => r[k] ?? ""))].map((row) => row.map(csvCell).join(","));
  writeFileSync(path, `${lines.join("\n")}\n`);
}

// Genuine editorial mappings for the 12 already-approved Pexels assets (distinct source hashes).
// Keep HOLD/prototype/REJECT rows completely untouched; never assign unrelated assets to kids/platinum/ruby/sapphire.
const approvedRouteMap = {
  "FEI-0014": [
    "/collections/high-jewellery", "/collections/diamond", "/collections/women", "/collections/jewellery",
    "/discover/occasion/engagement", "/discover/occasion/wedding", "/discover/occasion/bride", "/discover/occasion/anniversary",
  ],
  "FEI-0015": [
    "/", "/collections/diamond", "/collections/high-jewellery", "/collections/women", "/collections/jewellery",
    "/discover/occasion/engagement", "/discover/occasion/wedding", "/discover/occasion/bride",
    "/discover/occasion/anniversary", "/discover/occasion/anniversary-gifting",
  ],
  "FEI-0018": [
    "/collections/pearls", "/collections/women", "/collections/jewellery",
    "/discover/occasion/evening-black-tie", "/discover/occasion/special-gatherings",
  ],
  "FEI-0022": [
    "/collections/jewellery", "/collections/women", "/collections/silver", "/collections/gifts",
    "/discover/occasion/everyday", "/discover/occasion/gifting", "/discover/occasion/birthday-gifting", "/discover/occasion/self-gifting",
  ],
  "FEI-0023": [
    "/collections/jewellery", "/collections/women", "/collections/silver", "/collections/pearls",
    "/discover/occasion/everyday", "/discover/occasion/work-professional", "/discover/occasion/day-to-evening",
    "/discover/occasion/weekend-leisure", "/discover/occasion/graduations-milestones",
  ],
  "FEI-0026": [
    "/collections/high-jewellery", "/collections/diamond", "/collections/women", "/collections/jewellery",
    "/discover/occasion/engagement", "/discover/occasion/wedding", "/discover/occasion/evening-black-tie", "/discover/occasion/personal-milestones",
  ],
  "FEI-0031": [
    "/collections/high-jewellery", "/collections/diamond", "/collections/precious-metals", "/collections/jewellery", "/collections/women",
    "/discover/occasion/wedding", "/discover/occasion/engagement", "/discover/occasion/bride",
    "/discover/occasion/groom", "/discover/occasion/anniversary", "/discover/occasion/wedding-gifts",
  ],
  "FEI-0033": [
    "/collections/pearls", "/collections/women", "/collections/jewellery",
    "/discover/occasion/special-gatherings", "/discover/occasion/festive-celebrations",
    "/discover/occasion/wedding-guest", "/discover/occasion/bridesmaids", "/discover/occasion/weekend-leisure",
    "/discover/occasion/family-celebrations", "/discover/occasion/cultural-occasions",
  ],
  "FEI-0035": [
    "/collections/silver", "/collections/gifts", "/collections/women", "/collections/jewellery",
    "/discover/occasion/gifting", "/discover/occasion/birthday-gifting", "/discover/occasion/anniversary-gifting",
    "/discover/occasion/wedding-gifts", "/discover/occasion/festive-gifts", "/discover/occasion/personal-milestones",
    "/discover/occasion/birthday", "/discover/occasion/graduations-milestones",
  ],
  "FEI-0038": [
    "/collections/jewellery", "/collections/precious-metals", "/collections/women",
    "/discover/occasion/day-to-evening", "/discover/occasion/work-professional", "/discover/occasion/everyday",
    "/discover/occasion/travel-signatures", "/discover/occasion/self-gifting",
  ],
  "FEI-0039": [
    "/collections/women", "/collections/precious-metals", "/collections/jewellery", "/collections/gifts",
    "/discover/occasion/wedding", "/discover/occasion/bride", "/discover/occasion/bridesmaids",
    "/discover/occasion/wedding-guest", "/discover/occasion/anniversary", "/discover/occasion/anniversary-gifting",
    "/discover/occasion/special-gatherings", "/discover/occasion/festive-celebrations",
    "/discover/occasion/family-celebrations", "/discover/occasion/day-to-evening",
    "/discover/occasion/gifting", "/discover/occasion/wedding-gifts",
  ],
  "FEI-0040": [
    "/collections/jewellery", "/collections/emerald", "/collections/women",
    "/discover/occasion/special-gatherings", "/discover/occasion/festive-celebrations",
    "/discover/occasion/wedding-guest", "/discover/occasion/evening-black-tie",
    "/discover/occasion/festive-gifts", "/discover/occasion/birthday",
  ],
};

const { header: regHeader, records: reg } = parseCsv(readFileSync(registerPath, "utf8"));
const { header: matHeader, records: mat } = parseCsv(readFileSync(matrixPath, "utf8"));

const regById = new Map(reg.map((r) => [r["Asset ID"], r]));
const matByRoute = new Map(mat.map((m) => [m.Route, m]));

for (const [id, targetRoutes] of Object.entries(approvedRouteMap)) {
  const rec = regById.get(id);
  if (!rec) throw new Error(`Missing ${id}`);
  if (!/^APPROVED FOR EDITORIAL USE/i.test(rec["Final approval status"] || "")) {
    throw new Error(`${id} is not APPROVED FOR EDITORIAL USE`);
  }
  const existingIntended = (rec["Intended page"] || "").split(/[;, ]+/).filter((p) => p.startsWith("/"));
  const mergedRoutes = [...new Set([...existingIntended, ...targetRoutes])];
  rec["Intended page"] = mergedRoutes.join("; ");
  if (!rec["Intended section"] || rec["Intended section"] === "Not used") {
    rec["Intended section"] = "Editorial image references";
  }

  for (const route of targetRoutes) {
    if (route === "/") continue; // Homepage already mapped carefully
    const row = matByRoute.get(route);
    if (!row) throw new Error(`Missing placement matrix row for ${route}`);
    const existingIds = (row.ProposedAssetId || "").split(/[;, ]+/).filter(Boolean);
    if (!existingIds.includes(id)) {
      const nextIds = [...existingIds, id];
      row.ProposedAssetId = nextIds.join(";");
      row.Status = `${nextIds.length} approved editorial reference(s) (${nextIds.join(", ")}); visual styling only, no product/material/specification claim`;
      if (row.DesktopAspectRatio === "TBD") row.DesktopAspectRatio = rec["Desktop crop"] || "2:3 source; editorial card";
      if (row.MobileAspectRatio === "TBD") row.MobileAspectRatio = rec["Mobile crop"] || "2:3 source; responsive card";
      if (row.Position === "Not applicable") row.Position = `Desktop ${rec["Focal point X"]} ${rec["Focal point Y"]}; mobile ${rec["Focal point X"]} ${rec["Focal point Y"]}`;
    }
  }
}

writeCsv(registerPath, regHeader, reg);
writeCsv(matrixPath, matHeader, mat);
console.log("Updated approved multi-route mappings across", Object.keys(approvedRouteMap).length, "approved FEI assets.");

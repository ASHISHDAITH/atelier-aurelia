import assert from "node:assert/strict";
import { readdir, readFile, rm, rmdir, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const outputRoot = path.join(root, "out");
const mediaRoot = path.join(outputRoot, "media");
const staticGiftingAliasPath = path.join(outputRoot, "collections", "gifting");
const registerPath = path.join(root, "docs/phase30/media-asset-disposition-register.csv");
const crossFilterSourcePath = path.join(root, "components/discovery/editorial-cross-filter-client.tsx");
const discoveryPageSourcePath = path.join(root, "app/discover/[dimension]/[slug]/page.tsx");
const editorialCollectionSourcePath = path.join(root, "components/catalogue/editorial-collection.tsx");

function parseCsv(source) {
  return source.trimEnd().split(/\r?\n/).map((line) => {
    const cells = [];
    let value = "";
    let quoted = false;
    for (let i = 0; i < line.length; i += 1) {
      const char = line[i];
      if (char === '"') {
        if (quoted && line[i + 1] === '"') {
          value += '"';
          i += 1;
        } else {
          quoted = !quoted;
        }
      } else if (char === "," && !quoted) {
        cells.push(value);
        value = "";
      } else {
        value += char;
      }
    }
    cells.push(value);
    return cells;
  });
}

async function collectFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collectFiles(fullPath));
    else if (entry.isFile()) files.push(fullPath);
  }
  return files;
}

async function removeEmptyDirectories(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      const child = path.join(directory, entry.name);
      await removeEmptyDirectories(child);
      if ((await readdir(child)).length === 0) await rmdir(child);
    }
  }
}

const outputStat = await stat(outputRoot).catch(() => null);
assert.ok(outputStat?.isDirectory(), "Next.js static export output directory must exist");

// Render will not redirect a URL when a matching file exists, so omit the generated alias page.
await rm(staticGiftingAliasPath, { recursive: true, force: true });

// Guard browser-driven and static editorial surfaces against rendering non-approved legacy media.
const crossFilterSource = await readFile(crossFilterSourcePath, "utf8");
assert.ok(crossFilterSource.includes("import { isClearedEditorialAsset } from \"@/lib/catalogue\";"), "Client cross-filter must import the approved-media predicate");
assert.ok(crossFilterSource.includes("filterEditorialAssets(filters).filter(isClearedEditorialAsset)"), "Client cross-filter must filter every rendered asset through the approved-media predicate");

const discoveryPageSource = await readFile(discoveryPageSourcePath, "utf8");
assert.ok(discoveryPageSource.includes("getJourneyAssets(journey).filter(isClearedEditorialAsset)"), "Discovery pages must filter legacy editorial references before rendering");

const editorialCollectionSource = await readFile(editorialCollectionSourcePath, "utf8");
assert.ok(editorialCollectionSource.includes("editorialAssets.filter((asset) => isClearedEditorialAsset(asset)"), "Editorial collection cards must filter legacy references before rendering");

const rows = parseCsv(await readFile(registerPath, "utf8"));
const headers = rows[0];
const columns = Object.fromEntries(headers.map((header, index) => [header, index]));
for (const required of ["PublicAssetPath", "Disposition", "RenderedInPublicUI"]) {
  assert.ok(columns[required] !== undefined, "Media register is missing " + required);
}

const approved = new Set();
for (const row of rows.slice(1)) {
  const publicPath = row[columns.PublicAssetPath]?.trim();
  const disposition = row[columns.Disposition]?.trim();
  const rendered = row[columns.RenderedInPublicUI]?.trim().toLowerCase();
  if (disposition === "APPROVED" && rendered === "true" && publicPath?.startsWith("/media/")) {
    approved.add(publicPath.replace(/^\/+/, ""));
  }
}
assert.equal(approved.size, 33, "Expected exactly 33 APPROVED and rendered media files; found " + approved.size);

const existingMediaFiles = await collectFiles(mediaRoot).catch(() => []);
assert.ok(existingMediaFiles.length > 0, "Static export should contain the source media directory before pruning");

// Next.js emits the two locally bundled interface fonts under /_next/static/media.
// Track their public URL suffix for HTML checks while leaving them in Next's own static asset directory.
const nextStaticMediaRoot = path.join(outputRoot, "_next", "static", "media");
const nextStaticMediaFiles = await collectFiles(nextStaticMediaRoot).catch(() => []);
const generatedFonts = new Set(
  nextStaticMediaFiles
    .filter((file) => {
      const name = path.basename(file);
      return (name.startsWith("cormorant_garamond_latin_variable-") ||
        name.startsWith("manrope_latin_variable-")) && name.endsWith(".woff2");
    })
    .map((file) => "media/" + path.basename(file))
);
assert.equal(generatedFonts.size, 2, "Expected exactly the Cormorant Garamond and Manrope local font assets under _next/static/media");
assert.ok([...generatedFonts].some((file) => file.startsWith("media/cormorant_garamond_latin_variable-")), "Cormorant Garamond font asset is missing");
assert.ok([...generatedFonts].some((file) => file.startsWith("media/manrope_latin_variable-")), "Manrope font asset is missing");
for (const relativeAllowedPath of approved) {
  const requiredFile = path.join(outputRoot, relativeAllowedPath);
  const requiredStat = await stat(requiredFile).catch(() => null);
  assert.ok(requiredStat?.isFile(), "Approved rendered image is missing from static export: " + relativeAllowedPath);
}

let removed = 0;
for (const absolutePath of existingMediaFiles) {
  const relative = path.relative(outputRoot, absolutePath).split(path.sep).join("/");
  if (!approved.has(relative) && !generatedFonts.has(relative)) {
    await rm(absolutePath, { force: true });
    removed += 1;
  }
}
await removeEmptyDirectories(mediaRoot);

const remainingMediaFiles = await collectFiles(mediaRoot);
const remainingSet = new Set(remainingMediaFiles.map((file) =>
  path.relative(outputRoot, file).split(path.sep).join("/")
));
assert.equal(remainingMediaFiles.length, 33, "Expected exactly 33 approved public image files after pruning; found " + remainingMediaFiles.length);
for (const item of approved) {
  assert.ok(remainingSet.has(item), "Approved file missing after pruning: " + item);
}
for (const item of remainingSet) {
  assert.ok(approved.has(item) || generatedFonts.has(item), "Unapproved media remains in static export: " + item);
}

const htmlFiles = (await collectFiles(outputRoot)).filter((file) => file.endsWith(".html"));
const referencedMedia = new Set();
for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  for (const match of html.matchAll(/\/media\/[^"'\\\s)<>]+/g)) {
    const value = match[0].replace(/&amp;/g, "&").split(/[?#]/, 1)[0];
    referencedMedia.add(decodeURIComponent(value).replace(/^\/+/, ""));
  }
}
for (const referenced of referencedMedia) {
  assert.ok(approved.has(referenced) || generatedFonts.has(referenced), "Rendered HTML references media outside APPROVED public allowlist or the two bundled local fonts: " + referenced);
  if (approved.has(referenced)) {
    assert.ok(remainingSet.has(referenced), "Rendered HTML references an approved image absent from static export: " + referenced);
  } else {
    const fontName = referenced.replace(/^media\//, "");
    assert.ok(nextStaticMediaFiles.some((file) => path.basename(file) === fontName), "Rendered HTML references a local font absent from _next/static/media: " + referenced);
  }
}

assert.ok(!remainingMediaFiles.some((file) => /\/originals\//.test(file)), "Original source media must never be included in public static export");
assert.ok(!remainingMediaFiles.some((file) => /\.(mp4|mov|webm)$/i.test(file)), "Unapproved source video must never be included in public static export");

console.log(JSON.stringify({
  result: "PASS",
  approvedRenderedMedia: approved.size,
  bundledLocalFonts: generatedFonts.size,
  removedUnapprovedOrUnusedFiles: removed,
  remainingPublicImageFiles: remainingMediaFiles.length,
  localFontsValidated: generatedFonts.size,
  htmlFilesChecked: htmlFiles.length,
  mediaReferencesChecked: referencedMedia.size
}, null, 2));

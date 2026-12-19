import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { collections } from "../lib/catalogue.ts";
import {
  canonicalCollectionCoverIds,
  getCanonicalCollectionCoverAsset,
  getFreeEditorialAssetsForCollection,
} from "../lib/free-editorial-media.ts";

const MIN_IMAGES_PER_CATEGORY = 15;
const ROOT = process.cwd();
const errors = [];

const report = [];
const usedCovers = new Set();

for (const collection of collections) {
  const cover = getCanonicalCollectionCoverAsset(collection.slug);
  if (!cover) {
    errors.push(`Collection "${collection.slug}" is missing a canonical cover photograph.`);
  } else {
    if (cover.publicationStatus !== "approved-editorial-use") {
      errors.push(`Collection "${collection.slug}" cover ${cover.id} is not approved-editorial-use.`);
    }
    if (cover.image.toLowerCase().endsWith(".svg")) {
      errors.push(`Collection "${collection.slug}" cover ${cover.id} must not be SVG.`);
    }
    const approvedPexelsCover =
      cover.image.startsWith("https://images.pexels.com/photos/") &&
      cover.sourcePage.startsWith("https://www.pexels.com/photo/") &&
      cover.licenseUrl === "https://www.pexels.com/license/" &&
      cover.licenseName.startsWith("Pexels License");
    if (!approvedPexelsCover) {
      const coverPath = path.join(ROOT, "public", cover.image.replace(/^\\//, ""));
      if (!existsSync(coverPath) || statSync(coverPath).size <= 0) {
        errors.push(`Collection "${collection.slug}" cover file missing on disk: ${cover.image}`);
      }
    }
    if (usedCovers.has(cover.id)) {
      errors.push(`Duplicate collection cover image ID across canonical cards: ${cover.id}`);
    }
    usedCovers.add(cover.id);
  }

  const assets = getFreeEditorialAssetsForCollection(collection.slug);
  const uniqueIds = new Set();
  const uniquePaths = new Set();

  for (const asset of assets) {
    if (asset.publicationStatus !== "approved-editorial-use") {
      errors.push(`Collection "${collection.slug}" includes non-approved asset ${asset.id}`);
    }
    if (uniqueIds.has(asset.id)) {
      errors.push(`Collection "${collection.slug}" duplicates asset ID ${asset.id}`);
    }
    if (uniquePaths.has(asset.image)) {
      errors.push(`Collection "${collection.slug}" duplicates asset file ${asset.image}`);
    }
    uniqueIds.add(asset.id);
    uniquePaths.add(asset.image);

    const filePath = path.join(ROOT, "public", asset.image.replace(/^\//, ""));
    if (!existsSync(filePath) || statSync(filePath).size <= 0) {
      errors.push(`Collection "${collection.slug}" asset missing on disk: ${asset.image}`);
    }
  }

  if (uniqueIds.size < MIN_IMAGES_PER_CATEGORY) {
    errors.push(
      `Collection "${collection.slug}" has only ${uniqueIds.size} distinct verified images (minimum ${MIN_IMAGES_PER_CATEGORY}).`
    );
  }

  report.push({
    slug: collection.slug,
    coverId: canonicalCollectionCoverIds[collection.slug] ?? cover?.id ?? "MISSING",
    distinctCount: uniqueIds.size,
  });
}

console.log("Atelier Aurelia Category Media Coverage Validation:");
for (const item of report) {
  console.log(`  - ${item.slug.padEnd(17)} cover=${item.coverId.padEnd(9)} distinct=${item.distinctCount}`);
}

if (errors.length) {
  console.error("\nCATEGORY MEDIA VALIDATION FAILED:");
  for (const err of errors) console.error(`  x ${err}`);
  process.exit(1);
}

console.log(`\nPASS: All ${collections.length} canonical categories have >= ${MIN_IMAGES_PER_CATEGORY} distinct local verified images and unique approved local or Pexels raster covers.`);

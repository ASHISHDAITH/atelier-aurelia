import { readdir } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";

const root = process.cwd();
const sourceDir = resolve(root, "public/media/open-access/met/originals");
const output = resolve(root, "docs/media-handoff/met-review-contact-sheet.jpg");
const files = (await readdir(sourceDir)).filter((name) => /^met-\d+\./i.test(name)).sort((a, b) => Number(a.match(/\d+/)?.[0]) - Number(b.match(/\d+/)?.[0]));
const columns = 5;
const cellWidth = 260;
const imageHeight = 220;
const labelHeight = 42;
const rows = Math.ceil(files.length / columns);
const composites = [];

for (const [index, filename] of files.entries()) {
  const objectId = filename.match(/\d+/)?.[0] ?? "";
  const image = await sharp(resolve(sourceDir, filename)).rotate().resize(cellWidth, imageHeight, { fit: "contain", background: "#171717" }).jpeg({ quality: 82 }).toBuffer();
  const label = Buffer.from(`<svg width="${cellWidth}" height="${labelHeight}"><rect width="100%" height="100%" fill="#171717"/><text x="12" y="28" fill="#f5efe5" font-family="Arial" font-size="18">Met object ${objectId}</text></svg>`);
  composites.push({ input: image, left: (index % columns) * cellWidth, top: Math.floor(index / columns) * (imageHeight + labelHeight) });
  composites.push({ input: label, left: (index % columns) * cellWidth, top: Math.floor(index / columns) * (imageHeight + labelHeight) + imageHeight });
}

await sharp({ create: { width: columns * cellWidth, height: rows * (imageHeight + labelHeight), channels: 3, background: "#171717" } }).composite(composites).jpeg({ quality: 88 }).toFile(output);
console.log(`Contact sheet: ${output}`);
console.log(`Unique downloaded source images: ${files.length}`);

import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";

const root = process.cwd();
const objects = JSON.parse(await readFile(resolve(root, "lib/met-heritage-data.json"), "utf8"));
const columns = 4;
const tileWidth = 480;
const imageHeight = 430;
const captionHeight = 92;
const rows = Math.ceil(objects.length / columns);
const composites = [];
for (let index = 0; index < objects.length; index += 1) {
  const object = objects[index];
  const left = (index % columns) * tileWidth;
  const top = Math.floor(index / columns) * (imageHeight + captionHeight);
  const filepath = resolve(root, "public", object.image.replace(/^\//, ""));
  const image = await sharp(filepath).resize(tileWidth - 24, imageHeight - 24, { fit: "contain", background: "#f0e9dd" }).png().toBuffer();
  const caption = Buffer.from(`<svg width="${tileWidth}" height="${captionHeight}"><rect width="100%" height="100%" fill="#211b17"/><text x="18" y="34" fill="#f0e9dd" font-size="22" font-family="Arial">${object.id} · ${escapeXml(object.title).slice(0, 36)}</text><text x="18" y="67" fill="#c8b28e" font-size="16" font-family="Arial">${escapeXml(object.objectDate || "Date not recorded").slice(0, 44)} · The Met Open Access</text></svg>`);
  composites.push({ input: image, left: left + 12, top: top + 12 });
  composites.push({ input: caption, left, top: top + imageHeight });
}
function escapeXml(value) { return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"); }
const output = resolve(root, "docs/media-handoff/open-access-heritage-contact-sheet.jpg");
await sharp({ create: { width: columns * tileWidth, height: rows * (imageHeight + captionHeight), channels: 3, background: "#f0e9dd" } }).composite(composites).jpeg({ quality: 88 }).toFile(output);
console.log(`Contact sheet: ${output}`);
console.log(`Museum-approved historical editorial images shown: ${objects.length}`);

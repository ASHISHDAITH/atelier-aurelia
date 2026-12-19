import sharp from "sharp";
import { resolve } from "node:path";

const root = process.cwd();
const entries = [
  { id: "FEI-0014", title: "HIGH JEWELLERY · RING STILL-LIFE", file: "public/media/free-editorial/optimized/fei-0014.webp" },
  { id: "FEI-0015", title: "DIAMOND · RING STILL-LIFE", file: "public/media/free-editorial/optimized/fei-0015.webp" },
  { id: "FEI-0018", title: "PEARLS · EARRING STILL-LIFE", file: "public/media/free-editorial/optimized/fei-0018.webp" },
  { id: "FEI-0022", title: "JEWELLERY · RING DISPLAY STUDY", file: "public/media/free-editorial/optimized/fei-0022.webp" },
  { id: "FEI-0023", title: "JEWELLERY · EARRING AND RING STUDY", file: "public/media/free-editorial/optimized/fei-0023.webp" },
  { id: "FEI-0026", title: "HIGH JEWELLERY · RING STUDY", file: "public/media/free-editorial/optimized/fei-0026.webp" },
  { id: "FEI-0031", title: "WEDDING · RING STILL-LIFE", file: "public/media/free-editorial/optimized/fei-0031.webp" },
  { id: "FEI-0033", title: "PEARLS · BEADED JEWELLERY STUDY", file: "public/media/free-editorial/optimized/fei-0033.webp" },
  { id: "FEI-0035", title: "SILVER · NECKLACE STILL-LIFE", file: "public/media/free-editorial/optimized/fei-0035.webp" },
  { id: "FEI-0038", title: "JEWELLERY · WARM BOTTLE STILL-LIFE", file: "public/media/free-editorial/optimized/fei-0038.webp" },
  { id: "FEI-0039", title: "WOMEN · RINGS AND FLOWERS", file: "public/media/free-editorial/optimized/fei-0039.webp" },
  { id: "FEI-0040", title: "JEWELLERY · EARRING STILL-LIFE", file: "public/media/free-editorial/optimized/fei-0040.webp" },
];
const tileWidth = 520;
const tileHeight = 700;
const imageWidth = 500;
const imageHeight = 630;
const composites = [];

for (let index = 0; index < entries.length; index += 1) {
  const entry = entries[index];
  const x = index * tileWidth + 10;
  composites.push({ input: Buffer.from(`<svg width="${imageWidth}" height="${imageHeight}"><rect width="100%" height="100%" fill="#ece7de"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="serif" font-size="28" fill="#2a211c">${entry.id}</text></svg>`), left: x, top: 52 });
  composites.push({ input: Buffer.from(`<svg width="${imageWidth}" height="42"><rect width="100%" height="100%" fill="#201a17"/><text x="14" y="27" font-family="Arial, sans-serif" font-size="12" letter-spacing="1.2" fill="#f4efe6">${entry.title}</text></svg>`), left: x, top: 10 });
  const image = await sharp(resolve(root, entry.file)).resize({ width: imageWidth, height: imageHeight, fit: "contain", background: "#ece7de" }).toBuffer();
  composites.push({ input: image, left: x, top: 52 });
}

const output = resolve(root, "docs/media-handoff/phase18f9-contemporary-approved-contact-sheet.jpg");
await sharp({ create: { width: tileWidth * entries.length, height: tileHeight, channels: 3, background: "#201a17" } }).composite(composites).jpeg({ quality: 90, mozjpeg: true }).toFile(output);
console.log(`Created ${output} from ${entries.length} approved local editorial image derivatives.`);

import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { dirname } from "node:path";

const jobs = [
  ["public/media/free-editorial/originals/pexels-16794265-original.jpeg", "public/media/free-editorial/optimized/fei-0001.webp"],
  ["public/media/free-editorial/originals/pexels-17261921-original.jpeg", "public/media/free-editorial/optimized/fei-0010.webp"],
  ["public/media/free-editorial/originals/pexels-8100402-original.jpeg", "public/media/free-editorial/optimized/fei-0011.webp"],
  ["public/media/free-editorial/originals/pexels-12194336-original.jpeg", "public/media/free-editorial/optimized/fei-0012.webp"],
  ["public/media/free-editorial/originals/pexels-10330851-original.jpeg", "public/media/free-editorial/optimized/fei-0013.webp"],
  ["public/media/free-editorial/originals/pexels-5009521-original.jpeg", "public/media/free-editorial/optimized/fei-0031.webp"],
  ["public/media/free-editorial/originals/pexels-7743086-original.jpeg", "public/media/free-editorial/optimized/fei-0033.webp"],
  ["public/media/free-editorial/originals/pexels-20518707-original.jpeg", "public/media/free-editorial/optimized/fei-0035.webp"],
  ["public/media/free-editorial/originals/pexels-12320899-original.jpeg", "public/media/free-editorial/optimized/fei-0038.webp"],
  ["public/media/free-editorial/originals/pexels-12585699-original.jpeg", "public/media/free-editorial/optimized/fei-0039.webp"],
  ["public/media/free-editorial/originals/pexels-7258926-original.png", "public/media/free-editorial/optimized/fei-0040.webp"],
  ["public/media/free-editorial/originals/pexels-9429458-original.jpeg", "public/media/free-editorial/optimized/fei-0041.webp", { left: 496, top: 744, width: 3968, height: 5952 }],
];
const selectedAssetId = process.argv[2];
if (selectedAssetId && !/^FEI-\d{4}$/.test(selectedAssetId)) throw new Error("Usage: node optimize-free-editorial.mjs [FEI-####]");
const selectedJobs = jobs.filter(([, output]) => !selectedAssetId || output.toLowerCase().endsWith(`/${selectedAssetId.toLowerCase()}.webp`));
if (!selectedJobs.length) throw new Error(`No optimization job found for ${selectedAssetId}`);

for (const [input, output, crop] of selectedJobs) {
  await mkdir(dirname(output), { recursive: true });
  let pipeline = sharp(input).rotate();
  if (crop) pipeline = pipeline.extract(crop);
  await pipeline
    .resize({ width: 2200, height: 2600, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 86, effort: 5 })
    .toFile(output);

  console.log(`${input} -> ${output}`);
}

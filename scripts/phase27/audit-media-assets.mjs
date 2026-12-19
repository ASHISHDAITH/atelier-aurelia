import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, resolve } from "node:path";

const root = process.cwd();

function collectSourceFiles(dirs) {
  const out = [];
  for (const dir of dirs) {
    const abs = resolve(root, dir);
    if (!existsSync(abs)) continue;
    const walk = (d) => {
      for (const entry of readdirSync(d, { withFileTypes: true })) {
        const full = join(d, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(tsx?|mjs|css)$/.test(entry.name) && !entry.name.includes(".test.")) out.push(full);
      }
    };
    walk(abs);
  }
  return out;
}

const sourceFiles = collectSourceFiles(["app", "components", "lib"]);
const mediaRefs = new Set();
const remoteAssetRefs = [];

const mediaPattern = /(["'`])(\/media\/[^"'`\s)]+)\1/g;
const remoteSrcPattern = /https?:\/\/[^"'`\s)]+\.(?:jpg|jpeg|png|webp|avif|svg|mp4|woff2)/gi;

for (const file of sourceFiles) {
  const txt = readFileSync(file, "utf8");
  for (const match of txt.matchAll(mediaPattern)) {
    mediaRefs.add(match[2]);
  }
  for (const match of txt.matchAll(remoteSrcPattern)) {
    // Wikimedia /wiki/File:*.jpg pages are HTML attribution sourcePage URLs, not rendered image/media fetches
    if (match[0].includes("commons.wikimedia.org/wiki/File:")) continue;
    remoteAssetRefs.push({ file: file.replace(root + "\\", ""), url: match[0] });
  }
}

const missingRefs = [];
const validRefs = [];
for (const ref of [...mediaRefs].sort()) {
  const diskPath = resolve(root, "public", ref.slice(1));
  if (!existsSync(diskPath)) {
    missingRefs.push(ref);
  } else {
    const st = statSync(diskPath);
    const ext = extname(diskPath).toLowerCase();
    validRefs.push({ path: ref, bytes: st.size, ext });
    if (st.size === 0) missingRefs.push(`${ref} (0 bytes)`);
  }
}

// Check fonts
const fontFiles = ["app/fonts/cormorant-garamond-latin-variable.woff2", "app/fonts/manrope-latin-variable.woff2"].map((rel) => {
  const full = resolve(root, rel);
  return { path: rel, exists: existsSync(full), bytes: existsSync(full) ? statSync(full).size : 0 };
});

// Verify C:\jwellery\photo untouched count = 98
const masterDir = "C:\\jwellery\\photo";
const masterCount = existsSync(masterDir) ? readdirSync(masterDir).length : 0;

const largestReferenced = [...validRefs].sort((a, b) => b.bytes - a.bytes).slice(0, 12);

console.log(JSON.stringify({
  totalReferencedLocalMedia: validRefs.length,
  missingOrZeroByteRefs: missingRefs,
  remoteAssetRefs,
  fontFiles,
  masterPhotoCount: masterCount,
  largestReferenced,
}, null, 2));

if (missingRefs.length > 0 || remoteAssetRefs.length > 0 || fontFiles.some((f) => !f.exists || f.bytes === 0)) {
  process.exit(1);
}

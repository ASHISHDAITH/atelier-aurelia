import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { resolve } from "node:path";

const root = process.cwd();
const registerPath = resolve(root, "docs/media-handoff/free-editorial-image-register.csv");
const matrixPath = resolve(root, "docs/media-handoff/free-editorial-image-placement-matrix.csv");
const args = process.argv.slice(2);
if (args.some((argument) => argument !== "--dry-run")) throw new Error("Usage: node register-phase18f9-acquired-images.mjs [--dry-run]");
const dryRun = args.includes("--dry-run");

function parseCsv(text) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (quoted && character === '"' && text[index + 1] === '"') { value += '"'; index += 1; }
    else if (character === '"') quoted = !quoted;
    else if (character === "," && !quoted) { row.push(value); value = ""; }
    else if ((character === "\n" || character === "\r") && !quoted) {
      if (character === "\r" && text[index + 1] === "\n") index += 1;
      row.push(value);
      value = "";
      if (row.some((cell) => cell.trim())) rows.push(row);
      row = [];
    } else value += character;
  }
  if (value.length || row.length) { row.push(value); rows.push(row); }
  const [header, ...body] = rows;
  return { header, records: body.map((cells) => Object.fromEntries(header.map((key, index) => [key.trim(), (cells[index] ?? "").trim()]))) };
}

const csvCell = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
const gcd = (left, right) => right === 0 ? left : gcd(right, left % right);
const aspectRatio = (dimensions) => {
  const [width, height] = dimensions.split("x").map(Number);
  const divisor = gcd(width, height);
  return `${width / divisor}:${height / divisor}`;
};
function writeCsv(path, header, records) {
  const rows = [header, ...records.map((record) => header.map((field) => record[field] ?? ""))];
  writeFileSync(path, `${rows.map((row) => row.map(csvCell).join(",")).join("\n")}\n`);
}

const { header: registerHeader, records: register } = parseCsv(readFileSync(registerPath, "utf8"));
const { header: matrixHeader, records: matrix } = parseCsv(readFileSync(matrixPath, "utf8"));
function assertUnique(records, key, label) {
  const seen = new Set();
  for (const record of records) {
    const value = record[key];
    if (!value) continue;
    if (seen.has(value)) throw new Error(`Duplicate ${label}: ${value}`);
    seen.add(value);
  }
}
assertUnique(register, "Asset ID", "asset ID in image register");
assertUnique(register, "Image filename", "filename in image register");
assertUnique(register, "Original source-page URL", "source page in image register");
assertUnique(register, "Original platform asset ID", "platform asset ID in image register");
assertUnique(matrix, "Route", "route in placement matrix");
const byId = new Map(register.map((record) => [record["Asset ID"], record]));
const effectiveApprovals = new Map();
const officialLicense = "https://www.pexels.com/license/";
const assets = [
  {
    id: "FEI-0014", sourceId: "30541177", source: "https://www.pexels.com/photo/elegant-gold-and-diamond-rings-on-textured-surface-30541177/",
    download: "https://images.pexels.com/photos/30541177/pexels-photo-30541177.jpeg?cs=srgb&dl=pexels-janakukebal-30541177.jpg&fm=jpg",
    contributor: "Jana Kukebal", filename: "pexels-30541177-original.jpeg", dimensions: "4016x6016",
    expectedHash: "73A78110873942D4AAC5C4C315EE653A85BB911FC65B7BF3F22592DAB7D963A3",
    output: "/media/free-editorial/optimized/fei-0014.webp", outputDimensions: "1602x2400", focusX: "50%", focusY: "78%",
    category: "Ring still-life", classification: "Engagement / wedding visual direction only",
    alt: "Two sculptural rings with bright faceted stones arranged on a softly lit surface",
    approval: "APPROVED FOR EDITORIAL USE — Pexels photo page marked Free; official Free download link used; no person, brand, logo or watermark observed; no product identity, stone identity, material specification or endorsement is claimed.",
    screening: "Visual screening: PASS. Product-only still life; no identifiable person, visible brand, logo, watermark or specifically recognizable protected design observed. No specific third-party issue identified for this editorial use. Depicted jewellery is not represented as Atelier Aurelia inventory.",
    attribution: "Pexels does not require attribution for this use; contributor and source are retained in this register.",
    placements: [{ route: "/collections/high-jewellery", page: "High Jewellery", slot: "Collection hero image", section: "Hero image", category: "Ring still-life", subject: "Two sculptural rings with bright faceted stones; visual description only, no verified product or gemstone identity", aspect: "2:3 source; wide desktop hero", mobileAspect: "2:3 source; portrait mobile hero", position: "Desktop 50% 78%; mobile 50% 76%" }],
  },
  {
    id: "FEI-0015", sourceId: "30541174", source: "https://www.pexels.com/photo/elegant-gold-and-diamond-ring-close-up-30541174/",
    download: "https://images.pexels.com/photos/30541174/pexels-photo-30541174.jpeg?cs=srgb&dl=pexels-janakukebal-30541174.jpg&fm=jpg",
    contributor: "Jana Kukebal", filename: "pexels-30541174-original.jpeg", dimensions: "4869x3250",
    expectedHash: "62950FC033A97BA8FA6244C4FB5A6CFD4B7DDD7BA3817F98E7BB15C7A7823934",
    output: "/media/free-editorial/optimized/fei-0015.webp", outputDimensions: "2200x1468", focusX: "53%", focusY: "58%",
    category: "Ring still-life", classification: "Diamond / engagement visual direction only; no gemstone or product fact",
    alt: "Two sculptural rings with bright faceted stones on a reflective pale surface",
    approval: "APPROVED FOR EDITORIAL USE — Pexels photo page marked Free; official Free download link used; no person, brand, logo or watermark observed; no product identity, stone identity, material specification or endorsement is claimed.",
    screening: "Visual screening: PASS. Product-only still life; no identifiable person, visible brand, logo, watermark or specifically recognizable protected design observed. No specific third-party issue identified for this editorial use. Depicted jewellery is not represented as Atelier Aurelia inventory.",
    attribution: "Pexels does not require attribution for this use; contributor and source are retained in this register.",
    placements: [{ route: "/collections/diamond", page: "Diamond", slot: "Collection cover", section: "Collection cover / editorial reference", category: "Ring still-life", subject: "Two sculptural rings with bright faceted stones; visual description only, no verified product or gemstone identity", aspect: "4869x3250 source; wide cover", mobileAspect: "4869x3250 source; responsive portrait crop", position: "Desktop 53% 58%; mobile 53% 58%" }],
  },
  {
    id: "FEI-0016", sourceId: "16031574", source: "https://www.pexels.com/photo/precious-jewellery-on-hand-16031574/",
    download: "https://images.pexels.com/photos/16031574/pexels-photo-16031574.jpeg?cs=srgb&dl=pexels-jacob-halter-435448156-16031574.jpg&fm=jpg",
    contributor: "Jacob Halter", filename: "pexels-16031574-original.jpeg", dimensions: "4000x6000",
    expectedHash: "DDEE0A0C2EBB4FFFE56CFF7F50DC5BEEAB8251412E3E24D3760FC970CCDB10C7",
    output: "None", outputDimensions: "None", focusX: "None", focusY: "None",
    category: "Jewellery on hand", classification: "Unassigned",
    alt: "Not used",
    approval: "REJECT — visual subject is too soft and cropped for a useful jewellery editorial placement.",
    screening: "Visual screening: FAIL for quality. A hand is visible and the jewellery detail sits at the cropped lower edge without sufficient sharpness; rejected before publication.",
    attribution: "Pexels page retained for audit; no publication use.", placements: [],
  },
  {
    id: "FEI-0017", sourceId: "38893414", source: "https://www.pexels.com/photo/elegant-pearl-earrings-on-wooden-surface-38893414/",
    download: "https://images.pexels.com/photos/38893414/pexels-photo-38893414.jpeg?cs=srgb&dl=pexels-rebornfilmes-38893414.jpg&fm=jpg",
    contributor: "Alexander Mass", filename: "pexels-38893414-original.jpeg", dimensions: "4000x6000",
    expectedHash: "8AEEF64235BF68D90B9FD521B215E0F0F0DC8F9444036EDF66EBEBB8FB4A42EC",
    output: "None", outputDimensions: "None", focusX: "None", focusY: "None",
    category: "Pearl-like jewellery still-life", classification: "Unassigned",
    alt: "Not used",
    approval: "REJECT — visible printed lettering / mark on the display at left; do not publish without clearance.",
    screening: "Visual screening: FAIL for a specific rights issue. Readable printed lettering / mark is part of the displayed composition at the left edge; source and mark owner are not established.",
    attribution: "Pexels page retained for audit; no publication use.", placements: [],
  },
  {
    id: "FEI-0018", sourceId: "10556221", source: "https://www.pexels.com/photo/pearl-earring-on-black-10556221/",
    download: "https://images.pexels.com/photos/10556221/pexels-photo-10556221.jpeg?cs=srgb&dl=pexels-hashtag-melvin-1163687-10556221.jpg&fm=jpg",
    contributor: "Hashtag Melvin", filename: "pexels-10556221-original.jpeg", dimensions: "3456x5184",
    expectedHash: "5EF678DEFEED5D2085ABE2FE88EC2C47E5951435DDCB86172093B60D716DBDD8",
    output: "/media/free-editorial/optimized/fei-0018.webp", outputDimensions: "1600x2400", focusX: "62%", focusY: "65%",
    category: "Earring still-life; pale round forms visually resemble pearls",
    classification: "Pearls visual study only; no material identification claim",
    alt: "Pale round earrings arranged against a dark background",
    approval: "APPROVED FOR EDITORIAL USE — Pexels photo page marked Free; official Free download link used; no person, brand, logo or watermark observed; appearance only, no material specification or product identity is claimed.",
    screening: "Visual screening: PASS. Product-only still life; no identifiable person, visible brand, logo, watermark or specifically recognizable protected design observed. No specific third-party issue identified for this editorial use. Pearl identity is not claimed.",
    attribution: "Pexels does not require attribution for this use; contributor and source are retained in this register.",
    placements: [{ route: "/collections/pearls", page: "Pearls", slot: "Collection cover", section: "Collection cover / editorial reference", category: "Earring still-life", subject: "Pale round earrings on dark ground; appearance only, no verified pearl or product identity", aspect: "2:3 source; responsive cover", mobileAspect: "2:3 source; portrait cover", position: "Desktop 62% 65%; mobile 62% 65%" }],
  },
  {
    id: "FEI-0019", sourceId: "30541187", source: "https://www.pexels.com/photo/elegant-gold-and-diamond-rings-in-minimalist-setting-30541187/",
    download: "https://images.pexels.com/photos/30541187/pexels-photo-30541187.jpeg?cs=srgb&dl=pexels-janakukebal-30541187.jpg&fm=jpg",
    contributor: "Jana Kukebal", filename: "pexels-30541187-original.jpeg", dimensions: "3130x4688",
    expectedHash: "CCF5319C14C8894841CE4C24E4FB90763A8979B6E762F2A3E24FB25788F4390E",
    output: "None", outputDimensions: "None", focusX: "None", focusY: "None",
    category: "Ring still-life", classification: "Unassigned",
    alt: "Not used",
    approval: "REJECT — rings sit at the lower edge and the remaining composition is mostly empty; not a useful editorial cover or gallery image.",
    screening: "Visual screening: FAIL for composition. No specific third-party issue identified; rejected because the jewellery is too low and small for the intended image placements.",
    attribution: "Pexels page retained for audit; no publication use.", placements: [],
  },
  {
    id: "FEI-0020", sourceId: "30541178", source: "https://www.pexels.com/photo/elegant-gold-and-diamond-ring-on-display-30541178/",
    download: "https://images.pexels.com/photos/30541178/pexels-photo-30541178.jpeg?cs=srgb&dl=pexels-janakukebal-30541178.jpg&fm=jpg",
    contributor: "Jana Kukebal", filename: "pexels-30541178-original.jpeg", dimensions: "3564x5339",
    expectedHash: "E6097EEE2CD83D970A98C9B426C5C42F5E5632098217D348114A03A89523576F",
    output: "None", outputDimensions: "None", focusX: "None", focusY: "None",
    category: "Ring still-life", classification: "Unassigned",
    alt: "Not used",
    approval: "REJECT — the ring is too small and low in the image for the intended placements; mostly empty background.",
    screening: "Visual screening: FAIL for composition. No specific third-party issue identified; the subject scale and placement are not useful for this editorial layout.",
    attribution: "Pexels page retained for audit; no publication use.", placements: [],
  },
  {
    id: "FEI-0021", sourceId: "37131330", source: "https://www.pexels.com/photo/minimalist-still-life-with-crystal-and-ring-37131330/",
    download: "https://images.pexels.com/photos/37131330/pexels-photo-37131330.jpeg?cs=srgb&dl=pexels-adriana-ramos-826927925-37131330.jpg&fm=jpg",
    contributor: "adriana ramos", filename: "pexels-37131330-original.jpeg", dimensions: "1820x2730",
    expectedHash: "02035AE63E589FDD4B4E8DB9137DF4F9D146E1093E33B3D8C0E7B75CF3F295F8",
    output: "None", outputDimensions: "None", focusX: "None", focusY: "None",
    category: "Ring and crystal still-life", classification: "Unassigned",
    alt: "Not used",
    approval: "REJECT — the jewellery is out of focus and readable printed package lettering is visible at the right edge.",
    screening: "Visual screening: FAIL. The ring detail is visibly out of focus, and readable printed lettering is visible on the wooden package at the right edge; the mark owner is not identified. No publication use.",
    attribution: "Pexels page retained for audit; no publication use.", placements: [],
  },
  {
    id: "FEI-0022", sourceId: "36597044", source: "https://www.pexels.com/photo/elegant-display-of-various-rings-in-jewelry-box-36597044/",
    download: "https://images.pexels.com/photos/36597044/pexels-photo-36597044.jpeg?cs=srgb&dl=pexels-jonathanborba-36597044.jpg&fm=jpg",
    contributor: "Jonathan Borba", filename: "pexels-36597044-original.jpeg", dimensions: "3167x4748",
    expectedHash: "853DA3C4C44682A1B868BD536ADB509D013F7261CB08E714E2A0674F4EB81F35",
    output: "/media/free-editorial/optimized/fei-0022.webp", outputDimensions: "1600x2399", focusX: "51%", focusY: "41%",
    category: "Assorted ring still-life", classification: "Jewellery visual study; no product or material specification claim",
    alt: "An assortment of rings displayed in a divided jewellery tray",
    approval: "APPROVED FOR EDITORIAL USE — Pexels photo page marked Free; official Free download link used; no identifiable person, brand, logo or watermark observed; product identity, material, gemstone, availability and endorsement are not claimed.",
    screening: "Visual screening: PASS. Jewellery-only display image; no identifiable person, visible brand, logo, watermark or specifically recognizable protected design observed. No specific third-party issue identified for this editorial use. Depicted jewellery is not represented as Atelier Aurelia inventory.",
    attribution: "Pexels does not require attribution for this use; contributor and source are retained in this register.",
    placements: [{ route: "/collections/jewellery", page: "Jewellery", slot: "Collection cover", section: "Collection cover / editorial reference", category: "Assorted ring still-life", subject: "An assortment of rings in a divided display tray; visual description only, no product, material or gemstone identity claim", aspect: "2:3 source; responsive cover", mobileAspect: "2:3 source; portrait cover", position: "Desktop 51% 41%; mobile 51% 41%" }],
  },
  {
    id: "FEI-0023", sourceId: "9430468", source: "https://www.pexels.com/photo/close-up-shot-of-silver-jewelries-9430468/",
    download: "https://images.pexels.com/photos/9430468/pexels-photo-9430468.jpeg?cs=srgb&dl=pexels-cottonbro-9430468.jpg&fm=jpg",
    contributor: "cottonbro studio", filename: "pexels-9430468-original.jpeg", dimensions: "5792x8688",
    expectedHash: "A91E4D31655B9821A673C9D88F799D52623535EA357D9478B2D516A5092448AD",
    output: "/media/free-editorial/optimized/fei-0023.webp", outputDimensions: "1600x2400", focusX: "50%", focusY: "52%",
    category: "Earrings and rings still-life", classification: "Jewellery visual study only; no material, product, inventory or endorsement claim",
    alt: "Earrings and rings arranged on sculptural stone display forms",
    approval: "APPROVED FOR EDITORIAL USE — Pexels page marked Free and official Free download used; jewellery is clearly visible in a sharp still-life; no person, visible brand, logo or watermark observed; no product or material identity is claimed.",
    screening: "Visual screening: PASS. The original shows clearly visible earrings and rings arranged on unbranded sculptural display forms. No identifiable person, visible trademark, logo or watermark observed; no specific third-party-rights concern identified for this use.",
    attribution: "Pexels does not require attribution for this use; contributor and source are retained in this register.",
    placements: [{ route: "/collections/jewellery", page: "Jewellery", slot: "Additional editorial image reference", section: "Editorial image references", category: "Earrings and rings still-life", subject: "Earrings and rings on sculptural stone forms; visual description only, no product or material identity claim", aspect: "2:3 source; portrait reference", mobileAspect: "2:3 source; portrait reference", position: "Desktop 50% 52%; mobile 50% 52%" }],
  },
  {
    id: "FEI-0024", sourceId: "2732096", source: "https://www.pexels.com/photo/silver-colored-ring-on-black-panel-2732096/",
    download: "https://images.pexels.com/photos/2732096/pexels-photo-2732096.jpeg?cs=srgb&dl=pexels-ayush-phillip-1415203-2732096.jpg&fm=jpg",
    contributor: "Ayush Phillip", filename: "pexels-2732096-original.jpeg", dimensions: "2624x3936",
    expectedHash: "B1FFDEE4EA6910C25D98FE0E4BA0690B8715A3B2C3B59DF037C6FCCDEA10344C",
    output: "None", outputDimensions: "None", focusX: "None", focusY: "None",
    category: "Ring still-life", classification: "Unassigned",
    alt: "Not used",
    approval: "REJECT — the ring is tiny and clipped at the lower edge against a large empty black background; weak framing for the intended editorial placements.",
    screening: "Visual screening: FAIL for composition. The ring occupies very little of the frame and is cut off at the lower edge; most of the photograph is empty dark background. No specific brand, mark or third-party-rights issue observed.",
    attribution: "Pexels page retained for audit; no publication use.",
    placements: [],
  },
  {
    id: "FEI-0025", sourceId: "19525059", source: "https://www.pexels.com/photo/gold-ring-with-diamond-in-a-box-19525059/",
    download: "https://images.pexels.com/photos/19525059/pexels-photo-19525059.jpeg?cs=srgb&dl=pexels-sinarz97-19525059.jpg&fm=jpg",
    contributor: "Sina Rezakhani", filename: "pexels-19525059-original.jpeg", dimensions: "4160x6240",
    expectedHash: "523D3828FDFD991FBDFA4A6042F2D3D5706762162AFA0E43BB079D948510B3A6",
    output: "None", outputDimensions: "None", focusX: "None", focusY: "None",
    category: "Ring in jewellery box still-life", classification: "Unassigned",
    alt: "Not used",
    approval: "REJECT — a printed jewellery/display label is clearly visible on the open box; its mark owner is not established, so do not publish.",
    screening: "Visual screening: FAIL for a specific visible-mark concern. A printed label with lettering and graphic marks is visible on the open box immediately beside the ring; the mark owner is not established. No publication use.",
    attribution: "Pexels page retained for audit; no publication use.",
    placements: [],
    restoreRouteWhenRejected: {
      Route: "/collections/gifts",
      Page: "Gifts",
      Section: "Collection cover / editorial reference",
      ImageSlot: "Cover",
      ProposedAssetId: "",
      IntendedAudience: "Editorial only",
      Occasion: "Not inferred",
      Category: "Collection visual study",
      VisualSubject: "No safe source-verified image selected",
      Treatment: "Responsive local image with per-asset focal points",
      DesktopAspectRatio: "TBD",
      MobileAspectRatio: "TBD",
      Position: "Not applicable",
      Status: "Unmapped: no suitable approved candidate; retain existing art or empty state",
    },
  },
  {
    id: "FEI-0026", sourceId: "2849742", source: "https://www.pexels.com/photo/close-up-photo-of-ring-2849742/",
    download: "https://images.pexels.com/photos/2849742/pexels-photo-2849742.jpeg?cs=srgb&dl=pexels-danielle-de-angelis-1477621-2849742.jpg&fm=jpg",
    contributor: "Danielle De Angelis", filename: "pexels-2849742-original.jpeg", dimensions: "4016x6016",
    expectedHash: "9FA7EEC0091539804FFCDAA4BBB77933DC8502669628A37A2BEEFD6658272056",
    output: "/media/free-editorial/optimized/fei-0026.webp", outputDimensions: "1600x2400", focusX: "50%", focusY: "55%",
    category: "Ring still-life on a pale surface",
    classification: "High-jewellery visual study only; no stone, product, suitability or availability claim",
    alt: "A ring arranged on a pale surface with softly lit points in the background",
    approval: "APPROVED FOR EDITORIAL USE — Pexels page marked Free and official Free download used; ring detail is clearly visible; no person, visible brand, logo or watermark observed; no product or stone identity is claimed.",
    screening: "Visual screening: PASS. The ring is clearly visible on a pale surface with a softly lit background. No identifiable person, visible trademark, logo or watermark observed; no specific third-party-rights concern identified for this use.",
    attribution: "Pexels does not require attribution for this use; contributor and source are retained in this register.",
    placements: [{ route: "/collections/high-jewellery", page: "High Jewellery", slot: "Additional editorial image reference", section: "Editorial image references", category: "Ring still-life", subject: "A ring on a pale surface; visual description only, no product, stone or material identity claim", aspect: "2:3 source; portrait reference", mobileAspect: "2:3 source; portrait reference", position: "Desktop 50% 55%; mobile 50% 55%" }],
  },
  {
    id: "FEI-0027", sourceId: "10526289", source: "https://www.pexels.com/photo/assorted-jewelries-on-the-table-10526289/",
    download: "https://images.pexels.com/photos/10526289/pexels-photo-10526289.jpeg?cs=srgb&dl=pexels-mavluda-tashbaeva-133603941-10526289.jpg&fm=jpg",
    contributor: "Mavluda Tashbaeva", filename: "pexels-10526289-original.jpeg", dimensions: "5760x3840",
    expectedHash: "4192F688D6EF1E49D439A52DAF1116A6B1C2E2DA22872C04914AFAA409CC995A",
    output: "None", outputDimensions: "None", focusX: "None", focusY: "None",
    category: "Assorted jewellery still-life", classification: "Unassigned",
    alt: "Not used",
    approval: "REJECT — the arrangement is visually soft and cluttered, with insufficiently defined jewellery subjects for the intended editorial placements.",
    screening: "Visual screening: FAIL for image quality and composition. The jewellery arrangement is soft and cluttered, and the objects do not read clearly at the intended display sizes. No specific brand or mark concern observed.",
    attribution: "Pexels page retained for audit; no publication use.",
    placements: [],
  },
  {
    id: "FEI-0028", sourceId: "35662335", source: "https://www.pexels.com/photo/captivating-jewelry-display-on-cactus-plant-35662335/",
    download: "https://images.pexels.com/photos/35662335/pexels-photo-35662335.jpeg?cs=srgb&dl=pexels-steph-quernemoen-1753277641-35662335.jpg&fm=jpg",
    contributor: "Steph Quernemoen", filename: "pexels-35662335-original.jpeg", dimensions: "3648x5472",
    expectedHash: "4AC0563B2C899E73C4883CE09077480E5901DDFEF75C15BF400DFB477E4292DE",
    output: "None", outputDimensions: "None", focusX: "None", focusY: "None",
    category: "Illustrated pendant still-life", classification: "Unassigned",
    alt: "Not used",
    approval: "HOLD — the pendant has a visible illustrated/printed motif; the underlying artwork or design rights are not established.",
    screening: "Visual screening: HOLD for a specific depicted-design question. The central pendant visibly contains an illustrated/printed motif, not a generic unmarked jewellery surface; rights in that depicted artwork/design have not been established. This is not a hold based only on hypothetical risk to generic jewellery.",
    attribution: "Pexels page retained for audit; no publication use while held.",
    placements: [],
  },
  {
    id: "FEI-0029", sourceId: "34010218", source: "https://www.pexels.com/photo/elegant-blue-earrings-on-velvet-display-box-34010218/",
    download: "https://images.pexels.com/photos/34010218/pexels-photo-34010218.jpeg?cs=srgb&dl=pexels-tahir-34010218.jpg&fm=jpg",
    contributor: "Tahir Xəlfəquliyev", filename: "pexels-34010218-original.jpeg", dimensions: "6000x4000",
    expectedHash: "02DD4371B49A95753D0918602F0BC45CA83F23B88266BE83E4FA6549DF73D8B9",
    output: "None", outputDimensions: "None", focusX: "None", focusY: "None",
    category: "Earring still-life", classification: "Unassigned",
    alt: "Not used",
    approval: "REJECT — the earrings sit low in the frame and are partly cropped, leaving substantial unused space.",
    screening: "Visual screening: FAIL for framing. The earrings are placed at the lower edge and partly cropped, while a large area of the photograph is empty; this is unsuitable for the intended editorial placements. No specific brand or mark concern observed.",
    attribution: "Pexels page retained for audit; no publication use.",
    placements: [],
  },
  {
    id: "FEI-0030", sourceId: "4405172", source: "https://www.pexels.com/photo/red-jewelry-box-with-decorative-necklace-in-shop-4405172/",
    download: "https://images.pexels.com/photos/4405172/pexels-photo-4405172.jpeg?cs=srgb&dl=pexels-automnenoble-4405172.jpg&fm=jpg",
    contributor: "George Shervashidze", filename: "pexels-4405172-original.jpeg", dimensions: "3368x6000",
    expectedHash: "19420D401C5C11F50EC51CBA3F469F0605ABBA8BA280F463778BBDDCCD2E747C",
    output: "None", outputDimensions: "None", focusX: "None", focusY: "None",
    category: "Necklace and jewellery-box still-life", classification: "Unassigned",
    alt: "Not used",
    approval: "REJECT — the close crop and soft jewellery detail leave the red box dominating the composition.",
    screening: "Visual screening: FAIL for image quality and composition. The jewellery is extremely close-cropped and soft, while the red box dominates the frame; no clear usable jewellery view remains. No specific brand or mark concern observed.",
    attribution: "Pexels page retained for audit; no publication use.",
    placements: [],
  },
  {
    id: "FEI-0031", sourceId: "5009521", source: "https://www.pexels.com/photo/close-up-of-wedding-rings-5009521/",
    download: "https://images.pexels.com/photos/5009521/pexels-photo-5009521.jpeg?cs=srgb&dl=pexels-rex-joshua-alarcon-america-1215956-5009521.jpg&fm=jpg",
    contributor: "Rex Joshua Alarcon America", filename: "pexels-5009521-original.jpeg", dimensions: "6000x3376",
    expectedHash: "F452044EDDE8794ADC22DE241EF0E78BB3399E24672502D1AB536F4C53D07647",
    output: "/media/free-editorial/optimized/fei-0031.webp", outputDimensions: "2200x1238", focusX: "50%", focusY: "50%",
    category: "Wedding-ring still-life",
    classification: "Wedding / engagement visual direction only; no event, relationship, product or material claim",
    alt: "Two wedding rings resting together on a warm textured surface",
    approval: "APPROVED FOR EDITORIAL USE — Pexels photo page marked Free; official Free download link used; rings are clear and unbranded, with no person, logo or watermark observed; no product identity or material specification is claimed.",
    screening: "Visual screening: PASS. The original shows a clear wedding-ring still-life; no person, visible brand, logo, watermark or specific third-party mark observed. No specific third-party-rights concern identified for this editorial use. The depicted rings are not represented as Atelier Aurelia inventory.",
    attribution: "Pexels does not require attribution for this use; contributor and source are retained in this register.",
    placements: [{ route: "/collections/high-jewellery", page: "High Jewellery", slot: "Additional editorial image reference", section: "Editorial image references", category: "Wedding-ring still-life", subject: "Two rings on a warm textured surface; wedding/engagement visual direction only, no product or material identity claim", aspect: "16:9 source; landscape reference", mobileAspect: "16:9 source; responsive landscape reference", position: "Desktop 50% 50%; mobile 50% 50%" }],
  },
  {
    id: "FEI-0032", sourceId: "6716444", source: "https://www.pexels.com/photo/set-of-silver-jewelries-with-diamonds-and-gems-6716444/",
    download: "https://images.pexels.com/photos/6716444/pexels-photo-6716444.jpeg?cs=srgb&dl=pexels-the-glorious-studio-3584518-6716444.jpg&fm=jpg",
    contributor: "The Glorious Studio", filename: "pexels-6716444-original.jpeg", dimensions: "4299x4299",
    expectedHash: "6B11B36182DFC791CC032E1F3883F7BB5F716830803EEBE9694F53586076EA0F",
    output: "None", outputDimensions: "None", focusX: "None", focusY: "None",
    category: "Jewellery still-life", classification: "Unassigned",
    alt: "Not used",
    approval: "REJECT — a small merchandise hang tag is attached to the jewellery; its visible marking and owner cannot be established, and the jewellery is small in the square frame.",
    screening: "Visual screening: FAIL. The original contains a pale rectangular hang tag attached to the jewellery; the marking and its owner are not established. The jewellery also occupies only a small portion of the square composition. No publication use.",
    attribution: "Pexels page retained for audit; no publication use.",
    placements: [],
  },
  {
    id: "FEI-0033", sourceId: "7743086", source: "https://www.pexels.com/photo/pearl-jewellery-and-flowers-lying-on-fabric-7743086/",
    download: "https://images.pexels.com/photos/7743086/pexels-photo-7743086.jpeg?cs=srgb&dl=pexels-laarkstudio-7743086.jpg&fm=jpg",
    contributor: "Karen Laårk Boshoff", filename: "pexels-7743086-original.jpeg", dimensions: "2848x4272",
    expectedHash: "BE75C6E26E4A146A7FDC33B74EFA8B09E500942DFD7D3897DB4958F23C35C1FE",
    output: "/media/free-editorial/optimized/fei-0033.webp", outputDimensions: "1733x2600", focusX: "52%", focusY: "59%",
    category: "Beaded jewellery still-life",
    classification: "Pearls visual study only; appearance and styling reference, no verified material, product or inventory claim",
    alt: "Beaded jewellery arranged with purple flowers on textured fabric",
    approval: "APPROVED FOR EDITORIAL USE — the Pexels photo page is marked Free and its official Free download was verified against the original bytes; clear still-life with no visible person, brand, logo or watermark.",
    screening: "Visual screening: PASS. The original clearly shows beaded jewellery and flowers on fabric; no identifiable person, visible brand, logo, watermark or specific third-party mark observed. No specific third-party-rights concern identified for this editorial use. No pearl, material or product identity is claimed.",
    attribution: "Pexels does not require attribution for this use; contributor and source are retained in this register.",
    placements: [{ route: "/collections/pearls", page: "Pearls", slot: "Additional editorial image reference", section: "Editorial image references", category: "Beaded jewellery still-life", subject: "Beaded jewellery and flowers on textured fabric; appearance only, no verified pearl, material or product identity claim", aspect: "2:3 source; portrait reference", mobileAspect: "2:3 source; portrait reference", position: "Desktop 52% 59%; mobile 52% 59%" }],
  },
  {
    id: "FEI-0034", sourceId: "7743156", source: "https://www.pexels.com/photo/a-close-up-shot-of-jewelries-7743156/",
    download: "https://images.pexels.com/photos/7743156/pexels-photo-7743156.jpeg?cs=srgb&dl=pexels-laarkstudio-7743156.jpg&fm=jpg",
    contributor: "Karen Laårk Boshoff", filename: "pexels-7743156-original.jpeg", dimensions: "2848x4272",
    expectedHash: "4BB2AB933D17FD9C9968EB71FC221B339C377D30DF2064B209CEA3E366CED51D",
    output: "None", outputDimensions: "None", focusX: "None", focusY: "None",
    category: "Jewellery still-life", classification: "Unassigned",
    alt: "Not used",
    approval: "REJECT — the jewellery is soft-focused and crowded against the lower/right edges, with most of the portrait frame left empty.",
    screening: "Visual screening: FAIL for focus and framing. Jewellery detail is soft, clustered at the lower/right edge and partly cropped, while most of the frame is empty background. No specific third-party mark observed; no publication use.",
    attribution: "Pexels page retained for audit; no publication use.",
    placements: [],
  },
  {
    id: "FEI-0035", sourceId: "20518707", source: "https://www.pexels.com/photo/silver-necklace-in-box-20518707/",
    download: "https://images.pexels.com/photos/20518707/pexels-photo-20518707.jpeg?cs=srgb&dl=pexels-enesbeydilli-20518707.jpg&fm=jpg",
    contributor: "Enes Beydilli", filename: "pexels-20518707-original.jpeg", dimensions: "4160x6240",
    expectedHash: "C210277B7EB14A4FE84663620C6AA16D8AAEAB13E5E8E53A446F214709189363",
    output: "/media/free-editorial/optimized/fei-0035.webp", outputDimensions: "1733x2600", focusX: "50%", focusY: "51%",
    category: "Necklace still-life",
    classification: "Silver collection visual direction only; no verified metal, product or inventory claim",
    alt: "A detailed necklace displayed inside an open dark jewellery box surrounded by leaves",
    approval: "APPROVED FOR EDITORIAL USE — the Pexels photo page is marked Free and its official Free download was verified against the original bytes; clear product-only still-life with no visible person, brand, logo or watermark.",
    screening: "Visual screening: PASS. The original shows a necklace in an unbranded display box with leaves and stones; no identifiable person, visible brand, logo, watermark or specific third-party mark observed. No specific third-party-rights concern identified for this editorial use. The photographed necklace is not represented as Atelier Aurelia inventory.",
    attribution: "Pexels does not require attribution for this use; contributor and source are retained in this register.",
    placements: [{ route: "/collections/silver", page: "Silver", slot: "Additional editorial image reference", section: "Editorial image references", category: "Necklace still-life", subject: "A necklace displayed in an open dark box; visual styling only, no verified metal, product or inventory claim", aspect: "2:3 source; portrait reference", mobileAspect: "2:3 source; portrait reference", position: "Desktop 50% 51%; mobile 50% 51%" }],
  },
  {
    id: "FEI-0036", sourceId: "9430429", source: "https://www.pexels.com/photo/silver-rings-on-pink-surface-9430429/",
    download: "https://images.pexels.com/photos/9430429/pexels-photo-9430429.jpeg?cs=srgb&dl=pexels-cottonbro-9430429.jpg&fm=jpg",
    contributor: "cottonbro studio", filename: "pexels-9430429-original.jpeg", dimensions: "8688x5792",
    expectedHash: "9475D462914AAA1EDB3B18617AC0604D8CFD2059EB966DB317E95B02B5166211",
    output: "None", outputDimensions: "None", focusX: "None", focusY: "None",
    category: "Rings and necklace still-life", classification: "Unassigned",
    alt: "Not used",
    approval: "REJECT — jewellery detail is visibly soft-focused and too diffuse for a useful editorial collection image.",
    screening: "Visual screening: FAIL for focus quality. The rings and necklace are visibly diffuse/soft in the original rather than clearly defined; no specific third-party mark observed. No publication use.",
    attribution: "Pexels page retained for audit; no publication use.",
    placements: [],
  },
  {
    id: "FEI-0037", sourceId: "9430977", source: "https://www.pexels.com/photo/stacked-rocks-and-dried-leaves-9430977/",
    download: "https://images.pexels.com/photos/9430977/pexels-photo-9430977.jpeg?cs=srgb&dl=pexels-cottonbro-9430977.jpg&fm=jpg",
    contributor: "cottonbro studio", filename: "pexels-9430977-original.jpeg", dimensions: "8688x5792",
    expectedHash: "B91E87CDD94FBA59528BF4C6B313295A77C062F8D0ADC614BABF924ECCC09963",
    output: "None", outputDimensions: "None", focusX: "None", focusY: "None",
    category: "Ring and natural-texture still-life", classification: "Unassigned",
    alt: "Not used",
    approval: "REJECT — the ring is tiny at the right of a wide rocks-and-dried-leaves composition, leaving the photograph unsuitable for a jewellery collection image.",
    screening: "Visual screening: FAIL for subject scale and framing. The original contains one small ring beside a stacked-stone arrangement and dried leaves; the ring is too small to read at collection-image sizes. No identifiable person, visible brand, logo or watermark observed.",
    attribution: "Pexels page retained for audit; no publication use.",
    placements: [],
  },
  {
    id: "FEI-0038", sourceId: "12320899", source: "https://www.pexels.com/photo/gold-jewelries-beside-a-brown-bottle-12320899/",
    download: "https://images.pexels.com/photos/12320899/pexels-photo-12320899.jpeg?cs=srgb&dl=pexels-sheilabox-235376934-12320899.jpg&fm=jpg",
    contributor: "Sheilabox", filename: "pexels-12320899-original.jpeg", dimensions: "3648x5472",
    expectedHash: "0F015F8CED9F2C5A92A1F225999545F8871BFC9CED95E5E5B18F3E189A6F08D8",
    output: "/media/free-editorial/optimized/fei-0038.webp", outputDimensions: "1733x2600", focusX: "50%", focusY: "63%",
    category: "Jewellery still-life beside a brown bottle",
    classification: "Jewellery visual study only; no product, brand affiliation, material or availability claim",
    alt: "A necklace, ring and earrings arranged beside a dark bottle in warm light",
    approval: "APPROVED FOR EDITORIAL USE — the original shows a clear jewellery still-life; no legible brand, logo or watermark is visible, and the image is not used to imply endorsement or product identity.",
    screening: "Visual screening: PASS. The original shows jewellery arranged beside a brown bottle. A rectangular panel is visible on the bottle, but no legible text, logo or identifiable brand mark appears in the original. No identifiable person, watermark or specific protected design observed. No product, material, inventory or endorsement claim is made.",
    attribution: "Pexels does not require attribution for this use; contributor and source are retained in this register.",
    placements: [{ route: "/collections/jewellery", page: "Jewellery", slot: "Additional editorial image reference", section: "Editorial image references", category: "Jewellery still-life", subject: "A necklace, ring and earrings beside a brown bottle; visual styling only, no product, material or brand-affiliation claim", aspect: "2:3 source; portrait reference", mobileAspect: "2:3 source; portrait reference", position: "Desktop 50% 63%; mobile 50% 63%" }],
  },
  {
    id: "FEI-0039", sourceId: "12585699", source: "https://www.pexels.com/photo/gold-wedding-band-on-white-flower-12585699/",
    download: "https://images.pexels.com/photos/12585699/pexels-photo-12585699.jpeg?cs=srgb&dl=pexels-ebru-akal-1512857-12585699.jpg&fm=jpg",
    contributor: "Ebru Akal", filename: "pexels-12585699-original.jpeg", dimensions: "3650x5475",
    expectedHash: "99CAF36E9E07CA52CA493C4DBC61960905FC2939E9748F6857FB13CB937E5DFF",
    output: "/media/free-editorial/optimized/fei-0039.webp", outputDimensions: "1733x2600", focusX: "50%", focusY: "68%",
    category: "Ring still-life with flowers",
    classification: "Women / wedding visual direction only; no product, event, material or gemstone claim",
    alt: "Rings arranged among white flowers against a dark surface",
    approval: "APPROVED FOR EDITORIAL USE — the Pexels page is marked Free and its official Free download was verified; clear rings-and-flowers still-life with no visible brand, logo or watermark.",
    screening: "Visual screening: PASS. The original clearly shows several rings arranged among white flowers. No identifiable person, visible brand, logo, watermark or specific protected design observed. No product identity, relationship or event claim is made.",
    attribution: "Pexels does not require attribution for this use; contributor and source are retained in this register.",
    placements: [{ route: "/collections/women", page: "Women", slot: "Additional editorial image reference", section: "Editorial image references", category: "Ring still-life with flowers", subject: "Rings arranged among white flowers; visual styling only, no product, event or material claim", aspect: "2:3 source; portrait reference", mobileAspect: "2:3 source; portrait reference", position: "Desktop 50% 68%; mobile 50% 68%" }],
  },
  {
    id: "FEI-0040", sourceId: "7258926", source: "https://www.pexels.com/photo/a-diamond-earrings-on-a-white-surface-7258926/",
    download: "https://images.pexels.com/photos/7258926/pexels-photo-7258926.png?cs=srgb&dl=pexels-photographer-7258926.jpg&fm=jpg",
    contributor: "Fazil Nasirli", filename: "pexels-7258926-original.png", dimensions: "3543x3543",
    expectedHash: "E52805A5E6FD07430938655DF4ACE4C4D1C32E22D015B90AD7F480FA21B2C59C",
    output: "/media/free-editorial/optimized/fei-0040.webp", outputDimensions: "2200x2200", focusX: "50%", focusY: "50%",
    category: "Gemstone-style earring still-life",
    classification: "Jewellery visual direction only; no gemstone, product or material specification claim",
    alt: "Decorative earrings arranged with green flowers on a pale surface",
    approval: "APPROVED FOR EDITORIAL USE — the Pexels page is marked Free and its official Free download was verified; the earrings are clearly visible with no person, visible brand, logo or watermark.",
    screening: "Visual screening: PASS. The original clearly shows a pair of decorative earrings against a pale surface with green flowers. No identifiable person, visible brand, logo, watermark or specific protected design observed. No gemstone, product, inventory or availability claim is made.",
    attribution: "Pexels does not require attribution for this use; contributor and source are retained in this register.",
    placements: [{ route: "/collections/jewellery", page: "Jewellery", slot: "Additional editorial image reference", section: "Editorial image references", category: "Earring still-life", subject: "Decorative earrings with green flowers; visual styling only, no gemstone, product or material specification claim", aspect: "1:1 source; portrait reference", mobileAspect: "1:1 source; portrait reference", position: "Desktop 50% 50%; mobile 50% 50%" }],
  },
  {
    id: "FEI-0041", sourceId: "9429458", source: "https://www.pexels.com/photo/clear-drinking-glass-on-white-textile-9429458/",
    download: "https://images.pexels.com/photos/9429458/pexels-photo-9429458.jpeg?cs=srgb&dl=pexels-cottonbro-9429458.jpg&fm=jpg",
    contributor: "cottonbro studio", filename: "pexels-9429458-original.jpeg", dimensions: "4961x7441",
    expectedHash: "7E5D35EC98412BA4D4F117E35496A5D56DF4B0B3D472A61506C55F6A61758BB1",
    output: "/media/free-editorial/optimized/fei-0041.webp", outputDimensions: "1733x2600", focusX: "63%", focusY: "57%",
    category: "Beaded jewellery still-life",
    classification: "Pearls visual study only; appearance, no verified pearl, material or product identity claim",
    alt: "A strand of pale beads rests beside a glass and seashell on white fabric",
    approval: "HOLD — embedded image metadata credits creator Anton Pronin and rights holder Pronin Inc., which conflicts with the Pexels page attribution to cottonbro studio; resolve the provenance/authorization discrepancy before publication.",
    screening: "Visual screening: PASS for image quality and visible branding; however, embedded XMP/IPTC rights metadata identifies Anton Pronin / Pronin Inc., while the Pexels page identifies cottonbro studio. This specific source-credit and rights-holder conflict prevents publication pending clarification. No product, pearl, material or inventory identity is asserted.",
    attribution: "Pexels does not require attribution for this use; contributor and source are retained in this register.",
    placements: [{ route: "/collections/pearls", page: "Pearls", slot: "Additional editorial image reference", section: "Editorial image references", category: "Beaded still-life", subject: "A pale beaded strand beside a glass and seashell; appearance only, no verified pearl, material or product identity claim", aspect: "2:3 source; portrait reference", mobileAspect: "2:3 source; portrait reference", position: "Desktop 63% 57%; mobile 61% 55%" }],
    unmapWhenHeld: true,
  },
];

assertUnique(assets, "id", "asset ID in acquisition batch");
assertUnique(assets, "sourceId", "source asset ID in acquisition batch");
assertUnique(assets, "filename", "filename in acquisition batch");
assertUnique(assets, "source", "source page in acquisition batch");

for (const item of assets) {
  const filenameMatch = item.filename.match(/^pexels-(\d+)-original\.(jpeg|png)$/);
  if (!/^\d+$/.test(item.sourceId) || !filenameMatch || filenameMatch[1] !== item.sourceId) {
    throw new Error(`${item.id}: unsafe or mismatched original filename`);
  }
  if (!new RegExp(`^https://www\\.pexels\\.com/photo/[^/]+-${item.sourceId}/?$`).test(item.source)) {
    throw new Error(`${item.id}: source page does not match the Pexels asset ID`);
  }
  const downloadMatch = item.download.match(new RegExp(`^https://images\\.pexels\\.com/photos/${item.sourceId}/pexels-photo-${item.sourceId}\\.(jpeg|png)\\?`));
  if (!downloadMatch || filenameMatch[2] !== downloadMatch[1]) {
    throw new Error(`${item.id}: download URL does not match the Pexels asset ID`);
  }
  if (item.output !== "None" && !/^\/media\/free-editorial\/optimized\/fei-\d{4}\.webp$/.test(item.output)) {
    throw new Error(`${item.id}: unsafe derivative path`);
  }
  const originalPath = resolve(root, "public/media/free-editorial/originals", item.filename);
  if (!existsSync(originalPath)) throw new Error(`${item.id}: original file missing: ${originalPath}`);
  const originalHash = createHash("sha256").update(readFileSync(originalPath)).digest("hex").toUpperCase();
  if (originalHash !== item.expectedHash) throw new Error(`${item.id}: original SHA-256 mismatch`);
  if (item.output !== "None" && !existsSync(resolve(root, "public", item.output.replace(/^\//, "")))) throw new Error(`${item.id}: optimized derivative missing`);
  const isApprovedForUse = /^APPROVED FOR EDITORIAL USE/i.test(item.approval);
  const record = {
    "Asset ID": item.id,
    "Image filename": item.filename,
    "Intended page": isApprovedForUse ? item.placements.map((placement) => placement.route).join("; ") : /^HOLD/i.test(item.approval) ? "Unassigned; HOLD" : "Unassigned; rejected",
    "Intended section": isApprovedForUse ? item.placements.map((placement) => placement.section).join("; ") : "Not used",
    Category: item.category,
    "Occasion or wearer classification": item.classification,
    "Source platform": "Pexels",
    "Original source-page URL": item.source,
    "Photographer or contributor": item.contributor,
    "Original platform asset ID": item.sourceId,
    "Exact applicable licence": "Pexels License; individual photo page marked Free; official Free download link used",
    "Official licence URL": officialLicense,
    "Date downloaded": "2026-12-13",
    "Commercial-use eligibility": "Pexels states photos may be used on websites and e-commerce shops; no attribution required; subject to Pexels License restrictions and any applicable third-party rights.",
    "Third-party rights review": item.screening,
    "Model-release status": "Not applicable; no identifiable person visible" ,
    "Original filename": item.filename,
    "Original dimensions": item.dimensions,
    "Original SHA-256 hash": originalHash,
    "Optimised output paths": item.output,
    "Output dimensions": item.outputDimensions,
    "Aspect ratio": aspectRatio(item.dimensions),
    "Focal point X": item.focusX,
    "Focal point Y": item.focusY,
    "Desktop crop": item.placements[0]?.aspect ?? "Not used",
    "Mobile crop": item.placements[0]?.mobileAspect ?? "Not used",
    "Attribution or credit requirement": item.attribution,
    "Final approval status": item.approval,
  };
  const existing = byId.get(item.id);
  if (existing) {
    for (const [field, expected] of [["Image filename", item.filename], ["Original platform asset ID", item.sourceId], ["Original source-page URL", item.source]]) {
      if (existing[field] && existing[field] !== expected) throw new Error(`${item.id}: existing ${field} does not match the acquired source`);
    }
    if (existing["Original SHA-256 hash"] && existing["Original SHA-256 hash"].toUpperCase() !== originalHash) {
      throw new Error(`${item.id}: existing original SHA-256 does not match the acquired file`);
    }
    const existingApproval = existing["Final approval status"] || "";
    const isNewHold = /^(HOLD|PROTOTYPE-ONLY)/i.test(item.approval);
    const existingIsTerminal = /^(REJECT|HOLD|PROTOTYPE-ONLY)/i.test(existingApproval);
    const holdPlacementNeedsSync = /^HOLD/i.test(item.approval) && /^HOLD/i.test(existingApproval) && existing["Intended page"] !== record["Intended page"];
    if (!existingApproval || (/^REJECT/i.test(item.approval) && !/^REJECT/i.test(existingApproval)) || (isNewHold && !existingIsTerminal) || holdPlacementNeedsSync) Object.assign(existing, record);
    effectiveApprovals.set(item.id, existing["Final approval status"] || item.approval);
  } else {
    register.push(record);
    byId.set(item.id, record);
    effectiveApprovals.set(item.id, item.approval);
  }
}

for (const item of assets) {
  if (!/APPROVED FOR EDITORIAL USE/i.test(effectiveApprovals.get(item.id) ?? "")) continue;
  for (const placement of item.placements) {
    const record = {
      Route: placement.route,
      Page: placement.page,
      Section: placement.section,
      ImageSlot: placement.slot,
      ProposedAssetId: item.id,
      IntendedAudience: "Editorial only",
      Occasion: "Not inferred",
      Category: placement.category,
      VisualSubject: placement.subject,
      Treatment: `Local WebP; responsive image, using source dimensions without upscaling; ${placement.position}`,
      DesktopAspectRatio: placement.aspect,
      MobileAspectRatio: placement.mobileAspect,
      Position: placement.position,
      Status: `${item.id} approved for editorial use; visual styling only, no product/material/specification claim`,
    };
    const index = matrix.findIndex((row) => row.Route === placement.route);
    if (index >= 0) {
      const existingIds = (matrix[index].ProposedAssetId ?? "").split(/[;, ]+/).filter(Boolean);
      if (!existingIds.includes(item.id)) {
        matrix[index].ProposedAssetId = [...new Set([...existingIds, item.id])].join(";");
        if (!existingIds.length) Object.assign(matrix[index], record);
        else {
          for (const field of ["Section", "ImageSlot"]) {
            matrix[index][field] = [...new Set([...(matrix[index][field] ?? "").split(";").map((value) => value.trim()).filter(Boolean), record[field]])].join("; ");
          }
          matrix[index].Status = [...new Set([...(matrix[index].Status ?? "").split(";").map((value) => value.trim()).filter(Boolean), record.Status])].join("; ");
        }
      }
    }
    else matrix.push(record);
  }
}

for (const item of assets.filter((candidate) => /^REJECT/i.test(effectiveApprovals.get(candidate.id) ?? ""))) {
  for (const row of matrix) {
    const existingIds = (row.ProposedAssetId ?? "").split(/[;, ]+/).filter(Boolean);
    if (!existingIds.includes(item.id)) continue;
    const remainingIds = existingIds.filter((id) => id !== item.id);
    row.ProposedAssetId = remainingIds.join(";");
    if (!remainingIds.length && item.restoreRouteWhenRejected && row.Route === item.restoreRouteWhenRejected.Route) {
      Object.assign(row, item.restoreRouteWhenRejected);
    }
  }
}

for (const item of assets.filter((candidate) => candidate.unmapWhenHeld && !/^APPROVED FOR EDITORIAL USE/i.test(effectiveApprovals.get(candidate.id) ?? ""))) {
  for (const row of matrix) {
    const existingIds = (row.ProposedAssetId ?? "").split(/[;, ]+/).filter(Boolean);
    if (!existingIds.includes(item.id) && !(row.Status ?? "").includes(item.id)) continue;
    row.ProposedAssetId = existingIds.filter((id) => id !== item.id).join(";");
    row.Status = (row.Status ?? "").split(";").map((status) => status.trim()).filter((status) => status && !status.includes(item.id)).join("; ");
    if (!row.ProposedAssetId) row.Status = "Unmapped: no suitable approved candidate; retain existing art or empty state";
  }
}

const optimizedHashField = "Optimised SHA-256 hash";
if (!registerHeader.includes(optimizedHashField)) registerHeader.push(optimizedHashField);
for (const asset of register) {
  const output = (asset["Optimised output paths"] ?? "").split(/[;, ]+/).find((path) => path.startsWith("/"));
  if (!output) {
    asset[optimizedHashField] = asset[optimizedHashField] || "None";
    continue;
  }
  if (!/^\/media\/free-editorial\/optimized\/fei-\d{4}\.webp$/.test(output)) {
    throw new Error(`${asset["Asset ID"]}: unsafe optimized output path`);
  }
  const outputPath = resolve(root, "public", output.replace(/^\//, ""));
  if (!existsSync(outputPath)) throw new Error(`${asset["Asset ID"]}: optimized derivative missing: ${outputPath}`);
  const outputHash = createHash("sha256").update(readFileSync(outputPath)).digest("hex").toUpperCase();
  if (asset[optimizedHashField] && asset[optimizedHashField] !== "None" && asset[optimizedHashField].toUpperCase() !== outputHash) {
    throw new Error(`${asset["Asset ID"]}: existing optimized derivative SHA-256 does not match the file`);
  }
  asset[optimizedHashField] = outputHash;
}

if (new Set(matrix.map((row) => row.Route)).size !== 67 || matrix.length !== 67) throw new Error(`Expected one placement row for each of 67 routes; got ${matrix.length} rows / ${new Set(matrix.map((row) => row.Route)).size} unique routes`);
if (dryRun) {
  console.log(`Dry run: validated ${assets.length} inspected source files; register and placement matrix were not written.`);
} else {
  writeCsv(registerPath, registerHeader, register);
  writeCsv(matrixPath, matrixHeader, matrix);
  console.log(`Registered ${assets.length} inspected source files; ${assets.filter((asset) => /APPROVED FOR EDITORIAL USE/i.test(effectiveApprovals.get(asset.id) ?? "")).length} approved for editorial use, ${assets.filter((asset) => /^(HOLD|PROTOTYPE-ONLY)/i.test(effectiveApprovals.get(asset.id) ?? "")).length} HOLD/prototype-only, ${assets.filter((asset) => /REJECT/i.test(effectiveApprovals.get(asset.id) ?? "")).length} rejected.`);
}

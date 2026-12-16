/**
 * Phase 2 catalogue boundary.
 * `editorialAssets` are visual references only; they are not purchasable products.
 * No source has cleared product identity, specifications, availability or rights.
 */
export type Audience = "women" | "men" | "kids" | "unassigned";
export type JewelleryType = "necklace" | "ring" | "bracelet" | "earrings" | "bangle" | "pendant" | "set" | "packaging" | "editorial";
export type Metal = "yellow-gold-appearance" | "rose-gold-appearance" | "white-metal-appearance" | "unassigned";
export type Gemstone = "diamond-appearance" | "emerald-appearance" | "ruby-appearance" | "sapphire-appearance" | "pearl-appearance" | "unassigned";
export type Occasion = "bridal-editorial" | "gifting-editorial" | "heirloom-editorial" | "evening-editorial" | "everyday-editorial";
export type ProductAudience = Exclude<Audience, "unassigned">;
export type ProductOccasion = "bridal" | "anniversary" | "celebration" | "everyday" | "gift";
export type ProductMetal = "yellow-gold" | "rose-gold" | "white-gold" | "silver" | "platinum";

export type EditorialAsset = {
  id: string;
  title: string;
  image: string;
  alt: string;
  audiences: Audience[];
  types: JewelleryType[];
  metals: Metal[];
  gemstones: Gemstone[];
  occasions: Occasion[];
  collectionSlugs: string[];
  visualNote: string;
  status: "needs-review" | "internal-reference-only";
};

export const catalogueTaxonomy = {
  audiences: ["women", "men", "kids"] as const,
  jewelleryTypes: ["necklace", "ring", "bracelet", "earrings", "bangle", "pendant", "set"] as const,
  metalAppearances: ["yellow-gold-appearance", "rose-gold-appearance", "white-metal-appearance"] as const,
  gemstoneAppearances: ["diamond-appearance", "emerald-appearance", "ruby-appearance", "sapphire-appearance", "pearl-appearance"] as const,
  occasions: ["bridal-editorial", "gifting-editorial", "heirloom-editorial", "evening-editorial", "everyday-editorial"] as const,
  futureVerifiedProductFields: [
    "productId", "sku", "slug", "name", "status", "audience", "itemType", "collectionSlugs", "metal",
    "gemstones", "specifications", "price", "availability", "media", "evidence", "seo",
  ] as const,
};

export type ProductItemType = (typeof catalogueTaxonomy.jewelleryTypes)[number];

export type ProductEvidence = { fieldGroup: string; sourceRecordId: string; reviewerId: string; verifiedAt: string };
export type ProductMediaRelationship = {
  assetId: string;
  role: "primary" | "gallery" | "detail" | "video";
  rightsStatus: "pending" | "cleared";
  rightsEvidenceId?: string;
};
export type VerifiedProduct = {
  productId: string;
  sku: string;
  slug: string;
  name: string;
  status: "draft" | "ready" | "active" | "archived";
  audience: ProductAudience;
  itemType: ProductItemType;
  collectionSlugs: string[];
  occasions?: ProductOccasion[];
  metal: { material: ProductMetal; purity?: string; evidenceId: string } | null;
  gemstones: { species: string; grade?: string; caratWeight?: number; certificationId?: string; evidenceId: string }[];
  specifications: { name: string; value: string | number; unit?: string; evidenceId: string }[];
  price: { minorUnits: number; currency: string } | null;
  availability: "available" | "made-to-order" | "unavailable" | "unknown";
  media: ProductMediaRelationship[];
  evidence: ProductEvidence[];
  seo: { title: string; description: string };
};

export type Collection = {
  slug: string;
  label: string;
  eyebrow: string;
  title: string;
  introduction: string;
  audiences?: Audience[];
  facet?: "gemstone" | "metal" | "high-jewellery" | "gifting" | "maison";
  videoIds: string[];
  featuredAssetIds: string[];
  seoTitle: string;
  seoDescription: string;
};

export const collections: Collection[] = [
  { slug: "women", label: "Women", eyebrow: "A point of view", title: "Expressions for her", introduction: "A visual edit of jewellery forms and on-model stories, presented as editorial references while product details remain under review.", audiences: ["women"], videoIds: ["AA-0069"], featuredAssetIds: ["AA-0031", "AA-0054", "AA-0025", "AA-0072"], seoTitle: "Women’s Jewellery Editorial", seoDescription: "Explore an editorial selection of jewellery imagery and on-model stories." },
  { slug: "men", label: "Men", eyebrow: "Form / line / gesture", title: "A considered line", introduction: "A visual study of signet forms, chains and sculptural details. Audience, materials and product identity are suggestions only.", audiences: ["men"], videoIds: ["AA-0063"], featuredAssetIds: ["AA-0019", "AA-0029", "AA-0064"], seoTitle: "Men’s Jewellery Editorial", seoDescription: "Explore an editorial study of jewellery forms traditionally styled for men." },
  { slug: "kids", label: "Kids", eyebrow: "Stories across generations", title: "A small heirloom study", introduction: "A gentle editorial study of a baby bangle still and a jewellery still-life film. It does not represent a verified children’s product range or a child wearing jewellery.", audiences: ["kids"], videoIds: ["AA-0039"], featuredAssetIds: ["AA-0043"], seoTitle: "Children’s Jewellery Editorial", seoDescription: "A limited editorial study of heirloom-inspired jewellery imagery." },
  { slug: "gifts", label: "Gifts", eyebrow: "A gesture, thoughtfully prepared", title: "The art of giving", introduction: "A three-part visual sequence moves from gift stills, to a necklace placed in a box, to final ribboned presentation. Packaging shown is illustrative; no service, delivery or personalization option is promised.", facet: "gifting", videoIds: ["AA-0098", "AA-0003"], featuredAssetIds: ["AA-0001"], seoTitle: "Gifting Editorial", seoDescription: "Discover a visual sequence about jewellery gifting and presentation." },
  { slug: "diamond", label: "Diamond", eyebrow: "Light / held in form", title: "A study in brilliance", introduction: "Diamond is a filename and visual suggestion, not a gem identification or certification. These images and films are editorial references only.", facet: "gemstone", videoIds: ["AA-0018"], featuredAssetIds: ["AA-0025", "AA-0019"], seoTitle: "Diamond Editorial", seoDescription: "An editorial study of diamond-like forms, with all stone identity unverified." },
  { slug: "emerald", label: "Emerald", eyebrow: "Colour / depth / light", title: "Green in focus", introduction: "A colour-led visual edit. Gemstone identity and accompanying materials remain unverified.", facet: "gemstone", videoIds: [], featuredAssetIds: ["AA-0037"], seoTitle: "Emerald Editorial", seoDescription: "An editorial study of green gemstone-like jewellery imagery." },
  { slug: "ruby", label: "Ruby", eyebrow: "Colour / contrast / form", title: "A warmer register", introduction: "A colour-led visual edit. Gemstone identity and accompanying materials remain unverified.", facet: "gemstone", videoIds: [], featuredAssetIds: ["AA-0084"], seoTitle: "Ruby Editorial", seoDescription: "An editorial study of ruby-toned jewellery imagery." },
  { slug: "sapphire", label: "Sapphire", eyebrow: "Blue / shadow / brilliance", title: "The depth of blue", introduction: "A colour-led visual edit. Gemstone identity and accompanying materials remain unverified.", facet: "gemstone", videoIds: [], featuredAssetIds: ["AA-0092"], seoTitle: "Sapphire Editorial", seoDescription: "An editorial study of sapphire-toned jewellery imagery." },
  { slug: "pearls", label: "Pearls", eyebrow: "Softness / light / line", title: "A quieter lustre", introduction: "A visual edit of pearl-like forms. Natural or cultured origin and material details have not been verified.", facet: "gemstone", videoIds: [], featuredAssetIds: ["AA-0072"], seoTitle: "Pearl Editorial", seoDescription: "An editorial study of pearl-like jewellery imagery, with origin unverified." },
  { slug: "precious-metals", label: "Precious Metals", eyebrow: "Material / surface / tone", title: "The language of metal", introduction: "A surface-led edit spanning gold-toned and white-metal-looking imagery. Composition does not establish alloy or purity; platinum is intentionally unrepresented.", facet: "metal", videoIds: ["AA-0076"], featuredAssetIds: ["AA-0041"], seoTitle: "Metal Editorial", seoDescription: "A surface-led editorial study of gold and white-metal-looking jewellery." },
  { slug: "high-jewellery", label: "High Jewellery", eyebrow: "Scale / detail / presence", title: "Made for closer looking", introduction: "An editorial perspective on expressive forms and magnified detail. No item is represented as a verified high jewellery piece.", facet: "high-jewellery", videoIds: ["AA-0055"], featuredAssetIds: ["AA-0025", "AA-0037", "AA-0084"], seoTitle: "High Jewellery Editorial", seoDescription: "Explore a high jewellery editorial study; product classifications are unverified." },
  { slug: "maison", label: "Heritage", eyebrow: "A setting for close looking", title: "House Heritage", introduction: "An editorial study of place, archive and presentation. The recovered interior reference, arrival film and museum archive are historical and visual studies, not a verified Atelier Aurelia location or product listing.", facet: "maison", videoIds: ["AA-0002"], featuredAssetIds: ["AA-0057"], seoTitle: "House Heritage — Atelier Aurelia", seoDescription: "An editorial study of jewellery heritage, spaces and presentation." },
  { slug: "jewellery", label: "Jewellery", eyebrow: "The collection index", title: "Discover jewellery", introduction: "A single place to explore Atelier Aurelia’s editorial studies and, when verified catalogue records are available, fine jewellery across every category.", videoIds: [], featuredAssetIds: [], seoTitle: "Jewellery Collections — Atelier Aurelia", seoDescription: "Explore jewellery collections and editorial studies from Atelier Aurelia." },
  { slug: "silver", label: "Silver", eyebrow: "Material / considered form", title: "Silver", introduction: "Silver is a distinct material category. No verified silver product records are currently available; this page will show them when documented product data is approved.", facet: "metal", videoIds: [], featuredAssetIds: [], seoTitle: "Silver Jewellery — Atelier Aurelia", seoDescription: "Browse verified silver jewellery when approved catalogue records become available." },
  { slug: "platinum", label: "Platinum", eyebrow: "Material / enduring form", title: "Platinum", introduction: "Platinum is a distinct material category. No verified platinum product records are currently available; appearance alone is not evidence of material or purity.", facet: "metal", videoIds: [], featuredAssetIds: [], seoTitle: "Platinum Jewellery — Atelier Aurelia", seoDescription: "Browse verified platinum jewellery when approved catalogue records become available." },
];

// No live product records are loaded until human verification and rights clearance.
export const verifiedProducts: VerifiedProduct[] = [];

export const discoveryTaxonomy = {
  audiences: ["women", "men", "kids"] as const,
  metals: ["yellow-gold", "rose-gold", "white-gold", "silver", "platinum"] as const,
  gemstones: ["diamond", "emerald", "ruby", "sapphire", "pearl", "other"] as const,
  types: ["ring", "necklace", "pendant", "earrings", "bracelet", "bangle", "set"] as const,
  occasions: ["bridal", "anniversary", "celebration", "everyday", "gift"] as const,
} as const;

export const discoveryLabels: Record<string, string> = {
  "yellow-gold": "Yellow Gold", "rose-gold": "Rose Gold", "white-gold": "White Gold",
  silver: "Silver", platinum: "Platinum", diamond: "Diamond", emerald: "Emerald",
  ruby: "Ruby", sapphire: "Sapphire", pearl: "Pearl", other: "Other gemstones",
  women: "Women", men: "Men", kids: "Kids", ring: "Rings", necklace: "Necklaces",
  pendant: "Pendants", earrings: "Earrings", bracelet: "Bracelets", bangle: "Bangles",
  set: "Sets", bridal: "Bridal", anniversary: "Anniversary", celebration: "Celebration",
  everyday: "Everyday", gift: "Gifts",
};

export function validateVerifiedProduct(input: Record<string, unknown>): string[] {
  const required = catalogueTaxonomy.futureVerifiedProductFields;
  const issues = required.filter((field) => input[field] === undefined || (input[field] === null && field !== "price") || input[field] === "").map((field) => `Missing required field: ${field}`);
  const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
  if (typeof input.productId !== "string" || input.productId.trim().length < 3) issues.push("Product ID must be a stable non-empty identifier.");
  if (typeof input.slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input.slug)) issues.push("Product slug must use lowercase letters, digits and single hyphens.");
  if (typeof input.name !== "string" || !input.name.trim()) issues.push("Product name must be a verified non-empty string.");
  if (typeof input.audience !== "string" || !catalogueTaxonomy.audiences.includes(input.audience as ProductAudience)) issues.push("Audience must match a supported category.");
  if (typeof input.itemType !== "string" || !catalogueTaxonomy.jewelleryTypes.includes(input.itemType as ProductItemType)) issues.push("Jewellery type must match a supported category.");
  if (typeof input.sku === "string" && !/^AA-(WOM|MEN|KID|UNI)-(NEC|RIN|BRA|EAR|BAN|PEN|SET)-\d{5}$/.test(input.sku)) {
    issues.push("SKU must match AA-{WOM|MEN|KID|UNI}-{NEC|RIN|BRA|EAR|BAN|PEN|SET}-{00001}.");
  }
  if (typeof input.status === "string" && !["draft", "ready", "active", "archived"].includes(input.status)) {
    issues.push("Status must be draft, ready, active or archived.");
  }
  if (input.price && isRecord(input.price)) {
    const price = input.price as { minorUnits?: unknown; currency?: unknown };
    if (typeof price.minorUnits !== "number" || !Number.isInteger(price.minorUnits) || price.minorUnits < 0) issues.push("Price must use verified non-negative integer minor units.");
    if (typeof price.currency !== "string" || !/^[A-Z]{3}$/.test(price.currency)) issues.push("Price currency must be a verified three-letter code.");
  }
  if (input.price !== undefined && input.price !== null && !isRecord(input.price)) {
    issues.push("Price must be a verified money object or null when no public price is approved.");
  }
  if (!Array.isArray(input.collectionSlugs) || input.collectionSlugs.some((slug) => typeof slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))) issues.push("Collection memberships must be a list of valid route slugs.");
  if (!Array.isArray(input.gemstones) || input.gemstones.some((stone) => !isRecord(stone) || typeof stone.species !== "string" || !stone.species.trim() || typeof stone.evidenceId !== "string" || !stone.evidenceId.trim() || (stone.caratWeight !== undefined && (typeof stone.caratWeight !== "number" || !Number.isFinite(stone.caratWeight) || stone.caratWeight < 0)))) issues.push("Gemstones need a verified species and evidence; optional weights must be finite non-negative numbers.");
  if (!Array.isArray(input.specifications) || input.specifications.some((spec) => !isRecord(spec) || typeof spec.name !== "string" || !spec.name.trim() || (typeof spec.value !== "string" && typeof spec.value !== "number") || (typeof spec.value === "number" && !Number.isFinite(spec.value)) || typeof spec.evidenceId !== "string" || !spec.evidenceId.trim())) issues.push("Specifications need named, finite values with evidence.");
  if (!Array.isArray(input.evidence) || input.evidence.some((record) => !isRecord(record) || typeof record.fieldGroup !== "string" || !record.fieldGroup.trim() || typeof record.sourceRecordId !== "string" || !record.sourceRecordId.trim() || typeof record.reviewerId !== "string" || !record.reviewerId.trim() || typeof record.verifiedAt !== "string" || !record.verifiedAt.trim())) issues.push("Evidence records need a field group, source, reviewer and verification date.");
  if (!isRecord(input.metal) || !discoveryTaxonomy.metals.includes(input.metal.material as (typeof discoveryTaxonomy.metals)[number]) || typeof input.metal.evidenceId !== "string" || !input.metal.evidenceId.trim()) issues.push("Metal must use a distinct verified category and evidence; appearance is not a material.");
  if (!["available", "made-to-order", "unavailable", "unknown"].includes(String(input.availability))) issues.push("Availability must come from the verified operational source.");
  if (!isRecord(input.seo) || typeof input.seo.title !== "string" || !input.seo.title.trim() || typeof input.seo.description !== "string" || !input.seo.description.trim()) issues.push("SEO title and description must be approved factual text.");
  if (input.occasions !== undefined && (!Array.isArray(input.occasions) || input.occasions.some((occasion) => !discoveryTaxonomy.occasions.includes(occasion as (typeof discoveryTaxonomy.occasions)[number])))) issues.push("Occasions must use supported categories.");
  if (!Array.isArray(input.media) || input.media.some((record) => !isRecord(record) || typeof record.assetId !== "string" || !record.assetId.trim() || !["primary", "gallery", "detail", "video"].includes(String(record.role)) || !["pending", "cleared"].includes(String(record.rightsStatus)) || (record.rightsStatus === "cleared" && (typeof record.rightsEvidenceId !== "string" || !record.rightsEvidenceId.trim())))) issues.push("Media relationships need an allowlisted asset ID, role and rights evidence when cleared.");
  if (input.status === "active") {
    const evidence = Array.isArray(input.evidence) ? input.evidence.filter(isRecord) as unknown as ProductEvidence[] : [];
    for (const fieldGroup of ["product-identity", "specifications", "availability"]) {
      if (!evidence.some((record) => record.fieldGroup === fieldGroup && record.sourceRecordId && record.reviewerId && record.verifiedAt)) {
        issues.push(`Active records need verified ${fieldGroup} evidence.`);
      }
    }
    const media = Array.isArray(input.media) ? input.media.filter(isRecord) as unknown as ProductMediaRelationship[] : [];
    if (!media.length || media.some((record) => record.rightsStatus !== "cleared" || !record.rightsEvidenceId)) {
      issues.push("Active records need media with cleared rights and evidence.");
    }
    if (!media.some((record) => record.role === "primary" && record.rightsStatus === "cleared" && record.rightsEvidenceId)) {
      issues.push("Active records need one rights-cleared primary image relationship.");
    }
  }
  return issues;
}

export const editorialAssets: EditorialAsset[] = [
  { id: "AA-0031", title: "A portrait in light", image: "/media/phase1/hero-editorial-portrait.jpg", alt: "An editorial portrait with a diamond-like necklace", audiences: ["women"], types: ["necklace", "editorial"], metals: ["white-metal-appearance"], gemstones: ["diamond-appearance"], occasions: ["evening-editorial"], collectionSlugs: ["women"], visualNote: "Model, jewellery and rights remain under review; shown as editorial imagery only.", status: "needs-review" },
  { id: "AA-0057", title: "A jewellery space", image: "/media/phase1/maison-interior.jpg", alt: "A jewellery boutique interior seen through glass doors", audiences: ["unassigned"], types: ["editorial"], metals: ["unassigned"], gemstones: ["unassigned"], occasions: ["evening-editorial"], collectionSlugs: ["maison"], visualNote: "Location ownership and relationship to Atelier Aurelia are unverified.", status: "needs-review" },
  { id: "AA-0001", title: "A gift, in its setting", image: "/media/phase2/aa-0001.jpg", alt: "A closed dark gift box with a ribbon against a black background", audiences: ["unassigned"], types: ["packaging"], metals: ["unassigned"], gemstones: ["unassigned"], occasions: ["gifting-editorial"], collectionSlugs: ["gifts"], visualNote: "Packaging still; service, brand and delivery details are unverified.", status: "needs-review" },
  { id: "AA-0019", title: "A pendant study", image: "/media/phase2/aa-0019.jpg", alt: "A pendant and chain arranged on a dark surface", audiences: ["men"], types: ["pendant", "necklace"], metals: ["white-metal-appearance"], gemstones: ["diamond-appearance"], occasions: ["everyday-editorial"], collectionSlugs: ["men", "diamond"], visualNote: "Audience, stone and metal suggestions are inferred from filename and appearance only.", status: "needs-review" },
  { id: "AA-0025", title: "A necklace in light", image: "/media/phase2/aa-0025.jpg", alt: "A necklace arranged on a pale stone display block", audiences: ["women"], types: ["necklace"], metals: ["white-metal-appearance"], gemstones: ["diamond-appearance"], occasions: ["bridal-editorial", "evening-editorial"], collectionSlugs: ["women", "diamond", "high-jewellery"], visualNote: "Product type and material are tentative visual suggestions.", status: "needs-review" },
  { id: "AA-0029", title: "A signet form", image: "/media/phase2/aa-0029.jpg", alt: "A signet-style ring displayed against dark stone", audiences: ["men"], types: ["ring"], metals: ["white-metal-appearance"], gemstones: ["diamond-appearance"], occasions: ["everyday-editorial"], collectionSlugs: ["men", "diamond"], visualNote: "No metal, stone, SKU or product identity has been confirmed.", status: "needs-review" },
  { id: "AA-0037", title: "A green pendant study", image: "/media/phase2/aa-0037.jpg", alt: "A pendant with a deep green centre arranged on a dark surface", audiences: ["women"], types: ["pendant", "necklace"], metals: ["white-metal-appearance"], gemstones: ["emerald-appearance", "diamond-appearance"], occasions: ["evening-editorial"], collectionSlugs: ["women", "emerald", "high-jewellery"], visualNote: "Green stone and surrounding details are unverified; visual impression only.", status: "needs-review" },
  { id: "AA-0041", title: "Gold-toned bracelets", image: "/media/phase2/aa-0041.jpg", alt: "Bracelets arranged across a dark display surface", audiences: ["women", "unassigned"], types: ["bracelet"], metals: ["yellow-gold-appearance"], gemstones: ["diamond-appearance"], occasions: ["evening-editorial"], collectionSlugs: ["women", "precious-metals"], visualNote: "Gold tone, stones and item count are visual suggestions only.", status: "needs-review" },
  { id: "AA-0043", title: "A small bangle study", image: "/media/phase2/aa-0043.jpg", alt: "A small bangle displayed on a pale marble block", audiences: ["kids"], types: ["bangle"], metals: ["yellow-gold-appearance"], gemstones: ["unassigned"], occasions: ["heirloom-editorial"], collectionSlugs: ["kids", "gifts"], visualNote: "This is a still-life and does not establish age suitability or a children's range.", status: "needs-review" },
  { id: "AA-0054", title: "A bridal portrait", image: "/media/phase2/aa-0054.png", alt: "A model wearing a coordinated jewellery arrangement in a bridal portrait", audiences: ["women"], types: ["set", "necklace", "earrings"], metals: ["white-metal-appearance"], gemstones: ["diamond-appearance"], occasions: ["bridal-editorial"], collectionSlugs: ["women", "diamond", "high-jewellery"], visualNote: "Portrait is editorial; all gemstone and metal claims remain unverified.", status: "needs-review" },
  { id: "AA-0064", title: "A ring pairing", image: "/media/phase2/aa-0064.jpg", alt: "Two rings displayed on a dark surface", audiences: ["men"], types: ["ring"], metals: ["white-metal-appearance"], gemstones: ["unassigned"], occasions: ["bridal-editorial", "everyday-editorial"], collectionSlugs: ["men"], visualNote: "Filename suggests wedding rings; relationship and specifications are unverified.", status: "needs-review" },
  { id: "AA-0072", title: "Pearl-toned bracelet", image: "/media/phase2/aa-0072.jpg", alt: "A light-toned bracelet displayed on a clear block", audiences: ["women", "unassigned"], types: ["bracelet"], metals: ["unassigned"], gemstones: ["pearl-appearance"], occasions: ["everyday-editorial", "gifting-editorial"], collectionSlugs: ["women", "pearls", "gifts"], visualNote: "Pearl material/origin and bracelet details are not verified.", status: "needs-review" },
  { id: "AA-0084", title: "A red pendant study", image: "/media/phase2/aa-0084.jpg", alt: "A red-centred pendant and chain arranged on a dark surface", audiences: ["women"], types: ["pendant", "necklace"], metals: ["white-metal-appearance"], gemstones: ["ruby-appearance", "diamond-appearance"], occasions: ["evening-editorial"], collectionSlugs: ["women", "ruby", "high-jewellery"], visualNote: "Stone identity and material remain unverified.", status: "needs-review" },
  { id: "AA-0092", title: "A blue pendant study", image: "/media/phase2/aa-0092.jpg", alt: "A blue-centred pendant displayed on a slate surface", audiences: ["women"], types: ["pendant", "necklace"], metals: ["white-metal-appearance"], gemstones: ["sapphire-appearance", "diamond-appearance"], occasions: ["evening-editorial"], collectionSlugs: ["women", "sapphire", "high-jewellery"], visualNote: "Stone identity and material remain unverified.", status: "needs-review" },
];

export const labelFor = (value: string) => value.replace(/-appearance$/, "").replace(/-editorial$/, "").replaceAll("-", " ");

const CLEARED_LEGACY_EDITORIAL_IDS = new Set<string>([]);

/** Allow legacy Phase 1/2 assets to render publicly only once documentary rights are explicitly cleared. */
export function isClearedEditorialAsset(asset: EditorialAsset): boolean {
  return CLEARED_LEGACY_EDITORIAL_IDS.has(asset.id);
}

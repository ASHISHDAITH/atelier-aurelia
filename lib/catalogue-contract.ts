import { catalogueTaxonomy, collections, discoveryTaxonomy, type ProductAudience, type ProductItemType, type ProductMetal, type VerifiedProduct } from "./catalogue.ts";

export const OWNER_CATALOGUE_CONTRACT_VERSION = "2026-12-14.v1";

export const CONTRACT_CURRENCY_CODES = new Set([
  "USD", "EUR", "GBP", "CHF", "JPY", "AED", "INR", "SGD", "AUD", "CAD",
]);

export const MEASUREMENT_UNITS = new Set(["mm", "cm", "in", "g", "ct"]);

export const METAL_ALLOWED_PURITIES: Record<ProductMetal, ReadonlySet<string>> = {
  "yellow-gold": new Set(["9k", "14k", "18k", "22k", "24k", "375", "585", "750", "916", "999"]),
  "rose-gold": new Set(["9k", "14k", "18k", "22k", "375", "585", "750", "916"]),
  "white-gold": new Set(["9k", "14k", "18k", "375", "585", "750"]),
  platinum: new Set(["PT850", "PT900", "PT950", "PT999", "850", "900", "950", "999"]),
  silver: new Set(["800", "925", "958", "999", "sterling"]),
};

export const GEMSTONE_TREATMENT_STATES = new Set([
  "none-disclosed", "heat", "oil-resin", "diffusion", "irradiated", "unknown",
]);

export const PUBLICATION_ELIGIBILITY_STATES = new Set([
  "NOT VERIFIED", "DRAFT", "READY", "ELIGIBLE FOR PUBLICATION",
]);

const HELD_ADOBE_IDS = new Set([
  "562397229", "443896203", "344981130", "548631691", "191639416", "143191304", "469822055",
]);

const CANONICAL_COLLECTION_SLUGS = new Set(collections.map((c) => c.slug));

export type OwnerApprovalRecord = {
  approvedBy: string;
  authorityRole: string;
  approvalRef: string;
  approvalDate: string;
  lastVerifiedAt: string;
};

export type ContractGemstone = {
  species: string;
  treatment: string;
  grade?: string;
  caratWeight?: number;
  dimensionsMm?: string;
  certificationBody?: string;
  certificationId?: string;
  evidenceId: string;
};

export type ContractMeasurement = {
  label: string;
  value: number;
  unit: "mm" | "cm" | "in" | "g" | "ct";
  evidenceId: string;
};

export type ContractMediaRelation = {
  assetId: string;
  role: "primary" | "gallery" | "detail" | "video";
  rightsStatus: "cleared" | "pending";
  rightsHolder?: string;
  licenceRef?: string;
  licenceUrl?: string;
  rightsEvidenceId?: string;
};

export type CatalogueProductContractRecord = {
  recordId: string;
  sku: string;
  slug: string;
  name: string;
  category: string;
  audience: ProductAudience;
  itemType: ProductItemType;
  collectionSlugs: string[];
  occasions?: string[];
  description: string;
  metal: { material: ProductMetal; purity?: string; hallmark?: string; evidenceId: string } | null;
  gemstones: ContractGemstone[];
  measurements: ContractMeasurement[];
  weightGrams?: { value: number; evidenceId: string } | null;
  provenance?: { originCountry?: string; originNote?: string; artisanOrWorkshop?: string; evidenceId: string } | null;
  warranty?: { summary: string; durationMonths?: number; evidenceId: string } | null;
  price: { minorUnits: number; currency: string; priceApprovalEvidenceId: string } | null;
  availability: "available" | "made-to-order" | "unavailable" | "unknown";
  media: ContractMediaRelation[];
  evidence: { fieldGroup: string; sourceRecordId: string; reviewerId: string; verifiedAt: string }[];
  seo: { title: string; description: string };
  ownerApproval: OwnerApprovalRecord | null;
  publicationStatus?: "NOT VERIFIED" | "DRAFT" | "READY" | "ELIGIBLE FOR PUBLICATION";
};

export type PublicationGateDecision = {
  recordId: string;
  sku: string;
  slug: string;
  publicationDecision: "NOT VERIFIED" | "REJECTED" | "AWAITING OWNER APPROVAL" | "ELIGIBLE FOR PUBLICATION";
  eligible: boolean;
  issues: string[];
  missingEvidence: string[];
  conflictingEvidence: string[];
};

const isRec = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isIsoDate = (value: unknown): value is string =>
  typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`));

export function containsUnsafeMarkupOrControl(value: string): boolean {
  return /[<>]|\b(?:javascript|vbscript|data:text\/html):/i.test(value) || /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(value);
}

function isRestrictedMediaId(assetId: string): boolean {
  const upper = assetId.trim().toUpperCase();
  if (/^AA-\d+/.test(upper) || upper === "FEI-0041") return true;
  return HELD_ADOBE_IDS.has(assetId.trim());
}

export function evaluatePublicationGate(
  input: unknown,
  options: { allowlistedSlugs?: ReadonlySet<string> } = {}
): PublicationGateDecision {
  const issues: string[] = [];
  const missingEvidence: string[] = [];
  const conflictingEvidence: string[] = [];

  if (!isRec(input)) {
    return {
      recordId: "INVALID",
      sku: "",
      slug: "",
      publicationDecision: "REJECTED",
      eligible: false,
      issues: ["Record must be a non-null plain object."],
      missingEvidence: [],
      conflictingEvidence: [],
    };
  }

  const recordId = typeof input.recordId === "string" ? input.recordId.trim() : "";
  const sku = typeof input.sku === "string" ? input.sku.trim() : "";
  const slug = typeof input.slug === "string" ? input.slug.trim() : "";
  const pubStatus = typeof input.publicationStatus === "string" ? input.publicationStatus : "NOT VERIFIED";

  if (!PUBLICATION_ELIGIBILITY_STATES.has(pubStatus)) {
    issues.push("publicationStatus must be NOT VERIFIED, DRAFT, READY, or ELIGIBLE FOR PUBLICATION.");
  }
  if (!recordId || recordId.length < 3 || containsUnsafeMarkupOrControl(recordId)) {
    issues.push("recordId must be a safe non-empty identifier.");
  }
  if (!/^AA-(WOM|MEN|KID|UNI)-(NEC|RIN|BRA|EAR|BAN|PEN|SET)-\d{5}$/.test(sku)) {
    issues.push("SKU must match AA-{WOM|MEN|KID|UNI}-{NEC|RIN|BRA|EAR|BAN|PEN|SET}-{00001}.");
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    issues.push("slug must use lowercase ASCII letters, digits, and single hyphens.");
  }

  for (const textField of ["name", "category", "description"] as const) {
    const val = input[textField];
    if (typeof val !== "string" || !val.trim() || containsUnsafeMarkupOrControl(val)) {
      issues.push(`${textField} must be clean non-empty plain text without markup or control characters.`);
    }
  }

  if (typeof input.audience !== "string" || !catalogueTaxonomy.audiences.includes(input.audience as ProductAudience)) {
    issues.push("audience must match an approved category (women, men, kids).");
  }
  if (typeof input.itemType !== "string" || !catalogueTaxonomy.jewelleryTypes.includes(input.itemType as ProductItemType)) {
    issues.push("itemType must match a supported jewellery type.");
  }

  if (!Array.isArray(input.collectionSlugs) || !input.collectionSlugs.length || input.collectionSlugs.some((s) => typeof s !== "string" || !CANONICAL_COLLECTION_SLUGS.has(s))) {
    issues.push("collectionSlugs must contain at least one canonical Atelier Aurelia collection slug.");
  }

  if (input.occasions !== undefined && (!Array.isArray(input.occasions) || input.occasions.some((o) => typeof o !== "string" || !discoveryTaxonomy.occasions.includes(o as (typeof discoveryTaxonomy.occasions)[number])))) {
    issues.push("occasions must use verified ProductOccasion categories.");
  }

  const evidenceList = Array.isArray(input.evidence) ? input.evidence.filter(isRec) : [];
  if (!Array.isArray(input.evidence) || !evidenceList.length) {
    missingEvidence.push("evidence array is required with sourceRecordId, reviewerId, and verifiedAt.");
  }
  for (const ev of evidenceList) {
    if (typeof ev.fieldGroup !== "string" || !ev.fieldGroup.trim() || typeof ev.sourceRecordId !== "string" || !ev.sourceRecordId.trim() || typeof ev.reviewerId !== "string" || !ev.reviewerId.trim() || !isIsoDate(ev.verifiedAt)) {
      issues.push("Every evidence entry requires non-empty fieldGroup, sourceRecordId, reviewerId, and ISO verifiedAt date.");
    }
  }
  const evidenceIds = new Set(evidenceList.map((e) => String(e.sourceRecordId ?? "")));
  const evidenceGroups = new Set(evidenceList.map((e) => String(e.fieldGroup ?? "")));

  for (const group of ["product-identity", "specifications", "availability"]) {
    if (!evidenceGroups.has(group)) missingEvidence.push(`Missing evidence fieldGroup: ${group}`);
  }

  // Metal & purity verification
  if (input.metal !== null) {
    if (!isRec(input.metal) || !discoveryTaxonomy.metals.includes(input.metal.material as ProductMetal) || typeof input.metal.evidenceId !== "string" || !input.metal.evidenceId.trim()) {
      issues.push("metal must specify a distinct ProductMetal category and evidenceId, or null when unverified.");
    } else {
      const mat = input.metal.material as ProductMetal;
      const evId = String(input.metal.evidenceId);
      if (evidenceIds.size > 0 && !evidenceIds.has(evId)) {
        missingEvidence.push(`Metal evidenceId '${evId}' does not match an entry in evidence[].sourceRecordId.`);
      }
      if (input.metal.purity !== undefined) {
        const purity = String(input.metal.purity).trim();
        if (!METAL_ALLOWED_PURITIES[mat].has(purity)) {
          conflictingEvidence.push(`Metal purity '${purity}' contradicts material '${mat}'.`);
        }
      }
      if (input.metal.hallmark !== undefined && (typeof input.metal.hallmark !== "string" || !input.metal.hallmark.trim() || containsUnsafeMarkupOrControl(input.metal.hallmark))) {
        issues.push("metal.hallmark must be clean non-empty plain text when provided.");
      }
    }
  }

  // Gemstones & certificates verification
  if (!Array.isArray(input.gemstones)) {
    issues.push("gemstones must be an array (empty when no gemstone claim is made).");
  } else {
    for (const stone of input.gemstones) {
      if (!isRec(stone) || typeof stone.species !== "string" || !stone.species.trim() || containsUnsafeMarkupOrControl(stone.species)) {
        issues.push("Each gemstone entry requires a clean species name.");
        continue;
      }
      if (typeof stone.treatment !== "string" || !GEMSTONE_TREATMENT_STATES.has(stone.treatment)) {
        issues.push(`Gemstone '${stone.species}' requires explicit treatment status (none-disclosed, heat, oil-resin, diffusion, irradiated, or unknown).`);
      }
      if (typeof stone.evidenceId !== "string" || !stone.evidenceId.trim()) {
        missingEvidence.push(`Gemstone '${stone.species}' lacks supporting evidenceId.`);
      } else if (evidenceIds.size > 0 && !evidenceIds.has(stone.evidenceId)) {
        missingEvidence.push(`Gemstone evidenceId '${stone.evidenceId}' is absent from evidence[].`);
      }
      if (stone.caratWeight !== undefined && (typeof stone.caratWeight !== "number" || !Number.isFinite(stone.caratWeight) || stone.caratWeight <= 0)) {
        issues.push(`Gemstone '${stone.species}' caratWeight must be a finite positive number.`);
      }
      if (stone.certificationId !== undefined) {
        if (typeof stone.certificationId !== "string" || !stone.certificationId.trim() || typeof stone.certificationBody !== "string" || !stone.certificationBody.trim()) {
          issues.push(`Gemstone '${stone.species}' certificationId requires a verified certificationBody.`);
        }
      } else if (stone.grade !== undefined) {
        if (!stone.evidenceId || typeof stone.certificationBody !== "string" || !stone.certificationBody.trim()) {
          missingEvidence.push(`Gemstone '${stone.species}' grade '${stone.grade}' requires certificationBody reference.`);
        }
      }
    }
  }

  // Measurements & weight verification
  if (!Array.isArray(input.measurements) || !input.measurements.length) {
    issues.push("measurements requires at least one verified dimension or weight metric.");
  } else {
    for (const m of input.measurements) {
      if (!isRec(m) || typeof m.label !== "string" || !m.label.trim() || containsUnsafeMarkupOrControl(m.label) || typeof m.value !== "number" || !Number.isFinite(m.value) || m.value <= 0 || !MEASUREMENT_UNITS.has(String(m.unit)) || typeof m.evidenceId !== "string" || !m.evidenceId.trim()) {
        issues.push("Each measurement entry requires safe label, finite positive number, verified unit (mm|cm|in|g|ct), and evidenceId.");
      }
    }
  }

  // Price & currency verification
  if (input.price !== null) {
    if (!isRec(input.price) || typeof input.price.minorUnits !== "number" || !Number.isInteger(input.price.minorUnits) || input.price.minorUnits < 0 || !CONTRACT_CURRENCY_CODES.has(String(input.price.currency)) || typeof input.price.priceApprovalEvidenceId !== "string" || !input.price.priceApprovalEvidenceId.trim()) {
      issues.push("price must specify non-negative integer minorUnits, verified ISO 4217 currency, and priceApprovalEvidenceId, or null.");
    } else if (evidenceIds.size > 0 && !evidenceIds.has(String(input.price.priceApprovalEvidenceId))) {
      missingEvidence.push(`priceApprovalEvidenceId '${input.price.priceApprovalEvidenceId}' is missing from evidence[].`);
    }
  }

  // Availability verification
  if (!["available", "made-to-order", "unavailable", "unknown"].includes(String(input.availability))) {
    issues.push("availability must be available, made-to-order, unavailable, or unknown.");
  } else if ((input.availability === "available" || input.availability === "made-to-order") && !evidenceGroups.has("availability")) {
    conflictingEvidence.push("Live availability cannot be set without availability evidence.");
  }

  // SEO verification
  if (!isRec(input.seo) || typeof input.seo.title !== "string" || !input.seo.title.trim() || containsUnsafeMarkupOrControl(input.seo.title) || typeof input.seo.description !== "string" || !input.seo.description.trim() || containsUnsafeMarkupOrControl(input.seo.description)) {
    issues.push("seo.title and seo.description must be clean factual strings.");
  }

  // Media rights verification
  if (!Array.isArray(input.media) || !input.media.length) {
    missingEvidence.push("At least one primary rights-cleared product image relation is required.");
  } else {
    let clearedPrimaryCount = 0;
    for (const rel of input.media) {
      if (!isRec(rel) || typeof rel.assetId !== "string" || !rel.assetId.trim() || !["primary", "gallery", "detail", "video"].includes(String(rel.role))) {
        issues.push("Invalid media relationship structure.");
        continue;
      }
      if (isRestrictedMediaId(rel.assetId)) {
        conflictingEvidence.push(`Media asset '${rel.assetId}' is currently UNKNOWN or HOLD in media rights registers and cannot verify product photography.`);
      }
      if (rel.rightsStatus !== "cleared" || typeof rel.rightsEvidenceId !== "string" || !rel.rightsEvidenceId.trim() || typeof rel.licenceRef !== "string" || !rel.licenceRef.trim() || typeof rel.licenceUrl !== "string" || !/^https:\/\/\S+$/i.test(rel.licenceUrl)) {
        missingEvidence.push(`Media '${rel.assetId}' lacks cleared status, rightsEvidenceId, licenceRef, or https:// licenceUrl.`);
      } else if (rel.role === "primary") {
        clearedPrimaryCount += 1;
      }
    }
    if (clearedPrimaryCount < 1) {
      missingEvidence.push("Exactly one or more rights-cleared primary image relationship is required.");
    }
  }

  // Owner approval verification
  const hasApproval = isRec(input.ownerApproval)
    && typeof input.ownerApproval.approvedBy === "string" && input.ownerApproval.approvedBy.trim().length > 0
    && typeof input.ownerApproval.authorityRole === "string" && input.ownerApproval.authorityRole.trim().length > 0
    && typeof input.ownerApproval.approvalRef === "string" && input.ownerApproval.approvalRef.trim().length > 0
    && isIsoDate(input.ownerApproval.approvalDate)
    && isIsoDate(input.ownerApproval.lastVerifiedAt);

  if (!hasApproval) {
    missingEvidence.push("Signed ownerApproval metadata (approvedBy, authorityRole, approvalRef, approvalDate, lastVerifiedAt) is missing.");
  }

  const hardFailures = issues.length > 0 || conflictingEvidence.length > 0;
  const allowlisted = options.allowlistedSlugs ? options.allowlistedSlugs.has(slug) : true;

  if (hardFailures) {
    return {
      recordId: recordId || "UNSPECIFIED",
      sku,
      slug,
      publicationDecision: "REJECTED",
      eligible: false,
      issues,
      missingEvidence,
      conflictingEvidence,
    };
  }

  if (missingEvidence.length > 0 || pubStatus === "NOT VERIFIED") {
    return {
      recordId: recordId || "UNSPECIFIED",
      sku,
      slug,
      publicationDecision: pubStatus === "NOT VERIFIED" && missingEvidence.length === 0 ? "AWAITING OWNER APPROVAL" : "NOT VERIFIED",
      eligible: false,
      issues,
      missingEvidence,
      conflictingEvidence,
    };
  }

  if (pubStatus !== "ELIGIBLE FOR PUBLICATION" || !allowlisted) {
    return {
      recordId: recordId || "UNSPECIFIED",
      sku,
      slug,
      publicationDecision: "AWAITING OWNER APPROVAL",
      eligible: false,
      issues: allowlisted ? issues : [...issues, `Slug '${slug}' is not in publishedProductSlugs allowlist.`],
      missingEvidence,
      conflictingEvidence,
    };
  }

  return {
    recordId,
    sku,
    slug,
    publicationDecision: "ELIGIBLE FOR PUBLICATION",
    eligible: true,
    issues: [],
    missingEvidence: [],
    conflictingEvidence: [],
  };
}

export function validateCatalogueBatch(records: unknown[], allowlistedSlugs?: ReadonlySet<string>) {
  const seenIds = new Set<string>();
  const seenSkus = new Set<string>();
  const seenSlugs = new Set<string>();

  const decisions: PublicationGateDecision[] = [];
  const eligibleRecords: CatalogueProductContractRecord[] = [];

  for (const raw of records) {
    const decision = evaluatePublicationGate(raw, { allowlistedSlugs });
    if (isRec(raw)) {
      const id = String(raw.recordId ?? "").trim();
      const sku = String(raw.sku ?? "").trim();
      const slug = String(raw.slug ?? "").trim();
      if (id && seenIds.has(id)) decision.conflictingEvidence.push(`Duplicate recordId: ${id}`);
      if (sku && seenSkus.has(sku)) decision.conflictingEvidence.push(`Duplicate SKU: ${sku}`);
      if (slug && seenSlugs.has(slug)) decision.conflictingEvidence.push(`Duplicate slug: ${slug}`);
      if (id) seenIds.add(id);
      if (sku) seenSkus.add(sku);
      if (slug) seenSlugs.add(slug);
      if (decision.conflictingEvidence.length > 0) {
        decision.eligible = false;
        decision.publicationDecision = "REJECTED";
      }
    }
    decisions.push(decision);
    if (decision.eligible) eligibleRecords.push(raw as CatalogueProductContractRecord);
  }

  return {
    recordsReceived: records.length,
    recordsValidated: decisions.filter((d) => d.publicationDecision !== "REJECTED" && d.publicationDecision !== "NOT VERIFIED").length,
    recordsRejected: decisions.filter((d) => d.publicationDecision === "REJECTED").length,
    missingEvidenceCount: decisions.filter((d) => d.missingEvidence.length > 0).length,
    conflictingEvidenceCount: decisions.filter((d) => d.conflictingEvidence.length > 0).length,
    awaitingOwnerApproval: decisions.filter((d) => d.publicationDecision === "AWAITING OWNER APPROVAL").length,
    eligibleForPublication: eligibleRecords.length,
    decisions,
    eligibleRecords,
  };
}

/**
 * Strips private ownerApproval references, internal reviewer IDs, and unverified records
 * before producing a public VerifiedProduct projection.
 */
export function sanitizePublicProduct(
  record: CatalogueProductContractRecord,
  allowlistedSlugs: ReadonlySet<string>
): VerifiedProduct | null {
  const decision = evaluatePublicationGate(record, { allowlistedSlugs });
  if (!decision.eligible) return null;

  return {
    productId: record.recordId,
    sku: record.sku,
    slug: record.slug,
    name: record.name.trim(),
    status: "active",
    audience: record.audience,
    itemType: record.itemType,
    collectionSlugs: [...record.collectionSlugs],
    occasions: record.occasions as VerifiedProduct["occasions"],
    metal: record.metal ? { material: record.metal.material, purity: record.metal.purity, evidenceId: record.metal.evidenceId } : null,
    gemstones: record.gemstones.map((g) => ({
      species: g.species,
      grade: g.grade,
      caratWeight: g.caratWeight,
      certificationId: g.certificationId,
      evidenceId: g.evidenceId,
    })),
    specifications: record.measurements.map((m) => ({
      name: m.label,
      value: m.value,
      unit: m.unit,
      evidenceId: m.evidenceId,
    })),
    price: record.price ? { minorUnits: record.price.minorUnits, currency: record.price.currency } : null,
    availability: record.availability,
    media: record.media.map((m) => ({
      assetId: m.assetId,
      role: m.role,
      rightsStatus: m.rightsStatus,
      rightsEvidenceId: m.rightsEvidenceId,
    })),
    evidence: record.evidence.map((e) => ({
      fieldGroup: e.fieldGroup,
      sourceRecordId: e.sourceRecordId,
      reviewerId: "verified-editorial-record",
      verifiedAt: e.verifiedAt,
    })),
    seo: {
      title: record.seo.title.trim(),
      description: record.seo.description.trim(),
    },
  };
}

/**
 * Generates schema.org Product JSON-LD strictly for allowlisted, gate-verified products
 * with rights-cleared photography. Returns null whenever inventory is empty.
 */
export function buildVerifiedProductJsonLd(
  product: VerifiedProduct | null | undefined,
  images: readonly { src: string }[],
  baseUrl: string
): Record<string, unknown> | null {
  if (!product || product.status !== "active" || !images.length) return null;

  const ld: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    description: product.seo.description,
    url: `${baseUrl.replace(/\/$/, "")}/products/${product.slug}`,
    image: images.map((img) => (img.src.startsWith("http") ? img.src : `${baseUrl.replace(/\/$/, "")}${img.src}`)),
  };

  if (product.metal?.material) {
    ld.material = product.metal.purity ? `${product.metal.material} (${product.metal.purity})` : product.metal.material;
  }
  if (product.price && (product.availability === "available" || product.availability === "made-to-order")) {
    ld.offers = {
      "@type": "Offer",
      priceCurrency: product.price.currency,
      price: (product.price.minorUnits / 100).toFixed(2),
      availability: product.availability === "available" ? "https://schema.org/InStock" : "https://schema.org/MadeToOrder",
    };
  }
  return ld;
}

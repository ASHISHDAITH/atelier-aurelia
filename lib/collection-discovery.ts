import {
  catalogueTaxonomy,
  collections,
  editorialAssets,
  type Audience,
  type Occasion,
} from "./catalogue.ts";

export const collectionDiscoveryTaxonomy = {
  wearer: ["women", "men", "kids", "unisex-shared"],
  occasion: [
    "everyday", "work-professional", "weekend-leisure", "day-to-evening", "travel-signatures",
    "engagement", "wedding", "bride", "groom", "wedding-guest", "bridesmaids", "family-celebrations", "anniversary",
    "festive-celebrations", "cultural-occasions", "birthday", "graduations-milestones", "evening-black-tie", "special-gatherings",
    "gifting", "birthday-gifting", "anniversary-gifting", "wedding-gifts", "festive-gifts", "personal-milestones", "self-gifting",
  ],
  expression: [
    "contemporary-gen-z", "timeless-heirloom", "minimal-understated", "sculptural-architectural", "bold-expressive",
    "romantic-delicate", "nature-inspired", "geometric", "colour-character", "contemporary-heritage", "personal-symbols", "layered-styling",
  ],
  currentEdit: [
    "sculptural-forms", "mixed-metals", "bold-signatures", "colour-character", "personal-symbols",
    "stack-layer", "modern-heirlooms", "everyday-fine-jewellery", "adaptable-wedding-jewellery",
  ],
} as const;

export type JourneyDimension = keyof typeof collectionDiscoveryTaxonomy;
export type WearerJourneySlug = (typeof collectionDiscoveryTaxonomy.wearer)[number];
export type OccasionJourneySlug = (typeof collectionDiscoveryTaxonomy.occasion)[number];
export type ExpressionJourneySlug = (typeof collectionDiscoveryTaxonomy.expression)[number];
export type CurrentEditSlug = (typeof collectionDiscoveryTaxonomy.currentEdit)[number];
export type CollectionJourneyKey = `${JourneyDimension}:${string}`;

export type CollectionJourney = {
  dimension: JourneyDimension;
  slug: string;
  title: string;
  group: string;
  intro: string;
  editorialAssetIds?: readonly string[];
  assetRule?: { audience?: Exclude<Audience, "unassigned">; occasion?: Occasion; collectionSlug?: string };
  nextCollectionSlugs?: readonly string[];
  continueWith?: readonly CollectionJourneyKey[];
  editionDate?: string;
};

export type EditorialDiscoveryFilters = { wearer: string; occasion: string; expression: string; currentEdit: string };
type QueryValue = string | string[] | undefined;
type QueryInput = Record<string, QueryValue>;

export const wearerJourneys: readonly CollectionJourney[] = [
  { dimension: "wearer", slug: "women", title: "Women", group: "By wearer", intro: "An editorial path through the existing Women collection. Audience labels describe editorial direction only; they do not establish product fit or identity.", assetRule: { audience: "women" }, continueWith: ["occasion:bride", "expression:timeless-heirloom", "currentEdit:sculptural-forms"] },
  { dimension: "wearer", slug: "men", title: "Men", group: "By wearer", intro: "A visual study of forms presently grouped under the Men editorial collection. No product audience or specification is verified.", assetRule: { audience: "men" }, continueWith: ["occasion:everyday", "expression:minimal-understated", "currentEdit:bold-signatures"] },
  { dimension: "wearer", slug: "kids", title: "Kids", group: "By wearer", intro: "A small still-life edit from existing visual references. It does not establish a children’s range, age suitability, material safety or a recommendation for wear.", assetRule: { audience: "kids" }, continueWith: ["occasion:birthday", "expression:timeless-heirloom"] },
  { dimension: "wearer", slug: "unisex-shared", title: "Unisex & Shared Signatures", group: "By wearer", intro: "A shared path across traditional gender boundaries. No existing asset is assigned to this editorial view yet, so this page makes no wearer or product claim.", nextCollectionSlugs: ["jewellery"], continueWith: ["expression:contemporary-gen-z", "occasion:self-gifting"] },
];

const occasionEntries: readonly CollectionJourney[] = [
  { dimension: "occasion", slug: "everyday", title: "Everyday Essentials", group: "Everyday & personal style", intro: "Existing visual references with an everyday editorial tag. Their materials, durability and suitability for daily wear are not verified.", assetRule: { occasion: "everyday-editorial" }, continueWith: ["wearer:men", "expression:minimal-understated", "currentEdit:everyday-fine-jewellery"] },
  { dimension: "occasion", slug: "work-professional", title: "Work & Professional", group: "Everyday & personal style", intro: "A route for considered workday styling. No current editorial reference is specifically mapped to this setting.", continueWith: ["occasion:day-to-evening", "expression:minimal-understated"] },
  { dimension: "occasion", slug: "weekend-leisure", title: "Weekend & Leisure", group: "Everyday & personal style", intro: "An editorial pathway for relaxed styling. No current visual reference is specifically mapped to this setting.", continueWith: ["occasion:everyday", "expression:contemporary-gen-z"] },
  { dimension: "occasion", slug: "day-to-evening", title: "Day to Evening", group: "Everyday & personal style", intro: "Explore the shift from daytime to evening through editorial paths; no versatility or wear-performance claim is made about a particular piece.", assetRule: { occasion: "evening-editorial" }, continueWith: ["occasion:evening-black-tie", "expression:bold-expressive"] },
  { dimension: "occasion", slug: "travel-signatures", title: "Travel Signatures", group: "Everyday & personal style", intro: "A future editorial path for jewellery stories in motion. No travel suitability or security claim is made.", continueWith: ["occasion:everyday", "expression:contemporary-heritage"] },
  { dimension: "occasion", slug: "engagement", title: "Engagement", group: "Love & relationships", intro: "A meaningful moment deserves its own editorial space. No engagement ring or relationship-specific product record is currently verified.", continueWith: ["occasion:wedding", "occasion:anniversary"] },
  { dimension: "occasion", slug: "wedding", title: "Wedding", group: "Love & relationships", intro: "Existing bridal-editorial references are shown as visual studies only. They do not establish wedding suitability, product identity or a service offering.", assetRule: { occasion: "bridal-editorial" }, continueWith: ["occasion:bride", "occasion:groom", "occasion:wedding-guest"] },
  { dimension: "occasion", slug: "bride", title: "Bride", group: "Wedding, considered by role", intro: "A distinct bridal visual route using existing imagery tagged for bridal editorial. Materials, product facts, suitability and availability remain unverified.", assetRule: { audience: "women", occasion: "bridal-editorial" }, continueWith: ["occasion:bridesmaids", "expression:romantic-delicate", "currentEdit:adaptable-wedding-jewellery"] },
  { dimension: "occasion", slug: "groom", title: "Groom", group: "Wedding, considered by role", intro: "A separate editorial path for groom styling. Existing references remain visual suggestions and do not establish suitability or product identity.", assetRule: { audience: "men", occasion: "bridal-editorial" }, continueWith: ["occasion:family-celebrations", "expression:contemporary-heritage"] },
  { dimension: "occasion", slug: "wedding-guest", title: "Wedding Guest", group: "Wedding, considered by role", intro: "A dedicated guest edit can be curated when matching editorial references are reviewed. No guest-specific material is mapped today.", continueWith: ["occasion:family-celebrations", "occasion:evening-black-tie"] },
  { dimension: "occasion", slug: "bridesmaids", title: "Bridesmaids", group: "Wedding, considered by role", intro: "A separate group styling path. No matching visual reference or coordinated service is currently documented.", continueWith: ["occasion:bride", "occasion:family-celebrations"] },
  { dimension: "occasion", slug: "family-celebrations", title: "Family Celebrations", group: "Wedding, considered by role", intro: "A broader celebration path for family stories. No matching visual reference or age-suitability recommendation is currently mapped.", continueWith: ["occasion:festive-celebrations", "occasion:personal-milestones"] },
  { dimension: "occasion", slug: "anniversary", title: "Anniversary", group: "Love & relationships", intro: "A personal milestone deserves a thoughtful edit. No anniversary-specific editorial reference or verified product is currently mapped.", continueWith: ["occasion:anniversary-gifting", "expression:timeless-heirloom"] },
  { dimension: "occasion", slug: "festive-celebrations", title: "Festive Celebrations", group: "Celebrations", intro: "A seasonal celebration path, kept editorial until relevant imagery and product evidence are approved.", continueWith: ["occasion:cultural-occasions", "occasion:festive-gifts"] },
  { dimension: "occasion", slug: "cultural-occasions", title: "Cultural Occasions", group: "Celebrations", intro: "A respectful space for distinct cultural moments. No cultural tradition, product suitability or occasion-specific claim is inferred from current assets.", continueWith: ["occasion:festive-celebrations", "occasion:wedding"] },
  { dimension: "occasion", slug: "birthday", title: "Birthday & Milestones", group: "Celebrations", intro: "A route for personal celebrations. No birthday-specific visual reference or product record is currently mapped.", continueWith: ["occasion:personal-milestones", "occasion:birthday-gifting"] },
  { dimension: "occasion", slug: "graduations-milestones", title: "Graduations & Milestones", group: "Celebrations", intro: "A space for turning points and personal achievements. No matching editorial material is currently mapped.", continueWith: ["occasion:personal-milestones", "occasion:self-gifting"] },
  { dimension: "occasion", slug: "evening-black-tie", title: "Evening & Black Tie", group: "Celebrations", intro: "Existing evening-editorial references are a visual study, not a dress-code or product-suitability recommendation.", assetRule: { occasion: "evening-editorial" }, continueWith: ["occasion:day-to-evening", "expression:bold-expressive"] },
  { dimension: "occasion", slug: "special-gatherings", title: "Special Gatherings", group: "Celebrations", intro: "An open editorial route for meaningful gatherings. No specific product or service is currently assigned to it.", continueWith: ["occasion:family-celebrations", "expression:romantic-delicate"] },
  { dimension: "occasion", slug: "gifting", title: "Gifting", group: "Gifting", intro: "A visual sequence about presentation, using the existing gifting-editorial references. Packaging is illustrative; no delivery, personalization or gifting service is promised.", assetRule: { occasion: "gifting-editorial" }, nextCollectionSlugs: ["gifts"], continueWith: ["occasion:birthday-gifting", "occasion:self-gifting", "currentEdit:personal-symbols"] },
  { dimension: "occasion", slug: "birthday-gifting", title: "Birthday Gifting", group: "Gifting", intro: "A dedicated birthday gift edit can be curated when matching references are reviewed. No birthday-specific product or service is currently mapped.", continueWith: ["occasion:birthday", "occasion:gifting"] },
  { dimension: "occasion", slug: "anniversary-gifting", title: "Anniversary Gifting", group: "Gifting", intro: "A dedicated anniversary gift edit can be curated when matching references are reviewed. No anniversary-specific product or service is currently mapped.", continueWith: ["occasion:anniversary", "occasion:gifting"] },
  { dimension: "occasion", slug: "wedding-gifts", title: "Wedding Gifts", group: "Gifting", intro: "A wedding-gift pathway, not a promise of gift services or current merchandise. No wedding-gift reference is specifically mapped today.", continueWith: ["occasion:wedding", "occasion:gifting"] },
  { dimension: "occasion", slug: "festive-gifts", title: "Festive Gifts", group: "Gifting", intro: "A festive-gifting pathway with no service, delivery promise or product availability claim. Matching references are not currently mapped.", continueWith: ["occasion:festive-celebrations", "occasion:gifting"] },
  { dimension: "occasion", slug: "personal-milestones", title: "Personal Milestones", group: "Gifting", intro: "A reflective route for personally meaningful moments. No matching reference or personalization service is currently mapped.", continueWith: ["occasion:graduations-milestones", "occasion:anniversary"] },
  { dimension: "occasion", slug: "self-gifting", title: "Self-Gifting", group: "Gifting", intro: "A personal-expression pathway. No purchasing, personalization or gift service is promised.", continueWith: ["occasion:everyday", "expression:personal-symbols"] },
];

const expressionAssetIds: Record<ExpressionJourneySlug, readonly string[]> = {
  "contemporary-gen-z": ["AA-0084", "AA-0092"],
  "timeless-heirloom": ["AA-0029", "AA-0043", "AA-0064"],
  "minimal-understated": ["AA-0019", "AA-0029"],
  "sculptural-architectural": ["AA-0029", "AA-0041", "AA-0084"],
  "bold-expressive": ["AA-0041", "AA-0054", "AA-0084"],
  "romantic-delicate": ["AA-0031", "AA-0072"],
  "nature-inspired": ["AA-0037", "AA-0092"],
  geometric: ["AA-0029", "AA-0064"],
  "colour-character": ["AA-0037", "AA-0084", "AA-0092"],
  "contemporary-heritage": ["AA-0029", "AA-0043", "AA-0054"],
  "personal-symbols": [],
  "layered-styling": [],
};

const expressionTitles: Record<ExpressionJourneySlug, { title: string; intro: string; group: string }> = {
  "contemporary-gen-z": { title: "Contemporary / Gen Z", group: "Contemporary expression", intro: "A contemporary style lens, not an age-based rule. The selected images are visual references only and do not describe the preferences of a generation." },
  "timeless-heirloom": { title: "Timeless & Heirloom", group: "Enduring expression", intro: "An archival-minded editorial view of classic and keepsake forms. No provenance, age, value or heirloom status is claimed for the imagery." },
  "minimal-understated": { title: "Minimal & Understated", group: "Contemporary expression", intro: "A quieter visual study selected by composition. It does not establish material, quality or product availability." },
  "sculptural-architectural": { title: "Sculptural & Architectural", group: "Contemporary expression", intro: "A form-led editorial selection shaped by silhouette and composition, not a verified design or material classification." },
  "bold-expressive": { title: "Bold & Expressive", group: "Contemporary expression", intro: "A visual edit with stronger presence and contrast. These are editorial impressions, not product facts." },
  "romantic-delicate": { title: "Romantic & Delicate", group: "Personal expression", intro: "A softer editorial mood drawn from the image composition. No wearability, material or product claim is implied." },
  "nature-inspired": { title: "Nature-Inspired", group: "Personal expression", intro: "A colour and form-led editorial path. Gemstone and natural-material identities remain unverified." },
  geometric: { title: "Geometric", group: "Personal expression", intro: "A study of visual line and shape, not an assertion about a verified jewellery design." },
  "colour-character": { title: "Colour & Character", group: "Personal expression", intro: "A colour-led selection. Colour appearance does not identify a gemstone, material or product." },
  "contemporary-heritage": { title: "Contemporary Heritage", group: "Enduring expression", intro: "A juxtaposition of classic visual references and current editorial framing; no historical provenance is claimed." },
  "personal-symbols": { title: "Personal Symbols", group: "Personal expression", intro: "A future editorial path for documented symbolic stories. No asset is currently mapped because symbol meaning is not verified." },
  "layered-styling": { title: "Layered Styling", group: "Personal expression", intro: "A styling direction, not a claim that any specific item can be layered or combined. No matching reference is currently mapped." },
};

export const expressionJourneys: readonly CollectionJourney[] = collectionDiscoveryTaxonomy.expression.map((slug) => ({
  dimension: "expression",
  slug,
  ...expressionTitles[slug],
  editorialAssetIds: expressionAssetIds[slug],
  continueWith: slug === "timeless-heirloom" ? ["occasion:anniversary", "currentEdit:modern-heirlooms"] : ["wearer:women", "occasion:everyday", "currentEdit:sculptural-forms"],
}));

const currentEditTitles: Record<CurrentEditSlug, { title: string; intro: string; editorialAssetIds?: readonly string[]; assetRule?: CollectionJourney["assetRule"] }> = {
  "sculptural-forms": { title: "Sculptural Forms", intro: "A manually curated study of expressive silhouettes. The 2026 coverage below informed the theme; no sales ranking is implied.", editorialAssetIds: ["AA-0029", "AA-0041", "AA-0084"] },
  "mixed-metals": { title: "Mixed Metals", intro: "A 2026 editorial direction. No current reference is assigned because the available imagery does not verify two distinct metals in the same piece." },
  "bold-signatures": { title: "Bold Signatures", intro: "A composition-led visual study of prominent forms. No product identity or bestseller claim is made.", editorialAssetIds: ["AA-0029", "AA-0041", "AA-0084"] },
  "colour-character": { title: "Colour & Character", intro: "A colour-led visual edit. The images do not verify stone identity or customer preference.", editorialAssetIds: ["AA-0037", "AA-0084", "AA-0092"] },
  "personal-symbols": { title: "Personal Symbols", intro: "A research-led theme for meaningful forms. No asset is assigned because the available records do not establish symbol meaning." },
  "stack-layer": { title: "Stack & Layer", intro: "A styling direction in the source research. No current media is mapped because a still-life arrangement does not establish that pieces are designed to be stacked or layered." },
  "modern-heirlooms": { title: "Modern Heirlooms", intro: "A keepsake-inspired visual study. It makes no provenance, age, value or heirloom-status claim.", editorialAssetIds: ["AA-0029", "AA-0043", "AA-0064"] },
  "everyday-fine-jewellery": { title: "Everyday Fine Jewellery", intro: "Existing everyday-editorial images provide the visual reference. They do not verify fine-jewellery materials, suitability or durability.", assetRule: { occasion: "everyday-editorial" } },
  "adaptable-wedding-jewellery": { title: "Adaptable Wedding Jewellery", intro: "A 2026 editorial direction. No available media demonstrates detachable or adaptable construction, so this theme remains an empty editorial study." },
};

export const currentEditDate = "2026-12-11";
export const currentEditEditionLabel = "Edition 01 · 11 December 2026";

export const currentEditSources = [
  { label: "British Vogue — The 5 Major Jewellery Trends The Experts Are Backing For 2026", href: "https://www.vogue.co.uk/article/2026-jewellery-trends" },
  { label: "Professional Jeweller — Mixed metal is set to define 2026 jewellery trends", href: "https://www.professionaljeweller.com/jewellery-trends-define-2026/" },
  { label: "Indian Institute of Gems & Jewellery — Wedding Season 2026", href: "https://iigj.org/2026/05/27/wedding-season-2026-jewellery-trends-that-will-define-the-year/" },
  { label: "The Financial Express — Everyday jewellery gains ground as younger Indians rethink gold buying", href: "https://www.financialexpress.com/business/news/everyday-jewellery-gains-ground-as-younger-indians-rethink-gold-buying/4350849/" },
] as const;

export const currentEditJourneys: readonly CollectionJourney[] = collectionDiscoveryTaxonomy.currentEdit.map((slug) => ({
  dimension: "currentEdit",
  slug,
  title: currentEditTitles[slug].title,
  group: currentEditEditionLabel,
  intro: currentEditTitles[slug].intro,
  editorialAssetIds: currentEditTitles[slug].editorialAssetIds,
  assetRule: currentEditTitles[slug].assetRule,
  editionDate: currentEditDate,
  continueWith: ["wearer:women", "occasion:everyday", "expression:contemporary-heritage"],
}));

export const occasionJourneys: readonly CollectionJourney[] = occasionEntries;
export const allCollectionJourneys: readonly CollectionJourney[] = [
  ...wearerJourneys,
  ...occasionJourneys,
  ...expressionJourneys,
  ...currentEditJourneys,
];

export const editorialStyleAssetIds: Readonly<Record<ExpressionJourneySlug, readonly string[]>> = expressionAssetIds;

const supportedJourneySlugs = new Map<JourneyDimension, ReadonlySet<string>>([
  ["wearer", new Set(collectionDiscoveryTaxonomy.wearer)],
  ["occasion", new Set(collectionDiscoveryTaxonomy.occasion)],
  ["expression", new Set(collectionDiscoveryTaxonomy.expression)],
  ["currentEdit", new Set(collectionDiscoveryTaxonomy.currentEdit)],
]);

export function getCollectionJourney(dimension: string, slug: string): CollectionJourney | undefined {
  const normalizedDimension = dimension === "current-edit" ? "currentEdit" : dimension;
  return allCollectionJourneys.find((journey) => journey.dimension === normalizedDimension && journey.slug === slug);
}

export function getJourneyHref(key: CollectionJourneyKey): string {
  const [dimension, slug] = key.split(":");
  return `/discover/${dimension === "currentEdit" ? "current-edit" : dimension}/${slug}`;
}

export function getJourneyPath(journey: CollectionJourney): string {
  return getJourneyHref(`${journey.dimension}:${journey.slug}`);
}

export function getJourneyAssets(journey: CollectionJourney) {
  if (journey.editorialAssetIds) {
    const selected = new Set(journey.editorialAssetIds);
    return editorialAssets.filter((asset) => selected.has(asset.id));
  }
  if (!journey.assetRule) return [];
  const rule = journey.assetRule;
  return editorialAssets.filter((asset) => {
    return (!rule.audience || asset.audiences.includes(rule.audience))
      && (!rule.occasion || asset.occasions.includes(rule.occasion))
      && (!rule.collectionSlug || asset.collectionSlugs.includes(rule.collectionSlug));
  });
}

export function getJourneyCollections(journey: CollectionJourney) {
  const relatedSlugs = new Set([
    ...(journey.nextCollectionSlugs ?? []),
    ...getJourneyAssets(journey).flatMap((asset) => asset.collectionSlugs),
  ]);
  return collections.filter((collection) => relatedSlugs.has(collection.slug));
}

const editorialOccasionForJourney: Partial<Record<OccasionJourneySlug, Occasion>> = {
  everyday: "everyday-editorial",
  wedding: "bridal-editorial",
  bride: "bridal-editorial",
  groom: "bridal-editorial",
  gifting: "gifting-editorial",
  "evening-black-tie": "evening-editorial",
  "day-to-evening": "evening-editorial",
};

const firstAllowedValue = (value: QueryValue, options: readonly string[]) =>
  typeof value === "string" && options.includes(value) ? value : "";

export function parseEditorialDiscoveryFilters(input: QueryInput): EditorialDiscoveryFilters {
  return {
    wearer: firstAllowedValue(input.wearer, collectionDiscoveryTaxonomy.wearer),
    occasion: firstAllowedValue(input.occasion, collectionDiscoveryTaxonomy.occasion),
    expression: firstAllowedValue(input.expression, collectionDiscoveryTaxonomy.expression),
    currentEdit: firstAllowedValue(input.currentEdit, collectionDiscoveryTaxonomy.currentEdit),
  };
}

export function hasEditorialDiscoveryFilters(filters: EditorialDiscoveryFilters): boolean {
  return Boolean(filters.wearer || filters.occasion || filters.expression || filters.currentEdit);
}

export function filterEditorialAssets(filters: EditorialDiscoveryFilters) {
  if (!hasEditorialDiscoveryFilters(filters)) return [];
  return editorialAssets.filter((asset) => {
    if (filters.wearer && (filters.wearer === "unisex-shared" || !asset.audiences.includes(filters.wearer as Exclude<Audience, "unassigned">))) return false;
    if (filters.occasion) {
      const editorialOccasion = editorialOccasionForJourney[filters.occasion as OccasionJourneySlug];
      if (!editorialOccasion || !asset.occasions.includes(editorialOccasion)) return false;
    }
    if (filters.expression) {
      const curatedIds = editorialStyleAssetIds[filters.expression as ExpressionJourneySlug];
      if (!curatedIds?.includes(asset.id)) return false;
    }
    if (filters.currentEdit) {
      const currentEdit = currentEditJourneys.find((journey) => journey.slug === filters.currentEdit);
      if (!currentEdit || !getJourneyAssets(currentEdit).some((reference) => reference.id === asset.id)) return false;
    }
    return true;
  });
}

export function validateCollectionJourneys(journeys: readonly CollectionJourney[] = allCollectionJourneys): string[] {
  const issues: string[] = [];
  const keys = new Set<string>();
  const assetIds = new Set(editorialAssets.map((asset) => asset.id));
  const collectionSlugs = new Set(collections.map((collection) => collection.slug));

  for (const journey of journeys) {
    const key = `${journey.dimension}:${journey.slug}`;
    if (!supportedJourneySlugs.get(journey.dimension)?.has(journey.slug)) issues.push(`Unsupported discovery value: ${key}`);
    if (keys.has(key)) issues.push(`Duplicate discovery route: ${key}`);
    keys.add(key);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(journey.slug)) issues.push(`Invalid discovery slug: ${key}`);
    if (!journey.title.trim() || !journey.intro.trim()) issues.push(`Discovery entries need a title and introduction: ${key}`);
    if (journey.editorialAssetIds && new Set(journey.editorialAssetIds).size !== journey.editorialAssetIds.length) issues.push(`Duplicate editorial asset mapping: ${key}`);
    for (const assetId of journey.editorialAssetIds ?? []) if (!assetIds.has(assetId)) issues.push(`Unknown editorial asset ${assetId} in ${key}`);
    for (const collectionSlug of journey.nextCollectionSlugs ?? []) if (!collectionSlugs.has(collectionSlug)) issues.push(`Unknown collection ${collectionSlug} in ${key}`);
    for (const relatedKey of journey.continueWith ?? []) if (!journeys.some((candidate) => `${candidate.dimension}:${candidate.slug}` === relatedKey)) issues.push(`Unknown discovery path ${relatedKey} in ${key}`);
    if (journey.dimension === "currentEdit" && journey.editionDate !== currentEditDate) issues.push(`Current Edit entries need the edition date ${currentEditDate}: ${key}`);
    if (journey.dimension !== "currentEdit" && journey.editionDate !== undefined) issues.push(`Only Current Edit entries may have an edition date: ${key}`);
  }
  return issues;
}

export const collectionDiscoveryLabels: Record<string, string> = {
  women: "Women", men: "Men", kids: "Kids", "unisex-shared": "Unisex & Shared Signatures",
  everyday: "Everyday", "work-professional": "Work & Professional", "weekend-leisure": "Weekend & Leisure",
  "day-to-evening": "Day to Evening", "travel-signatures": "Travel Signatures", engagement: "Engagement", wedding: "Wedding",
  bride: "Bride", groom: "Groom", "wedding-guest": "Wedding Guest", bridesmaids: "Bridesmaids", "family-celebrations": "Family Celebrations",
  anniversary: "Anniversary", "festive-celebrations": "Festive Celebrations", "cultural-occasions": "Cultural Occasions",
  birthday: "Birthday & Milestones", "graduations-milestones": "Graduations & Milestones", "evening-black-tie": "Evening & Black Tie",
  "special-gatherings": "Special Gatherings", gifting: "Gifting", "birthday-gifting": "Birthday Gifting", "anniversary-gifting": "Anniversary Gifting",
  "wedding-gifts": "Wedding Gifts", "festive-gifts": "Festive Gifts", "personal-milestones": "Personal Milestones", "self-gifting": "Self-Gifting",
  "contemporary-gen-z": "Contemporary / Gen Z", "timeless-heirloom": "Timeless & Heirloom", "minimal-understated": "Minimal & Understated",
  "sculptural-architectural": "Sculptural & Architectural", "bold-expressive": "Bold & Expressive", "romantic-delicate": "Romantic & Delicate",
  "nature-inspired": "Nature-Inspired", geometric: "Geometric", "colour-character": "Colour & Character", "contemporary-heritage": "Contemporary Heritage",
  "personal-symbols": "Personal Symbols", "layered-styling": "Layered Styling", "sculptural-forms": "Sculptural Forms", "mixed-metals": "Mixed Metals",
  "bold-signatures": "Bold Signatures", "stack-layer": "Stack & Layer", "modern-heirlooms": "Modern Heirlooms",
  "everyday-fine-jewellery": "Everyday Fine Jewellery", "adaptable-wedding-jewellery": "Adaptable Wedding Jewellery",
};

// Keep these types aligned with the verified-product catalogue if product-side filters are added later.
export type { Audience, Occasion };
export type CatalogTaxonomySnapshot = typeof catalogueTaxonomy;

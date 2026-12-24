/**
 * Independently licensed stock imagery. Kept outside the product catalogue:
 * these records describe photographs, not AELORAN inventory or facts.
 */
export type FreeEditorialAsset = {
  id: string;
  image: string;
  alt: string;
  sourcePage: string;
  contributor: string;
  licenseName: string;
  licenseUrl: string;
  focalPoint: { desktop: string; mobile: string };
  orientation?: "landscape";
  editorialOnly: true;
  publicationStatus: "hold" | "prototype-only" | "approved-editorial-use";
  collections?: readonly string[];
  occasions?: readonly string[];
};

export const freeEditorialAssets: readonly FreeEditorialAsset[] = [
  {
    id: "FEI-0014",
    image: "/media/free-editorial/optimized/fei-0014.webp",
    alt: "Two gold-tone rings with clear faceted stones arranged on a softly lit surface",
    sourcePage: "https://www.pexels.com/photo/elegant-gold-and-diamond-rings-on-textured-surface-30541177/",
    contributor: "Jana Kukebal",
    licenseName: "Pexels License (photo page marked Free; official Free download link used)",
    licenseUrl: "https://www.pexels.com/license/",
    focalPoint: { desktop: "50% 78%", mobile: "50% 76%" },
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["high-jewellery", "diamond", "women", "jewellery"],
    occasions: ["engagement", "wedding", "bride", "anniversary"],
  },
  {
    id: "FEI-0015",
    image: "/media/free-editorial/optimized/fei-0015.webp",
    alt: "Two gold-tone rings with clear faceted stones on a reflective pale surface",
    sourcePage: "https://www.pexels.com/photo/elegant-gold-and-diamond-ring-close-up-30541174/",
    contributor: "Jana Kukebal",
    licenseName: "Pexels License (photo page marked Free; official Free download link used)",
    licenseUrl: "https://www.pexels.com/license/",
    focalPoint: { desktop: "53% 58%", mobile: "53% 58%" },
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["diamond", "high-jewel
…[1 chars truncated — re-run with head/grep/tail for full output]…
   sourcePage: "https://unsplash.com/photos/a-couple-of-rings-sitting-on-top-of-a-table-TwC3hs_llDs",
    contributor: "Lucas Lenzi (Unsplash)",
    licenseName: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
    focalPoint: { desktop: "50% 50%", mobile: "50% 50%" },
    orientation: "landscape",
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["precious-metals","women","jewellery"],
    occasions: ["everyday","day-to-evening","weekend-leisure"],
  },
  {
    id: "OEI-0148",
    image: "/media/open-editorial/optimized/oei-0148.webp",
    alt: "Sculpted beaded-rim gold cuff bathed in warm champagne side light against dark stone",
    sourcePage: "https://unsplash.com/photos/a-close-up-of-a-gold-ring-on-a-wooden-surface-rqEZ057ybaA",
    contributor: "COPPERTIST WU (Unsplash)",
    licenseName: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
    focalPoint: { desktop: "50% 50%", mobile: "50% 50%" },
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["precious-metals","high-jewellery","women","jewellery"],
    occasions: ["anniversary","personal-milestones","special-gatherings"],
  },
  {
    id: "OEI-0149",
    image: "/media/open-editorial/optimized/oei-0149.webp",
    alt: "Artisanal yellow-gold bangle with delicate suspended spheres illuminated against pure black",
    sourcePage: "https://unsplash.com/photos/black-and-silver-beaded-bracelet-wugI8s0d43w",
    contributor: "wu yi (Unsplash)",
    licenseName: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
    focalPoint: { desktop: "50% 50%", mobile: "50% 50%" },
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["precious-metals","maison","jewellery"],
    occasions: ["cultural-occasions","festive-celebrations","wedding-guest"],
  },
  {
    id: "OEI-0150",
    image: "/media/open-editorial/optimized/oei-0150.webp",
    alt: "Six-prong colourless solitaire diamond ring displayed in a deep charcoal velvet presentation cushion",
    sourcePage: "https://unsplash.com/photos/a-close-up-of-a-ring-in-a-box-QdYtT4nmIlM",
    contributor: "Eileen Pan (Unsplash)",
    licenseName: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
    focalPoint: { desktop: "50% 50%", mobile: "50% 50%" },
    orientation: "landscape",
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["diamond","platinum","women","jewellery"],
    occasions: ["engagement","bride","wedding"],
  },
  {
    id: "OEI-0151",
    image: "/media/open-editorial/optimized/oei-0151.webp",
    alt: "Delicate chevron pavé white-metal band gleaming on brushed midnight-black slate",
    sourcePage: "https://unsplash.com/photos/silver-colored-ring-jAdtyxPDmvU",
    contributor: "Siora Photography (Unsplash)",
    licenseName: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
    focalPoint: { desktop: "50% 50%", mobile: "50% 50%" },
    orientation: "landscape",
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["diamond","silver","women","jewellery"],
    occasions: ["travel-signatures","everyday","day-to-evening"],
  },
  {
    id: "OEI-0152",
    image: "/media/open-editorial/optimized/oei-0152.webp",
    alt: "Paired diamond eternity and solitaire bands resting on speckled midnight obsidian mirror",
    sourcePage: "https://unsplash.com/photos/diamond-silver-rings-on-black-fn8lq455wt0",
    contributor: "Madeline Liu (Unsplash)",
    licenseName: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
    focalPoint: { desktop: "50% 50%", mobile: "50% 50%" },
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["diamond","platinum","women","men","jewellery"],
    occasions: ["anniversary","wedding","wedding-gifts"],
  },
  {
    id: "OEI-0153",
    image: "/media/open-editorial/optimized/oei-0153.webp",
    alt: "Fine gold chain and solitaire stud resting inside an open deep-bordeaux and black velvet box",
    sourcePage: "https://unsplash.com/photos/silver-diamond-studded-ring-on-brown-wooden-box-PoOkE5tF3Xc",
    contributor: "David Dvořáček (Unsplash)",
    licenseName: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
    focalPoint: { desktop: "50% 50%", mobile: "50% 50%" },
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["gifts","precious-metals","women","jewellery"],
    occasions: ["anniversary-gifting","self-gifting","gifting"],
  },
  {
    id: "OEI-0154",
    image: "/media/open-editorial/optimized/oei-0154.webp",
    alt: "Delicate gold vine collar displayed on black velvet framed by deep crimson silk",
    sourcePage: "https://unsplash.com/photos/gold-filigree-necklace-on-black-velvet-display-3J-HavLvvO8",
    contributor: "Zayed Ahmed Zadu (Unsplash)",
    licenseName: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
    focalPoint: { desktop: "50% 50%", mobile: "50% 50%" },
    orientation: "landscape",
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["precious-metals","high-jewellery","gifts","jewellery"],
    occasions: ["festive-gifts","festive-celebrations","special-gatherings"],
  },
  {
    id: "OEI-0155",
    image: "/media/open-editorial/optimized/oei-0155.webp",
    alt: "Oval halo pendant framed on a sculptural charcoal suede bust stand in low key lighting",
    sourcePage: "https://unsplash.com/photos/a-ring-with-a-blue-diamond-in-it-Qp_THR-wvLI",
    contributor: "Sam Jotham Sutharson (Unsplash)",
    licenseName: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
    focalPoint: { desktop: "50% 50%", mobile: "50% 50%" },
    orientation: "landscape",
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["jewellery","diamond","high-jewellery","women"],
    occasions: ["evening-black-tie","work-professional","special-gatherings"],
  },
  {
    id: "OEI-0156",
    image: "/media/open-editorial/optimized/oei-0156.webp",
    alt: "Diamond pendant glowing gently inside a sleek black presentation box against midnight teal-black shadow",
    sourcePage: "https://unsplash.com/photos/a-jewelry-box-with-a-necklace-inside-of-it-zPYro5uenhs",
    contributor: "Ian Talmacs (Unsplash)",
    licenseName: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
    focalPoint: { desktop: "50% 50%", mobile: "50% 50%" },
    orientation: "landscape",
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["gifts","diamond","silver","jewellery"],
    occasions: ["birthday","birthday-gifting","gifting","festive-gifts"],
  },
  {
    id: "OEI-0157",
    image: "/media/open-editorial/optimized/oei-0157.webp",
    alt: "Sculptural openwork golden medallion glowing in amber rim light against pure black obsidian",
    sourcePage: "https://unsplash.com/photos/a-glowing-object-in-the-dark-with-a-black-background-_HBMhWQJpSM",
    contributor: "Mehdi Mirzaie (Unsplash)",
    licenseName: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
    focalPoint: { desktop: "50% 50%", mobile: "50% 50%" },
    orientation: "landscape",
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["precious-metals","maison","jewellery"],
    occasions: ["personal-milestones","special-gatherings"],
  },
  {
    id: "OEI-0158",
    image: "/media/open-editorial/optimized/oei-0158.webp",
    alt: "Cushion halo white-metal ring poised on dark volcanic stone framed by warm antique-gold leaves",
    sourcePage: "https://unsplash.com/photos/diamond-engagement-ring-on-stone-T5VcQom6uAc",
    contributor: "One91creative (Unsplash)",
    licenseName: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
    focalPoint: { desktop: "50% 50%", mobile: "50% 50%" },
    orientation: "landscape",
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["diamond","high-jewellery","women","jewellery"],
    occasions: ["wedding-gifts","anniversary","engagement"],
  },
  {
    id: "OEI-0159",
    image: "/media/open-editorial/optimized/oei-0159.webp",
    alt: "Faceted octagonal teal-emerald gemstone framed in gold on a warm box chain in soft low light",
    sourcePage: "https://unsplash.com/photos/silver-and-blue-gemstone-pendant-necklace-CmmYT6Mm948",
    contributor: "Andres Vera (Unsplash)",
    licenseName: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
    focalPoint: { desktop: "50% 50%", mobile: "50% 50%" },
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["precious-metals","emerald","women","jewellery"],
    occasions: ["personal-milestones","self-gifting","birthday"],
  },
  {
    id: "OEI-0160",
    image: "/media/open-editorial/optimized/oei-0160.webp",
    alt: "Lush cushion emerald pendant encircled by pavé white stones in dramatic dark macro focus",
    sourcePage: "https://unsplash.com/photos/silver-and-green-gemstone-studded-necklace-4IoFzrbw6bE",
    contributor: "engin akyurt (Unsplash)",
    licenseName: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
    focalPoint: { desktop: "50% 50%", mobile: "50% 50%" },
    orientation: "landscape",
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["emerald","high-jewellery","diamond","jewellery"],
    occasions: ["evening-black-tie","special-gatherings","anniversary"],
  },
  {
    id: "OEI-0161",
    image: "/media/open-editorial/optimized/oei-0161.webp",
    alt: "Pair of oval blue sapphire and channel-set rings reflecting sharply on pale slate",
    sourcePage: "https://unsplash.com/photos/a-close-up-of-a-ring-with-a-blue-stone-haxg_Djve5o",
    contributor: "Mihail Cioinica (Unsplash)",
    licenseName: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
    focalPoint: { desktop: "50% 50%", mobile: "50% 50%" },
    orientation: "landscape",
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["sapphire","platinum","diamond","women","jewellery"],
    occasions: ["engagement","wedding","anniversary"],
  },
  {
    id: "OEI-0162",
    image: "/media/open-editorial/optimized/oei-0162.webp",
    alt: "Oval royal-blue sapphire ring framed by pavé halo stones over dark volcanic mineral",
    sourcePage: "https://unsplash.com/photos/silver-diamond-ring-on-gray-stone-RFIpITqnaZw",
    contributor: "engin akyurt (Unsplash)",
    licenseName: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
    focalPoint: { desktop: "50% 50%", mobile: "50% 50%" },
    orientation: "landscape",
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["sapphire","diamond","men","platinum","jewellery"],
    occasions: ["evening-black-tie","engagement","personal-milestones"],
  },
  {
    id: "OEI-0163",
    image: "/media/open-editorial/optimized/oei-0163.webp",
    alt: "Teardrop-fringed high-jewellery collar necklace arranged over deep midnight blue velvet",
    sourcePage: "https://unsplash.com/photos/a-diamond-necklace-and-a-pair-of-earrings-dd-ob8uFxb8",
    contributor: "PRAHANT STUDIO (Unsplash)",
    licenseName: "Unsplash License",
    licenseUrl: "https://unsplash.com/license",
    focalPoint: { desktop: "50% 50%", mobile: "50% 50%" },
    orientation: "landscape",
    editorialOnly: true,
    publicationStatus: "approved-editorial-use",
    collections: ["emerald","sapphire","high-jewellery","diamond","women","jewellery"],
    occasions: ["evening-black-tie","bride","special-gatherings"],
  },
];

const journeyAssetIdsByKey: Record<string, readonly string[]> = {
  // By wearer (cohesive obsidian lead studies)
  "wearer:women": ["OEI-0123", "OEI-0125", "OEI-0143"],
  "wearer:men": ["OEI-0145", "OEI-0126", "OEI-0121"],
  "wearer:kids": ["OEI-0127", "OEI-0122", "OEI-0124"],
  "wearer:unisex-shared": ["OEI-0144", "OEI-0151", "OEI-0136"],
  // By expression (cohesive obsidian lead studies)
  "expression:contemporary-gen-z": ["OEI-0121", "OEI-0151", "OEI-0124"],
  "expression:timeless-heirloom": ["OEI-0134", "OEI-0138", "OEI-0146"],
  "expression:minimal-understated": ["OEI-0142", "OEI-0147", "OEI-0127"],
  "expression:sculptural-architectural": ["OEI-0148", "OEI-0157", "OEI-0132"],
  "expression:bold-expressive": ["OEI-0140", "OEI-0133", "OEI-0129"],
  "expression:romantic-delicate": ["OEI-0154", "OEI-0123", "OEI-0131"],
  "expression:nature-inspired": ["OEI-0160", "OEI-0158", "OEI-0125"],
  "expression:geometric": ["OEI-0157", "OEI-0159", "OEI-0122"],
  "expression:colour-character": ["OEI-0141", "OEI-0130", "OEI-0129"],
  "expression:contemporary-heritage": ["OEI-0146", "OEI-0138", "OEI-0134"],
  "expression:personal-symbols": ["OEI-0159", "OEI-0139", "OEI-0124"],
  "expression:layered-styling": ["OEI-0136", "OEI-0151", "OEI-0126"],
  // The Current Edit
  "currentEdit:sculptural-forms": ["OEI-0148", "OEI-0157", "OEI-0132"],
  "currentEdit:mixed-metals": ["OEI-0145", "OEI-0144", "OEI-0137"],
  "currentEdit:bold-signatures": ["OEI-0133", "OEI-0129", "OEI-0140"],
  "currentEdit:colour-character": ["OEI-0160", "OEI-0141", "OEI-0130"],
  "currentEdit:personal-symbols": ["OEI-0159", "OEI-0139", "OEI-0153"],
  "currentEdit:stack-layer": ["OEI-0151", "OEI-0136", "OEI-0127"],
  "currentEdit:modern-heirlooms": ["OEI-0144", "OEI-0134", "OEI-0146"],
  "currentEdit:everyday-fine-jewellery": ["OEI-0147", "OEI-0142", "OEI-0121"],
  "currentEdit:adaptable-wedding-jewellery": ["OEI-0152", "OEI-0150", "OEI-0143"],
};

export const canonicalJourneyCoverIds: Record<string, string> = {
  "wearer:women": "OEI-0123",
  "wearer:men": "OEI-0145",
  "wearer:kids": "OEI-0127",
  "wearer:unisex-shared": "OEI-0144",
  "occasion:everyday": "OEI-0147",
  "occasion:work-professional": "OEI-0121",
  "occasion:weekend-leisure": "OEI-0136",
  "occasion:day-to-evening": "OEI-0127",
  "occasion:travel-signatures": "OEI-0151",
  "occasion:engagement": "OEI-0150",
  "occasion:wedding": "OEI-0137",
  "occasion:bride": "OEI-0143",
  "occasion:groom": "OEI-0145",
  "occasion:wedding-guest": "OEI-0125",
  "occasion:bridesmaids": "OEI-0123",
  "occasion:family-celebrations": "OEI-0132",
  "occasion:anniversary": "OEI-0152",
  "occasion:festive-celebrations": "OEI-0138",
  "occasion:cultural-occasions": "OEI-0149",
  "occasion:birthday": "OEI-0156",
  "occasion:graduations-milestones": "OEI-0144",
  "occasion:evening-black-tie": "OEI-0133",
  "occasion:special-gatherings": "OEI-0131",
  "occasion:gifting": "FEI-0035",
  "occasion:birthday-gifting": "OEI-0139",
  "occasion:anniversary-gifting": "OEI-0153",
  "occasion:wedding-gifts": "OEI-0158",
  "occasion:festive-gifts": "OEI-0154",
  "occasion:personal-milestones": "OEI-0159",
  "occasion:self-gifting": "OEI-0124",
};

export const canonicalCollectionCoverIds: Record<string, string> = {
  women: "OEI-0125",
  men: "OEI-0126",
  kids: "OEI-0127",
  gifts: "FEI-0035",
  diamond: "OEI-0128",
  emerald: "FEI-0042",
  ruby: "OEI-0129",
  sapphire: "OEI-0130",
  pearls: "OEI-0131",
  "precious-metals": "OEI-0132",
  "high-jewellery": "OEI-0133",
  maison: "OEI-0134",
  jewellery: "OEI-0135",
  silver: "OEI-0136",
  platinum: "OEI-0137",
};

export function getFreeEditorialAsset(id: string) {
  return [...freeEditorialAssets, ...openEditorialAssets].find((asset) => asset.id === id);
}

export function getCanonicalCollectionCoverAsset(slug: string) {
  const mappedId = canonicalCollectionCoverIds[slug];
  const mapped = mappedId ? getFreeEditorialAsset(mappedId) : undefined;
  if (mapped?.publicationStatus === "approved-editorial-use") return mapped;
  return getFreeEditorialAssetsForCollection(slug)[0];
}

export function getJourneyCoverAsset(dimension: string, slug: string) {
  const mappedId = canonicalJourneyCoverIds[`${dimension}:${slug}`];
  const mapped = mappedId ? getFreeEditorialAsset(mappedId) : undefined;
  if (mapped?.publicationStatus === "approved-editorial-use") return mapped;
  return getFreeEditorialAssetsForJourney(dimension, slug)[0];
}

const darkPreferredFeiIds = new Set(["FEI-0042", "FEI-0035", "FEI-0015", "FEI-0018"]);

function editorialDisplayRank(asset: FreeEditorialAsset, leadCoverId?: string) {
  if (leadCoverId && asset.id === leadCoverId) return 0;
  if (asset.id.startsWith("OEI-")) {
    const num = Number(asset.id.slice(4));
    if (num >= 121) return 1;
  }
  if (darkPreferredFeiIds.has(asset.id)) return 2;
  if (asset.id.startsWith("FEI-")) return 3;
  return 4;
}

export function getFreeEditorialAssetsForCollection(slug: string) {
  const leadId = canonicalCollectionCoverIds[slug];
  return [...freeEditorialAssets, ...openEditorialAssets]
    .filter((asset) => asset.publicationStatus === "approved-editorial-use" && asset.collections?.includes(slug))
    .sort((a, b) => editorialDisplayRank(a, leadId) - editorialDisplayRank(b, leadId));
}

export function getFreeEditorialAssetsForOccasion(slug: string) {
  const leadId = canonicalJourneyCoverIds[`occasion:${slug}`];
  return [...freeEditorialAssets, ...openEditorialAssets]
    .filter((asset) => asset.publicationStatus === "approved-editorial-use" && asset.occasions?.includes(slug))
    .sort((a, b) => editorialDisplayRank(a, leadId) - editorialDisplayRank(b, leadId));
}

export function getFreeEditorialAssetsForJourney(dimension: string, slug: string) {
  if (dimension === "occasion") {
    const occasionHits = getFreeEditorialAssetsForOccasion(slug);
    if (occasionHits.length) return occasionHits;
  }
  const mappedIds = journeyAssetIdsByKey[`${dimension}:${slug}`] ?? [];
  return mappedIds
    .map((id) => getFreeEditorialAsset(id))
    .filter((asset): asset is FreeEditorialAsset => Boolean(asset && asset.publicationStatus === "approved-editorial-use"));
}

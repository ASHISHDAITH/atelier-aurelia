import type { Collection } from "@/lib/catalogue";

export type CollectionStoryLayout =
  | "portrait"
  | "sequence"
  | "diptych"
  | "monumental"
  | "archive"
  | "material"
  | "cabinet";

export type CollectionStoryProfile = {
  layout: CollectionStoryLayout;
  theme: string;
  chapter: string;
  heading: string;
  introduction: string;
  note: string;
};

/**
 * Each collection has its own editorial point of view and page composition.
 * Copy describes the visual edit, never an unverified AELORAN product fact.
 */
export const collectionStoryProfiles: Record<string, CollectionStoryProfile> = {
  women: {
    layout: "portrait", theme: "porcelain", chapter: "The portrait edit",
    heading: "Adornment in the frame.",
    introduction: "A portrait-led study of proportion, presence and the way a single detail changes the language of an image.",
    note: "Portraiture · Presence · Detail",
  },
  men: {
    layout: "diptych", theme: "graphite", chapter: "The form study",
    heading: "Less, with intention.",
    introduction: "A quieter composition built around line, weight and silhouette. The archive looks at form without assigning a material or product identity.",
    note: "Line · Geometry · Restraint",
  },
  kids: {
    layout: "sequence", theme: "warm-paper", chapter: "The keepsake study",
    heading: "Small forms. Long memories.",
    introduction: "An object-led sequence about the idea of keepsakes and continuity, shown through archival and editorial references rather than a children’s product range.",
    note: "Keepsake · Form · Memory",
  },
  gifts: {
    layout: "sequence", theme: "champagne", chapter: "The gesture sequence",
    heading: "A gesture, held in time.",
    introduction: "Three visual beats move from the first impression to the detail and the final composition. Packaging and presentation remain illustrative references, not service promises.",
    note: "Opening · Detail · Presentation",
  },
  diamond: {
    layout: "monumental", theme: "ice", chapter: "The light study",
    heading: "A study in brilliance.",
    introduction: "Close crops and open space give the archive a sense of clarity and scale. Stone identity, grading and specifications are not inferred from appearance.",
    note: "Light · Facet · Reflection",
  },
  emerald: {
    layout: "diptych", theme: "verdant", chapter: "The colour study",
    heading: "Green, in quiet focus.",
    introduction: "A colour-led edit that places saturated forms against softer surfaces, allowing contrast and composition to carry the story.",
    note: "Colour · Contrast · Surface",
  },
  ruby: {
    layout: "monumental", theme: "carmine", chapter: "The contrast study",
    heading: "A warmer register.",
    introduction: "A dramatic visual sequence shaped by warmth, shadow and sculptural detail. The imagery is not evidence of gemstone identity or specification.",
    note: "Warmth · Shadow · Form",
  },
  sapphire: {
    layout: "portrait", theme: "cobalt", chapter: "The blue study",
    heading: "Blue, with depth.",
    introduction: "A slower, portrait-like arrangement where cool tones and measured negative space create a sense of depth.",
    note: "Depth · Stillness · Reflection",
  },
  pearls: {
    layout: "archive", theme: "pearl", chapter: "The softness study",
    heading: "A quieter kind of light.",
    introduction: "A soft-focus visual archive of rounded forms, gentle surfaces and restrained contrast. Material and origin are not established by the photographs.",
    note: "Softness · Rhythm · Light",
  },
  "precious-metals": {
    layout: "material", theme: "bronze", chapter: "The surface study",
    heading: "Surface becomes language.",
    introduction: "A study of reflected tone, finish and structure. Colour in a photograph cannot establish alloy, fineness or purity.",
    note: "Surface · Tone · Structure",
  },
  "high-jewellery": {
    layout: "monumental", theme: "obsidian", chapter: "The close-looking edit",
    heading: "Made for closer looking.",
    introduction: "An image-led archive that alternates scale and detail. It is an editorial point of view, not a verified high-jewellery collection listing.",
    note: "Scale · Craft references · Detail",
  },
  maison: {
    layout: "archive", theme: "archive", chapter: "The house archive",
    heading: "Objects, place and memory.",
    introduction: "Museum references and visual documents sit together as a study of ornament, context and time. Historical works are not presented as AELORAN designs.",
    note: "Archive · Provenance · Context",
  },
  jewellery: {
    layout: "cabinet", theme: "porcelain", chapter: "The visual index",
    heading: "A wider field of form.",
    introduction: "The broad archive gathers different jewellery forms into one visual index. Browse by image and source; product records remain a separate, verified catalogue.",
    note: "Form · Category · Reference",
  },
  silver: {
    layout: "material", theme: "silver", chapter: "The silver study",
    heading: "A distinct material point of view.",
    introduction: "This edit is centred on the visual language traditionally associated with silver. Photographs are references only; no alloy or purity claim is made.",
    note: "Tone · Surface · Line",
  },
  platinum: {
    layout: "diptych", theme: "platinum", chapter: "The platinum study",
    heading: "A study in restraint.",
    introduction: "A cool, architectural presentation for a distinct material category. The archive does not infer platinum content from colour or finish.",
    note: "Cool light · Precision · Form",
  },
};

export function getCollectionStoryProfile(slug: Collection["slug"]): CollectionStoryProfile {
  return collectionStoryProfiles[slug] ?? {
    layout: "cabinet",
    theme: "porcelain",
    chapter: "The editorial archive",
    heading: "A study in form.",
    introduction: "A curated group of visual references. Product details are kept separate until verified records are approved.",
    note: "Form · Light · Reference",
  };
}

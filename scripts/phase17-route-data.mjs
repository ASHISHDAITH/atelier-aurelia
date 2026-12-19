import { pathToFileURL } from "node:url";
import path from "node:path";

const root = process.cwd();
const catalogue = await import(pathToFileURL(path.join(root, "lib", "catalogue.ts")).href);
const discovery = await import(pathToFileURL(path.join(root, "lib", "collection-discovery.ts")).href);
const media = await import(pathToFileURL(path.join(root, "lib", "media-manifest.ts")).href);

const toRoute = (dimension, slug) => `/discover/${dimension === "currentEdit" ? "current-edit" : dimension}/${slug}`;
const journeys = discovery.allCollectionJourneys.map((journey) => ({
  dimension: journey.dimension,
  slug: journey.slug,
  route: toRoute(journey.dimension, journey.slug),
  title: journey.title,
  description: journey.intro,
  group: journey.group,
  canonical: `https://atelier-aurelia.example${toRoute(journey.dimension, journey.slug)}`,
  relatedDiscovery: (journey.continueWith ?? []).map((key) => {
    const [dimension, slug] = key.split(":");
    return toRoute(dimension, slug);
  }),
  relatedCollections: discovery.getJourneyCollections(journey).map((collection) => `/collections/${collection.slug}`),
  editorialAssetIds: discovery.getJourneyAssets(journey).map((asset) => asset.id),
  editionDate: journey.editionDate ?? "",
}));

console.log(JSON.stringify({
  journeys,
  collections: catalogue.collections.map(({ slug, label }) => ({ slug, label, route: `/collections/${slug}` })),
  verifiedProductCount: catalogue.verifiedProducts.length,
  currentEditDate: discovery.currentEditDate,
  currentEditEditionLabel: discovery.currentEditEditionLabel,
  taxonomyValidation: discovery.validateCollectionJourneys(),
  videos: media.editorialVideos.filter((video) => ["AA-0065", "AA-0098", "AA-0003"].includes(video.id)),
}));

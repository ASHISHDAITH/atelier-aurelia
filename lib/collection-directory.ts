export const collectionDirectoryCategories = [
  { id: "all", label: "All collections" },
  { id: "wearer", label: "Wearer" },
  { id: "colour", label: "Colour studies" },
  { id: "material", label: "Material studies" },
  { id: "gifting", label: "Gifting" },
  { id: "house", label: "House & archive" },
] as const;

export type CollectionDirectoryCategoryId = (typeof collectionDirectoryCategories)[number]["id"];
type CollectionDirectoryGroup = Extract<(typeof collectionDirectoryCategories)[number], { id: Exclude<CollectionDirectoryCategoryId, "all"> }>;

const categoryBySlug: Record<string, Exclude<CollectionDirectoryCategoryId, "all">> = {
  women: "wearer",
  men: "wearer",
  kids: "wearer",
  gifts: "gifting",
  diamond: "colour",
  emerald: "colour",
  ruby: "colour",
  sapphire: "colour",
  pearls: "colour",
  "precious-metals": "material",
  silver: "material",
  platinum: "material",
  "high-jewellery": "house",
  maison: "house",
  jewellery: "house",
};

export type CollectionDirectoryItem = {
  slug: string;
  label: string;
  eyebrow: string;
  title: string;
  position: number;
  categoryId: Exclude<CollectionDirectoryCategoryId, "all">;
  categoryLabel: string;
  image: string | null;
  focalPoint: { desktop: string; mobile: string };
  referenceCount: number;
};

export function getCollectionDirectoryCategory(slug: string): CollectionDirectoryGroup {
  const id = categoryBySlug[slug] ?? "house";
  const category = collectionDirectoryCategories.find((entry) => entry.id === id);
  return (category?.id === "all" ? collectionDirectoryCategories[5] : category) as CollectionDirectoryGroup;
}

export function filterCollectionDirectoryItems(
  items: readonly CollectionDirectoryItem[],
  category: CollectionDirectoryCategoryId,
  query: string,
) {
  const terms = query.trim().toLocaleLowerCase("en").split(/\s+/).filter(Boolean);

  return items.filter((item) => {
    if (category !== "all" && item.categoryId !== category) return false;
    if (!terms.length) return true;

    const searchable = [item.label, item.eyebrow, item.title, item.slug, item.categoryLabel]
      .join(" ")
      .toLocaleLowerCase("en");

    return terms.every((term) => searchable.includes(term));
  });
}

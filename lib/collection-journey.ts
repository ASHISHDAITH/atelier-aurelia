import type { Collection } from "@/lib/catalogue";

export type CollectionJourney = {
  previous: Collection;
  current: Collection;
  next: Collection;
  position: number;
  total: number;
  previousWraps: boolean;
  nextWraps: boolean;
};

/**
 * Resolve the collection sequence as a deliberate loop, so a visitor can move
 * in either direction without falling out of the editorial index.
 */
export function getCollectionJourney(
  orderedCollections: readonly Collection[],
  currentSlug: string,
): CollectionJourney | null {
  if (orderedCollections.length < 2) return null;

  const position = orderedCollections.findIndex((collection) => collection.slug === currentSlug);
  if (position < 0) return null;

  const total = orderedCollections.length;
  const previousIndex = (position - 1 + total) % total;
  const nextIndex = (position + 1) % total;
  const current = orderedCollections[position];
  const previous = orderedCollections[previousIndex];
  const next = orderedCollections[nextIndex];

  if (!current || !previous || !next) return null;

  return {
    previous,
    current,
    next,
    position: position + 1,
    total,
    previousWraps: position === 0,
    nextWraps: position === total - 1,
  };
}

import Link from "next/link";
import type { Collection } from "@/lib/catalogue";

export function RelatedCollections({
  currentSlug,
  collections,
}: {
  currentSlug: string;
  collections: readonly Collection[];
}) {
  return (
    <nav aria-label="Explore other editorial collections" className="collection-neighbours section-wrap">
      <p className="eyebrow">Continue exploring</p>
      <div>
        {collections
          .filter((item) => item.slug !== currentSlug)
          .map((item) => (
            <Link href={`/collections/${item.slug}`} key={item.slug}>
              {item.label}
              <span aria-hidden="true">→</span>
            </Link>
          ))}
      </div>
    </nav>
  );
}

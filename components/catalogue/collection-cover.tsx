import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Collection } from "@/lib/catalogue";
import type { FreeEditorialAsset } from "@/lib/free-editorial-media";

export function CollectionCover({
  collection,
  coverAsset,
  studyCount,
}: {
  collection: Collection;
  coverAsset?: FreeEditorialAsset;
  studyCount: number;
}) {
  const coverImage = coverAsset?.image;
  const coverStyle = coverAsset
    ? ({
        "--collection-image-position-desktop": coverAsset.focalPoint.desktop,
        "--collection-image-position-mobile": coverAsset.focalPoint.mobile,
      } as CSSProperties)
    : undefined;

  const isGiftCollection = collection.slug === "gifts";
  const isHighJewelleryCollection = collection.slug === "high-jewellery";

  return (
    <section
      aria-labelledby="collection-title"
      className={`collection-hero collection-hero--${collection.slug}${coverImage ? "" : " collection-hero--no-image"}${isGiftCollection ? " collection-hero--gifts" : ""}${isHighJewelleryCollection ? " collection-hero--high-jewellery" : ""}`}
      data-collection={collection.slug}
    >
      {coverImage ? (
        <div className="collection-hero-image">
          <Image alt="" fetchPriority="high" fill preload sizes="100vw" src={coverImage} style={coverStyle} />
        </div>
      ) : null}
      <div className="collection-hero-shade" />
      <div className="collection-hero-copy">
        <p className="eyebrow">{collection.eyebrow}</p>
        <h1 id="collection-title">{collection.title}</h1>
        <p>{collection.introduction}</p>
        <Link className="text-link text-link--light" href="#collection-story-heading">
          Explore curated studies <span aria-hidden="true">→</span>
        </Link>
      </div>
      <p className="collection-hero-index">
        {studyCount} editorial {studyCount === 1 ? "study" : "studies"} · {collection.label}
      </p>
    </section>
  );
}

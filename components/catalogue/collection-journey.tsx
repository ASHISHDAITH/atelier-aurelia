import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Collection } from "@/lib/catalogue";
import { getCollectionJourney } from "@/lib/collection-journey";
import { getCanonicalCollectionCoverAsset } from "@/lib/free-editorial-media";
import styles from "./collection-journey.module.css";

function JourneyCard({
  collection,
  asset,
  direction,
  index,
  wraps,
}: {
  collection: Collection;
  asset?: ReturnType<typeof getCanonicalCollectionCoverAsset>;
  direction: "previous" | "next";
  index: number;
  wraps: boolean;
}) {
  const isNext = direction === "next";
  const eyebrow = isNext
    ? wraps ? "Begin again" : "Continue to"
    : wraps ? "Return to the final chapter" : "Previously";

  return (
    <Link
      aria-label={`${isNext ? "Next" : "Previous"} collection: ${collection.label}`}
      className={`${styles.card} ${isNext ? styles.cardNext : styles.cardPrevious}`}
      href={`/collections/${collection.slug}`}
    >
      <span className={styles.cardMedia}>
        {asset ? (
          <Image
            alt=""
            fill
            sizes="(max-width: 680px) 44vw, (max-width: 1100px) 38vw, 30vw"
            src={asset.image}
            style={{ "--journey-image-position": asset.focalPoint.desktop, "--journey-image-position-mobile": asset.focalPoint.mobile } as CSSProperties}
          />
        ) : <span className={styles.mediaFallback} aria-hidden="true" />}
        <span className={styles.cardIndex}>{String(index).padStart(2, "0")}</span>
        <span aria-hidden="true" className={styles.cardArrow}>{isNext ? "↗" : "↖"}</span>
      </span>
      <span className={styles.cardCopy}>
        <span className={styles.cardEyebrow}>{eyebrow}</span>
        <span className={styles.cardTitle}>{collection.label}</span>
        <span className={styles.cardAction}>{isNext ? "Next chapter" : "Previous chapter"}</span>
      </span>
    </Link>
  );
}

export function CollectionJourney({
  collections,
  currentSlug,
}: {
  collections: readonly Collection[];
  currentSlug: string;
}) {
  const journey = getCollectionJourney(collections, currentSlug);
  if (!journey) return null;

  const previousCover = getCanonicalCollectionCoverAsset(journey.previous.slug);
  const nextCover = getCanonicalCollectionCoverAsset(journey.next.slug);
  const progress = (journey.position / journey.total) * 100;

  return (
    <nav aria-label="Journey through collections" className={styles.journey}>
      <div className={styles.inner}>
        <div className={styles.masthead}>
          <div>
            <p className={styles.eyebrow}>The collection index</p>
            <h2>One chapter leads to another.</h2>
          </div>
          <p className={styles.position} aria-label={`Collection ${journey.position} of ${journey.total}`}>
            <span>{String(journey.position).padStart(2, "0")}</span>
            <i aria-hidden="true">/</i>
            {String(journey.total).padStart(2, "0")}
          </p>
        </div>

        <div
          aria-label={`Collection ${journey.position} of ${journey.total}`}
          className={styles.progressTrack}
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={journey.total}
          aria-valuenow={journey.position}
          style={{ "--journey-progress": `${progress}%` } as CSSProperties}
        >
          <span className={styles.progressFill} />
          <span className={styles.progressMarker} />
        </div>

        <div className={styles.routeLabels} aria-hidden="true">
          <span>Previous</span><span>Current chapter · {journey.current.label}</span><span>Next</span>
        </div>

        <div className={styles.cards}>
          <JourneyCard
            collection={journey.previous}
            asset={previousCover}
            direction="previous"
            index={journey.previous === journey.current ? journey.total : journey.position === 1 ? journey.total : journey.position - 1}
            wraps={journey.previousWraps}
          />
          <JourneyCard
            collection={journey.next}
            asset={nextCover}
            direction="next"
            index={journey.nextWraps ? 1 : journey.position === journey.total ? 1 : journey.position + 1}
            wraps={journey.nextWraps}
          />
        </div>

        <div className={styles.indexLinkWrap}>
          <Link className={styles.indexLink} href="/collections">Return to all collections <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </nav>
  );
}

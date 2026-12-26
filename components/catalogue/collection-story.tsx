"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { Collection } from "@/lib/catalogue";
import type { FreeEditorialAsset } from "@/lib/free-editorial-media";
import { getCollectionStoryProfile } from "@/lib/collection-story";
import styles from "./collection-story.module.css";

type Props = {
  collection: Collection;
  assets: readonly FreeEditorialAsset[];
  coverAssetId?: string;
};

const ARCHIVE_INITIAL_COUNT = 8;

function Credit({ asset }: { asset: FreeEditorialAsset }) {
  return (
    <div className={styles.credit}>
      <span>{asset.id} <i aria-hidden="true">/</i> {asset.contributor}</span>
      <span className={styles.creditLinks}>
        <a href={asset.sourcePage} rel="noreferrer" target="_blank">Source <span aria-hidden="true">↗</span></a>
        <a href={asset.licenseUrl} rel="noreferrer" target="_blank">Licence <span aria-hidden="true">↗</span></a>
      </span>
    </div>
  );
}

function Plate({ asset, index, size = "standard" }: { asset: FreeEditorialAsset; index: number; size?: "standard" | "large" | "tall" }) {
  return (
    <figure className={`${styles.plate} ${styles[`plate--${size}`]}`}>
      <div className={styles.imageFrame}>
        <Image
          alt={asset.alt}
          fill
          sizes={size === "large" ? "(max-width: 760px) 94vw, 72vw" : "(max-width: 760px) 94vw, (max-width: 1100px) 46vw, 32vw"}
          src={asset.image}
          style={{ "--story-image-position": asset.focalPoint.desktop, "--story-image-position-mobile": asset.focalPoint.mobile } as CSSProperties}
        />
        <span aria-hidden="true" className={styles.plateNumber}>{String(index).padStart(2, "0")}</span>
      </div>
      <figcaption className={styles.caption}>
        <p>{asset.alt}</p>
        <Credit asset={asset} />
      </figcaption>
    </figure>
  );
}

export function CollectionStory({ collection, assets, coverAssetId }: Props) {
  const [expanded, setExpanded] = useState(false);
  const profile = getCollectionStoryProfile(collection.slug);
  const storyAssets = assets.filter((asset) => asset.id !== coverAssetId).slice(0, 3);
  const archiveAssets = assets.filter((asset) => asset.id !== coverAssetId && !storyAssets.some((item) => item.id === asset.id));
  const visibleArchive = expanded ? archiveAssets : archiveAssets.slice(0, ARCHIVE_INITIAL_COUNT);
  const layoutClass = styles[`layout--${profile.layout}`];

  return (
    <section
      aria-labelledby="collection-story-heading"
      className={`${styles.story} ${layoutClass}`}
      data-collection-story={collection.slug}
      data-theme={profile.theme}
    >
      <div className={styles.storyHead}>
        <div className={styles.chapterLine}>
          <span>01</span><span>{profile.chapter}</span><span className={styles.line} aria-hidden="true" />
          <span>{collection.label}</span>
        </div>
        <div className={styles.headingGrid}>
          <h2 id="collection-story-heading">{profile.heading}</h2>
          <div className={styles.introAside}>
            <p>{profile.introduction}</p>
            <span>{profile.note}</span>
          </div>
        </div>
      </div>

      {storyAssets.length > 0 ? (
        <div className={styles.storyGallery}>
          {profile.layout === "sequence" ? (
            <div className={styles.sequence}>
              {storyAssets.map((asset, index) => (
                <div className={styles.sequenceItem} key={asset.id}>
                  <div className={styles.sequenceLabel}><span>0{index + 1}</span><span>{["First impression", "Closer detail", "The final frame"][index]}</span></div>
                  <Plate asset={asset} index={index + 1} size={index === 1 ? "tall" : "standard"} />
                </div>
              ))}
            </div>
          ) : profile.layout === "diptych" ? (
            <div className={styles.diptych}>
              {storyAssets.slice(0, 2).map((asset, index) => <Plate asset={asset} index={index + 1} size={index === 0 ? "tall" : "standard"} key={asset.id} />)}
              {storyAssets[2] ? <Plate asset={storyAssets[2]} index={3} size="large" /> : null}
            </div>
          ) : profile.layout === "monumental" ? (
            <div className={styles.monumental}>
              <Plate asset={storyAssets[0]} index={1} size="large" />
              <div className={styles.monumentalFoot}>
                {storyAssets.slice(1).map((asset, index) => <Plate asset={asset} index={index + 2} key={asset.id} size="standard" />)}
              </div>
            </div>
          ) : profile.layout === "archive" ? (
            <div className={styles.archiveLead}>
              {storyAssets.map((asset, index) => <Plate asset={asset} index={index + 1} key={asset.id} size={index === 0 ? "large" : "standard"} />)}
            </div>
          ) : profile.layout === "material" ? (
            <div className={styles.materialStudy}>
              <Plate asset={storyAssets[0]} index={1} size="large" />
              <div>{storyAssets.slice(1).map((asset, index) => <Plate asset={asset} index={index + 2} key={asset.id} />)}</div>
            </div>
          ) : profile.layout === "portrait" ? (
            <div className={styles.portrait}>
              <Plate asset={storyAssets[0]} index={1} size="tall" />
              <div className={styles.portraitSide}>
                <p className={styles.verticalNote} aria-hidden="true">{profile.note}</p>
                {storyAssets.slice(1).map((asset, index) => <Plate asset={asset} index={index + 2} key={asset.id} />)}
              </div>
            </div>
          ) : (
            <div className={styles.cabinet}>
              {storyAssets.map((asset, index) => <Plate asset={asset} index={index + 1} key={asset.id} />)}
            </div>
          )}
        </div>
      ) : (
        <div className={styles.emptyArchive}>
          <span>Archive entry</span>
          <p>Visual references are being reviewed for this chapter.</p>
        </div>
      )}

      <div className={styles.archiveHeader}>
        <div><span>02 / The archive</span><h3>Further looking.</h3></div>
        <p>{assets.length} cleared editorial {assets.length === 1 ? "reference" : "references"}. Each image retains its source and licence record.</p>
      </div>
      {visibleArchive.length ? (
        <div className={styles.archiveGrid}>
          {visibleArchive.map((asset, index) => <Plate asset={asset} index={index + storyAssets.length + 1} key={asset.id} />)}
        </div>
      ) : null}
      {archiveAssets.length > ARCHIVE_INITIAL_COUNT ? (
        <div className={styles.archiveAction}>
          <button aria-expanded={expanded} onClick={() => setExpanded((value) => !value)} type="button">
            {expanded ? "Return to the edit" : `View the complete archive · ${archiveAssets.length} images`}
            <span aria-hidden="true">{expanded ? "↑" : "↓"}</span>
          </button>
        </div>
      ) : null}
      <p className={styles.disclaimer}>Editorial and museum imagery only. Depicted objects are not represented as AELORAN inventory. Material, stone, origin, grade, dimensions, price, availability and product specifications are not inferred from photographs.</p>
    </section>
  );
}

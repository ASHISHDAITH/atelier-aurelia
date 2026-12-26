"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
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

function Plate({
  asset,
  index,
  total,
  onOpen,
  size = "standard",
}: {
  asset: FreeEditorialAsset;
  index: number;
  total: number;
  onOpen: (asset: FreeEditorialAsset) => void;
  size?: "standard" | "large" | "tall";
}) {
  return (
    <figure className={`${styles.plate} ${styles[`plate--${size}`]}`}>
      <div className={styles.imageFrame}>
        <button
          aria-label={`Open image ${index} of ${total}: ${asset.alt}`}
          className={styles.imageTrigger}
          onClick={() => onOpen(asset)}
          type="button"
        >
          <Image
            alt={asset.alt}
            fill
            sizes={size === "large" ? "(max-width: 760px) 94vw, 72vw" : "(max-width: 760px) 94vw, (max-width: 1100px) 46vw, 32vw"}
            src={asset.image}
            style={{ "--story-image-position": asset.focalPoint.desktop, "--story-image-position-mobile": asset.focalPoint.mobile } as CSSProperties}
          />
          <span aria-hidden="true" className={styles.plateNumber}>{String(index).padStart(2, "0")}</span>
          <span className={styles.viewHint}>View image <span aria-hidden="true">↗</span></span>
        </button>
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
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const profile = getCollectionStoryProfile(collection.slug);
  const viewerAssets = assets.filter((asset) => asset.id !== coverAssetId);
  const storyAssets = viewerAssets.slice(0, 3);
  const archiveAssets = viewerAssets.slice(storyAssets.length);
  const visibleArchive = expanded ? archiveAssets : archiveAssets.slice(0, ARCHIVE_INITIAL_COUNT);
  const activeAsset = activeIndex === null ? undefined : viewerAssets[activeIndex];
  const layoutClass = styles[`layout--${profile.layout}`];

  useEffect(() => {
    if (activeIndex !== null && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
    if (activeIndex === null && dialogRef.current?.open) {
      dialogRef.current.close();
    }
  }, [activeIndex]);

  const openViewer = (asset: FreeEditorialAsset) => {
    const nextIndex = viewerAssets.findIndex((item) => item.id === asset.id);
    if (nextIndex < 0) return;
    setActiveIndex(nextIndex);
  };

  const closeViewer = () => setActiveIndex(null);
  const showPrevious = () => setActiveIndex((current) => current === null ? null : (current - 1 + viewerAssets.length) % viewerAssets.length);
  const showNext = () => setActiveIndex((current) => current === null ? null : (current + 1) % viewerAssets.length);

  const handleViewerKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    }
  };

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
                  <Plate asset={asset} index={index + 1} total={viewerAssets.length} onOpen={openViewer} size={index === 1 ? "tall" : "standard"} />
                </div>
              ))}
            </div>
          ) : profile.layout === "diptych" ? (
            <div className={styles.diptych}>
              {storyAssets.slice(0, 2).map((asset, index) => <Plate asset={asset} index={index + 1} total={viewerAssets.length} onOpen={openViewer} size={index === 0 ? "tall" : "standard"} key={asset.id} />)}
              {storyAssets[2] ? <Plate asset={storyAssets[2]} index={3} total={viewerAssets.length} onOpen={openViewer} size="large" /> : null}
            </div>
          ) : profile.layout === "monumental" ? (
            <div className={styles.monumental}>
              <Plate asset={storyAssets[0]} index={1} total={viewerAssets.length} onOpen={openViewer} size="large" />
              <div className={styles.monumentalFoot}>
                {storyAssets.slice(1).map((asset, index) => <Plate asset={asset} index={index + 2} total={viewerAssets.length} onOpen={openViewer} key={asset.id} size="standard" />)}
              </div>
            </div>
          ) : profile.layout === "archive" ? (
            <div className={styles.archiveLead}>
              {storyAssets.map((asset, index) => <Plate asset={asset} index={index + 1} total={viewerAssets.length} onOpen={openViewer} key={asset.id} size={index === 0 ? "large" : "standard"} />)}
            </div>
          ) : profile.layout === "material" ? (
            <div className={styles.materialStudy}>
              <Plate asset={storyAssets[0]} index={1} total={viewerAssets.length} onOpen={openViewer} size="large" />
              <div>{storyAssets.slice(1).map((asset, index) => <Plate asset={asset} index={index + 2} total={viewerAssets.length} onOpen={openViewer} key={asset.id} />)}</div>
            </div>
          ) : profile.layout === "portrait" ? (
            <div className={styles.portrait}>
              <Plate asset={storyAssets[0]} index={1} total={viewerAssets.length} onOpen={openViewer} size="tall" />
              <div className={styles.portraitSide}>
                <p className={styles.verticalNote} aria-hidden="true">{profile.note}</p>
                {storyAssets.slice(1).map((asset, index) => <Plate asset={asset} index={index + 2} total={viewerAssets.length} onOpen={openViewer} key={asset.id} />)}
              </div>
            </div>
          ) : (
            <div className={styles.cabinet}>
              {storyAssets.map((asset, index) => <Plate asset={asset} index={index + 1} total={viewerAssets.length} onOpen={openViewer} key={asset.id} />)}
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
        <p>{viewerAssets.length} cleared editorial {viewerAssets.length === 1 ? "reference" : "references"}. Each image retains its source and licence record.</p>
      </div>
      {visibleArchive.length ? (
        <div className={styles.archiveGrid}>
          {visibleArchive.map((asset, index) => <Plate asset={asset} index={index + storyAssets.length + 1} total={viewerAssets.length} onOpen={openViewer} key={asset.id} />)}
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

      <dialog
        aria-labelledby="collection-viewer-caption"
        aria-describedby="collection-viewer-disclaimer"
        className={styles.viewer}
        onCancel={closeViewer}
        onClose={() => setActiveIndex(null)}
        onKeyDown={handleViewerKeyDown}
        onClick={(event) => { if (event.target === event.currentTarget) closeViewer(); }}
        ref={dialogRef}
      >
        {activeAsset ? (
          <div className={styles.viewerLayout}>
            <div className={styles.viewerTopline}>
              <span>{collection.label} <i aria-hidden="true">/</i> Visual archive</span>
              <span aria-live="polite" aria-atomic="true">{String((activeIndex ?? 0) + 1).padStart(2, "0")} / {String(viewerAssets.length).padStart(2, "0")}</span>
              <button aria-label="Close image viewer" className={styles.viewerClose} onClick={closeViewer} type="button">Close <span aria-hidden="true">×</span></button>
            </div>
            <div className={styles.viewerBody}>
              <div className={styles.viewerImagePanel}>
                <Image
                  alt=""
                  className={styles.viewerImage}
                  fill
                  loading="eager"
                  sizes="(max-width: 760px) 100vw, 76vw"
                  src={activeAsset.image}
                  key={activeAsset.id}
                  style={{ "--story-image-position": activeAsset.focalPoint.desktop, "--story-image-position-mobile": activeAsset.focalPoint.mobile } as CSSProperties}
                />
                <button aria-label="Previous image" className={`${styles.viewerStep} ${styles.viewerPrevious}`} onClick={showPrevious} type="button"><span aria-hidden="true">←</span></button>
                <button aria-label="Next image" className={`${styles.viewerStep} ${styles.viewerNext}`} onClick={showNext} type="button"><span aria-hidden="true">→</span></button>
              </div>
              <aside className={styles.viewerDetails}>
                <span className={styles.viewerEyebrow}>Editorial reference · {activeAsset.id}</span>
                <h2 id="collection-viewer-caption">{activeAsset.alt}</h2>
                <div className={styles.viewerCredit}><span>Image source</span><p>{activeAsset.contributor}</p></div>
                <div className={styles.viewerLinks}>
                  <a href={activeAsset.sourcePage} rel="noreferrer" target="_blank">View original source <span aria-hidden="true">↗</span></a>
                  <a href={activeAsset.licenseUrl} rel="noreferrer" target="_blank">Read image licence <span aria-hidden="true">↗</span></a>
                </div>
                <p className={styles.viewerDisclaimer} id="collection-viewer-disclaimer">Editorial image only. It does not represent verified AELORAN stock or establish product materials, origin or specifications.</p>
                <div className={styles.viewerKeyboardHint}>Use ← and → to browse · Esc to close</div>
              </aside>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}

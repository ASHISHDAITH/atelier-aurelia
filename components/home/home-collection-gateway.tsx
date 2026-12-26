import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { collections } from "@/lib/catalogue";
import { getCanonicalCollectionCoverAsset, getFreeEditorialAssetsForCollection } from "@/lib/free-editorial-media";
import styles from "./home-collection-gateway.module.css";

const featuredRoutes = ["jewellery", "women", "men", "gifts", "high-jewellery"] as const;
const routeNotes: Record<(typeof featuredRoutes)[number], string> = {
  jewellery: "The full visual index, with fifteen collection chapters.",
  women: "A point of view, expressed through line and proportion.",
  men: "Form, gesture and a quieter architectural language.",
  gifts: "A considered visual sequence about the art of giving.",
  "high-jewellery": "Scale, presence and details made for closer looking.",
};

export function HomeCollectionGateway() {
  const items = featuredRoutes.flatMap((slug, index) => {
    const collection = collections.find((entry) => entry.slug === slug);
    const asset = getCanonicalCollectionCoverAsset(slug);
    if (!collection || !asset || asset.publicationStatus !== "approved-editorial-use") return [];

    return [{
      slug,
      label: collection.label,
      eyebrow: collection.eyebrow,
      title: collection.title,
      position: index + 1,
      image: asset.image,
      alt: asset.alt,
      focalPoint: asset.focalPoint,
      referenceCount: getFreeEditorialAssetsForCollection(slug).length,
      note: routeNotes[slug],
    }];
  });

  return (
    <section aria-labelledby="home-collection-gateway-title" className={`${styles.section} collection-paths`} id="collection-paths">
      <div className="section-wrap">
        <header className={styles.heading}>
          <div>
            <p className={styles.eyebrow}>Enter the collection index · 15 chapters</p>
            <h2 id="home-collection-gateway-title">Find your point<br />of <em>view.</em></h2>
          </div>
          <div className={styles.headingAside}>
            <p>Begin with a broad visual index or follow a more personal line. Each chapter opens its own editorial page; verified product records remain separate.</p>
            <Link className={styles.allCollections} href="/collections">Browse all 15 collections <span aria-hidden="true">↗</span></Link>
          </div>
        </header>

        <nav aria-label="Featured collection chapters" className={styles.grid}>
          {items.map((item) => {
            const featured = item.slug === "jewellery";
            return (
              <Link className={`${styles.card} ${featured ? styles.cardFeatured : ""}`} href={`/collections/${item.slug}`} key={item.slug}>
                <span className={styles.media}>
                  <Image
                    alt=""
                    fill
                    sizes={featured ? "(max-width: 767px) 92vw, (max-width: 1100px) 62vw, 48vw" : "(max-width: 767px) 44vw, (max-width: 1100px) 30vw, 23vw"}
                    src={item.image}
                    style={{ "--home-image-position": item.focalPoint.desktop, "--home-image-position-mobile": item.focalPoint.mobile } as CSSProperties}
                  />
                  <span aria-hidden="true" className={styles.imageShade} />
                  <span className={styles.imageMeta}><span>{String(item.position).padStart(2, "0")}</span><span>{item.referenceCount} visual references</span></span>
                  <span aria-hidden="true" className={styles.cardArrow}>↗</span>
                </span>
                <span className={styles.cardCopy}>
                  <span className={styles.cardEyebrow}>{item.eyebrow}</span>
                  <strong>{item.label}</strong>
                  <span className={styles.cardTitle}>{item.title}</span>
                  <span className={styles.cardNote}>{item.note}</span>
                  <span className={styles.cardAction}>Enter chapter <span aria-hidden="true">→</span></span>
                </span>
              </Link>
            );
          })}
        </nav>

        <p className={styles.disclaimer}>Editorial navigation only. Images are visual references, not verified AELORAN inventory. Appearance does not confirm gemstone identity, material, origin, grade or product specifications.</p>
      </div>
    </section>
  );
}

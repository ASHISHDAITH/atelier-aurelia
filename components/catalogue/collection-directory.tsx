"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type CSSProperties } from "react";
import {
  collectionDirectoryCategories,
  filterCollectionDirectoryItems,
  type CollectionDirectoryCategoryId,
  type CollectionDirectoryItem,
} from "@/lib/collection-directory";
import styles from "./collection-directory.module.css";

export function CollectionDirectory({ items }: { items: readonly CollectionDirectoryItem[] }) {
  const [activeCategory, setActiveCategory] = useState<CollectionDirectoryCategoryId>("all");
  const [query, setQuery] = useState("");
  const visibleItems = useMemo(
    () => filterCollectionDirectoryItems(items, activeCategory, query),
    [items, activeCategory, query],
  );
  const categoryCounts = useMemo(() => {
    const counts = new Map<CollectionDirectoryCategoryId, number>([["all", items.length]]);
    for (const item of items) counts.set(item.categoryId, (counts.get(item.categoryId) ?? 0) + 1);
    return counts;
  }, [items]);
  const hasFilters = activeCategory !== "all" || query.trim().length > 0;

  return (
    <section aria-labelledby="existing-collections-title" className={`${styles.directory} existing-collections section-wrap`} id="existing-collections">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div>
            <p className={styles.eyebrow}>The visual index · {String(items.length).padStart(2, "0")} chapters</p>
            <h2 id="existing-collections-title">Find your next <em>chapter.</em></h2>
          </div>
          <p>Choose a visual direction, browse by theme or search the archive. Each cover leads to its own editorial page; the groupings describe page themes, not verified materials or stock.</p>
        </div>

        <div className={styles.controls}>
          <form className={styles.search} onSubmit={(event) => event.preventDefault()} role="search">
            <label className={styles.searchLabel} htmlFor="collection-directory-search">Find a collection</label>
            <div className={styles.searchField}>
              <span aria-hidden="true" className={styles.searchIcon}>⌕</span>
              <input
                autoComplete="off"
                id="collection-directory-search"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search name, theme or subject"
                type="search"
                value={query}
              />
              {query ? <button aria-label="Clear collection search" onClick={() => setQuery("")} type="button">×</button> : null}
            </div>
          </form>

          <div aria-label="Filter collections by theme" className={styles.filters} role="group">
            {collectionDirectoryCategories.map((category) => {
              const selected = activeCategory === category.id;
              const count = categoryCounts.get(category.id) ?? 0;
              return (
                <button
                  aria-pressed={selected}
                  className={`${styles.filter} ${selected ? styles.filterActive : ""}`}
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  type="button"
                >
                  <span>{category.label}</span><small>{String(count).padStart(2, "0")}</small>
                </button>
              );
            })}
          </div>
        </div>

        <div aria-atomic="true" aria-live="polite" className={styles.resultLine}>
          <p><strong>{String(visibleItems.length).padStart(2, "0")}</strong> {visibleItems.length === 1 ? "collection" : "collections"} <span>in the index</span></p>
          {hasFilters ? <button onClick={() => { setActiveCategory("all"); setQuery(""); }} type="button">Reset filters <span aria-hidden="true">↺</span></button> : <span className={styles.resultHint}>Select a cover to enter its chapter</span>}
        </div>

        {visibleItems.length ? (
          <nav aria-label="Browse collection pages" className={styles.grid}>
            {visibleItems.map((item, index) => {
              const featured = index === 0 && visibleItems.length > 3;
              return (
                <Link
                  className={`${styles.card} ${featured ? styles.cardFeatured : ""}`}
                  href={`/collections/${item.slug}`}
                  key={item.slug}
                >
                  <span className={styles.cardMedia}>
                    {item.image ? (
                      <Image
                        alt=""
                        fill
                        sizes={featured ? "(max-width: 767px) 92vw, (max-width: 1199px) 62vw, 48vw" : "(max-width: 767px) 44vw, (max-width: 1199px) 31vw, 24vw"}
                        src={item.image}
                        style={{ "--directory-image-position": item.focalPoint.desktop, "--directory-image-position-mobile": item.focalPoint.mobile } as CSSProperties}
                      />
                    ) : <span aria-hidden="true" className={styles.imageFallback} />}
                    <span aria-hidden="true" className={styles.imageShade} />
                    <span className={styles.imageTopline}><span>{String(item.position).padStart(2, "0")}</span><span>{item.categoryLabel}</span></span>
                    <span aria-hidden="true" className={styles.imageArrow}>↗</span>
                  </span>
                  <span className={styles.cardCopy}>
                    <span className={styles.cardEyebrow}>{item.eyebrow}</span>
                    <strong>{item.label}</strong>
                    <span className={styles.cardTitle}>{item.title}</span>
                    <span className={styles.cardFooter}>
                      <span>{item.referenceCount} visual {item.referenceCount === 1 ? "reference" : "references"}</span>
                      <span>Explore chapter <i aria-hidden="true">→</i></span>
                    </span>
                  </span>
                </Link>
              );
            })}
          </nav>
        ) : (
          <div className={styles.emptyState}>
            <p className={styles.eyebrow}>No matching chapter</p>
            <h3>Try a different name or theme.</h3>
            <p>There are no collections matching this search. Clear the filters to return to the full index.</p>
            <button onClick={() => { setActiveCategory("all"); setQuery(""); }} type="button">Show all collections <span aria-hidden="true">↗</span></button>
          </div>
        )}

        <p className={styles.disclaimer}>Editorial navigation only. Images are visual references, not verified AELORAN inventory. Colour and appearance do not confirm gemstone identity, metal, origin, grade or product specifications.</p>
      </div>
    </section>
  );
}

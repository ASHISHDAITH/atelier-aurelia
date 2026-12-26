"use client";

import { useEffect, useState } from "react";
import styles from "./collection-atlas.module.css";

type Chapter = {
  id: string;
  number: string;
  label: string;
};

const chapters: readonly Chapter[] = [
  { id: "discover-by-wearer", number: "01", label: "Wearer" },
  { id: "discover-by-occasion", number: "02", label: "Occasion" },
  { id: "discover-by-expression", number: "03", label: "Expression" },
  { id: "the-current-edit", number: "04", label: "Current Edit" },
  { id: "editorial-cross-filter", number: "05", label: "Explore" },
  { id: "existing-collections", number: "06", label: "Collections" },
  { id: "house-heritage", number: "07", label: "Heritage" },
];

export function CollectionAtlas() {
  const [activeId, setActiveId] = useState(chapters[0].id);

  useEffect(() => {
    let frame = 0;

    const updateActiveChapter = () => {
      const marker = Math.min(window.innerHeight * 0.34, 280);
      let nextActive = chapters[0].id;

      for (const chapter of chapters) {
        const section = document.getElementById(chapter.id);
        if (!section) continue;
        if (section.getBoundingClientRect().top <= marker) nextActive = chapter.id;
        else break;
      }

      setActiveId((current) => current === nextActive ? current : nextActive);
    };

    const scheduleUpdate = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActiveChapter);
    };

    updateActiveChapter();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    const navigation = document.querySelector<HTMLElement>(`[aria-label="Collection chapters"]`);
    const activeLink = navigation?.querySelector<HTMLElement>(`[aria-current="location"]`);
    activeLink?.scrollIntoView({ block: "nearest", inline: "center", behavior: "auto" });
  }, [activeId]);

  const activeIndex = Math.max(0, chapters.findIndex((chapter) => chapter.id === activeId));
  const activeChapter = chapters[activeIndex];

  return (
    <div className={styles.atlas}>
      <div className={styles.inner}>
        <div aria-hidden="true" className={styles.signature}>
          <span>COLLECTION ATLAS</span>
          <strong>{activeChapter.number}<i>/</i>07</strong>
        </div>
        <nav aria-label="Collection chapters" className={styles.navigation}>
          {chapters.map((chapter) => {
            const active = chapter.id === activeId;
            return (
              <a
                aria-current={active ? "location" : undefined}
                className={`${styles.chapter}${active ? ` ${styles.active}` : ""}`}
                href={`#${chapter.id}`}
                key={chapter.id}
                onClick={() => setActiveId(chapter.id)}
              >
                <span aria-hidden="true" className={styles.number}>{chapter.number}</span>
                <span className={styles.label}>{chapter.label}</span>
              </a>
            );
          })}
        </nav>
      </div>
      <span aria-hidden="true" className={styles.progressTrack}>
        <span className={styles.progressFill} style={{ width: `${((activeIndex + 1) / chapters.length) * 100}%` }} />
      </span>
    </div>
  );
}

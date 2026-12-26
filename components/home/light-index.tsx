"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "./light-index.module.css";

export type LightStudy = {
  id: string;
  number: string;
  discipline: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  focalPoint: string;
  href: string;
  linkLabel: string;
};

export function LightIndex({ studies }: { studies: LightStudy[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = studies[activeIndex];

  if (!active) return null;

  return (
    <section aria-labelledby="light-index-title" className={styles.section} id="expressions">
      <div className="section-wrap">
        <div className={styles.heading}>
          <div>
            <p className={styles.eyebrow}>AELORAN · The Light Index</p>
            <h2 id="light-index-title">Four ways to read <em>light.</em></h2>
          </div>
          <p className={styles.intro}>
            A closer look at the decisions that give an object its presence: a bright edge, a measured line, a sculpted shadow, a remembered detail.
          </p>
        </div>

        <div className={styles.frame}>
          <figure aria-live="off" className={styles.imagePanel}>
            <Image
              key={active.id}
              alt={active.alt}
              className={styles.image}
              fill
              priority={false}
              sizes="(max-width: 767px) 92vw, (max-width: 1100px) 54vw, 55vw"
              src={active.image}
              style={{ objectPosition: active.focalPoint }}
            />
            <div aria-hidden="true" className={styles.imageVeil} />
            <figcaption className={styles.imageCaption}>
              <span>EDITORIAL STUDY</span>
              <span>{active.number} / 04</span>
            </figcaption>
          </figure>

          <div className={styles.panel}>
            <div className={styles.panelMeta}>
              <span>THE HOUSE OF LIGHT</span>
              <span>SELECT A STUDY</span>
            </div>

            <div aria-live="polite" aria-atomic="true" className={styles.studyCopy}>
              <p className={styles.discipline}>{active.number} / {active.discipline}</p>
              <h3>{active.title}</h3>
              <p className={styles.description}>{active.description}</p>
              <Link className={styles.cta} href={active.href}>
                {active.linkLabel}<span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div aria-label="Choose a light study" className={styles.selectorList} role="group">
              {studies.map((study, index) => {
                const selected = index === activeIndex;
                return (
                  <button
                    aria-pressed={selected}
                    className={`${styles.selector}${selected ? ` ${styles.selectorActive}` : ""}`}
                    key={study.id}
                    onClick={() => setActiveIndex(index)}
                    type="button"
                  >
                    <span className={styles.selectorNumber}>{study.number}</span>
                    <span className={styles.selectorName}>{study.discipline}</span>
                    <span aria-hidden="true" className={styles.selectorArrow}>{selected ? "—" : "↗"}</span>
                  </button>
                );
              })}
            </div>
            <p className={styles.disclaimer}>Images are editorial references, not representations of AELORAN inventory or verified product specifications.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

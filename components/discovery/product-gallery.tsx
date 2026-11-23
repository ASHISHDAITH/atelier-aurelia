"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { nextGalleryIndex } from "@/lib/discovery";
import type { ProductImage } from "./types";

export function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const safeImages = images.length ? images : [];
  const current = safeImages[active];
  if (!current) return <p className="product-gallery-empty">Approved product imagery is not available for this piece.</p>;

  const step = (direction: -1 | 1) => setActive((index) => nextGalleryIndex(index, direction, safeImages.length));

  return (
    <section aria-label={name + " image gallery"} className="product-gallery">
      <div className="product-gallery-main">
        <Image alt={current.alt} fill priority sizes="(max-width: 900px) 100vw, 58vw" src={current.src} />
        <button aria-label={"Enlarge " + name + " image"} className="gallery-zoom-trigger" onClick={() => dialogRef.current?.showModal()} type="button">View detail</button>
        {safeImages.length > 1 ? <div className="gallery-stepper">
          <button aria-label="Previous image" onClick={() => step(-1)} type="button">←</button>
          <span aria-live="polite">{String(active + 1).padStart(2, "0")} / {String(safeImages.length).padStart(2, "0")}</span>
          <button aria-label="Next image" onClick={() => step(1)} type="button">→</button>
        </div> : null}
      </div>
      {safeImages.length > 1 ? <div aria-label="Choose an image" className="product-gallery-thumbnails">
        {safeImages.map((image, index) => <button aria-current={index === active ? "true" : undefined} aria-label={"Show image " + (index + 1) + " of " + safeImages.length} className={index === active ? "is-active" : ""} key={image.id} onClick={() => setActive(index)} type="button"><Image alt="" fill sizes="6rem" src={image.src} /></button>)}
      </div> : null}
      <dialog aria-label={name + ", enlarged image"} className="gallery-zoom-dialog" onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }} onKeyDown={(event) => {
        if (event.key === "ArrowRight" && safeImages.length > 1) { event.preventDefault(); step(1); }
        if (event.key === "ArrowLeft" && safeImages.length > 1) { event.preventDefault(); step(-1); }
      }} onClose={() => setZoomed(false)} ref={dialogRef}>
        <button aria-label="Close enlarged image" className="dialog-close" onClick={() => dialogRef.current?.close()} type="button">×</button>
        <Image alt={current.alt} className={zoomed ? "is-zoomed" : ""} fill sizes="96vw" src={current.src} />
        <button aria-label={zoomed ? "Reduce image" : "Zoom in"} aria-pressed={zoomed} className="gallery-zoom-toggle" onClick={() => setZoomed((value) => !value)} type="button">{zoomed ? "−" : "+"}</button>
        {safeImages.length > 1 ? <div className="gallery-zoom-controls"><button aria-label="Previous image" onClick={() => step(-1)} type="button">←</button><button aria-label="Next image" onClick={() => step(1)} type="button">→</button></div> : null}
      </dialog>
    </section>
  );
}

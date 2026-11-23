"use client";

import { useRef } from "react";
import Link from "next/link";
import type { VerifiedProduct } from "@/lib/catalogue";
import type { ProductImage } from "./types";

export function QuickDossier({ product, image }: { product: VerifiedProduct; image: ProductImage }) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogId = "quick-dossier-" + product.productId;

  return (
    <>
      <button aria-haspopup="dialog" aria-controls={dialogId} className="dossier-trigger" onClick={() => dialogRef.current?.showModal()} ref={triggerRef} type="button">Quick dossier</button>
      <dialog aria-labelledby={dialogId + "-title"} className="dossier-dialog" id={dialogId} onClose={() => triggerRef.current?.focus()} ref={dialogRef}>
        <div className="dossier-dialog-inner">
          <button aria-label="Close quick dossier" className="dialog-close" onClick={() => dialogRef.current?.close()} type="button">×</button>
          <p className="eyebrow">A closer look · {product.sku}</p>
          <h2 id={dialogId + "-title"}>{product.name}</h2>
          <p>{product.seo.description}</p>
          <dl className="dossier-facts">
            <div><dt>Form</dt><dd>{product.itemType}</dd></div>
            {product.metal ? <div><dt>Material</dt><dd>{product.metal.material}{product.metal.purity ? " · " + product.metal.purity : ""}</dd></div> : null}
            {product.gemstones.map((stone) => <div key={stone.species + "-" + stone.evidenceId}><dt>Gemstone</dt><dd>{stone.species}{stone.grade ? " · " + stone.grade : ""}</dd></div>)}
          </dl>
          <p className="dossier-note">Details shown here come from approved catalogue records.</p>
          <Link className="text-link text-link--dark" href={"/products/" + product.slug} onClick={() => dialogRef.current?.close()}>Open full details <span aria-hidden="true">→</span></Link>
          <p className="dossier-image-note">{image.alt}</p>
        </div>
      </dialog>
    </>
  );
}

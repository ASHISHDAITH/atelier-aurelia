"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { BrandEmblem } from "@/components/layout/brand-emblem";
import { MAX_SELECTION_SIZE } from "@/lib/selection";
import type { SelectionProduct } from "./selection-provider";

type SelectionDrawerProps = {
  count: number;
  selectedProducts: SelectionProduct[];
  canCompare: boolean;
  remove: (id: string) => void;
  clear: () => void;
  close: () => void;
};

export function SelectionDrawer({
  count,
  selectedProducts,
  canCompare,
  remove,
  clear,
  close,
}: SelectionDrawerProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;

    if (!element.open) {
      element.showModal();
      element.querySelector<HTMLElement>("button, a[href]")?.focus();
    }

    return () => {
      if (element.open) element.close();
    };
  }, []);

  return (
    <dialog
      aria-labelledby="selection-drawer-title"
      className="selection-drawer"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      ref={dialog}
    >
      <div className="selection-drawer-heading">
        <div>
          <p className="eyebrow">A private edit</p>
          <h2 id="selection-drawer-title">
            Your selection <span>{count}/{MAX_SELECTION_SIZE}</span>
          </h2>
        </div>
        <button
          aria-label="Close selection"
          className="selection-close"
          onClick={close}
          type="button"
        >
          ×
        </button>
      </div>

      {selectedProducts.length ? (
        <ul className="selection-drawer-list">
          {selectedProducts.map(({ product, image }) => (
            <li key={product.productId}>
              <Link
                className="selection-thumb"
                href={`/products/${product.slug}`}
                onClick={close}
              >
                <Image alt={image.alt} fill sizes="4rem" src={image.src} />
              </Link>
              <div>
                <p className="product-sku">{product.sku}</p>
                <Link href={`/products/${product.slug}`} onClick={close}>
                  {product.name}
                </Link>
              </div>
              <button
                aria-label={`Remove ${product.name} from selection`}
                className="selection-remove"
                onClick={() => remove(product.productId)}
                type="button"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="selection-drawer-empty">
          <span aria-hidden="true" className="empty-mark"><BrandEmblem /></span>
          <p>No pieces selected yet.</p>
          <span>Verified creations will appear here when available.</span>
        </div>
      )}

      <p className="selection-privacy-note">
        Your selection is saved on this browser only. It is not sent to AELORAN.
      </p>

      <div className="selection-drawer-actions">
        {canCompare ? (
          <Link className="button button--dark" href="/selection/compare" onClick={close}>
            Compare selection
          </Link>
        ) : (
          <button className="button button--dark is-disabled" disabled type="button">
            Compare selection
          </button>
        )}
        <Link className="selection-view-link" href="/selection" onClick={close}>
          View selection
        </Link>
        {selectedProducts.length ? (
          <button className="selection-clear" onClick={clear} type="button">
            Clear selection
          </button>
        ) : null}
      </div>
    </dialog>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { BrandEmblem } from "@/components/layout/brand-emblem";
import type { VerifiedProduct } from "@/lib/catalogue";
import { addToSelection, clearSelection, getActiveProductIds, getComparisonProducts, MAX_SELECTION_SIZE, parseSelection, readSelection, removeFromSelection, SELECTION_STORAGE_KEY, writeSelection, type SelectionState } from "@/lib/selection";

export type SelectionProduct = { product: VerifiedProduct; image: { src: string; alt: string } };
type SelectionContextValue = {
  count: number;
  isReady: boolean;
  status: string;
  selectedIds: string[];
  products: VerifiedProduct[];
  selectedProducts: SelectionProduct[];
  canCompare: boolean;
  add: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  openDrawer: (trigger?: HTMLElement | null) => void;
  closeDrawer: () => void;
};

const SelectionContext = createContext<SelectionContextValue | null>(null);
export function useSelection() {
  const value = useContext(SelectionContext);
  if (!value) throw new Error("useSelection must be used within SelectionProvider");
  return value;
}

export function SelectionProvider({ children, products: items }: { children: ReactNode; products: SelectionProduct[] }) {
  const [state, setState] = useState<SelectionState>({ version: 1, productIds: [] });
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const products = useMemo(() => items.map(({ product }) => product), [items]);
  const activeIds = useMemo(() => getActiveProductIds(products), [products]);
  const selectedProducts = useMemo(() => {
    const orderedProducts = getComparisonProducts(state, products);
    return orderedProducts.flatMap((product) => {
      const item = items.find((candidate) => candidate.product.productId === product.productId);
      return item ? [item] : [];
    });
  }, [items, products, state]);

  useEffect(() => {
    let cancelled = false;
    let storage: Storage | null = null;
    try { storage = window.localStorage; } catch { /* Continue with in-memory state. */ }
    queueMicrotask(() => {
      if (cancelled) return;
      setState(readSelection(storage, activeIds));
      setReady(true);
    });
    const onStorage = (event: StorageEvent) => {
      if (event.key !== SELECTION_STORAGE_KEY && event.key !== null) return;
      setState(parseSelection(event.key === null ? null : event.newValue, activeIds));
    };
    window.addEventListener("storage", onStorage);
    return () => { cancelled = true; window.removeEventListener("storage", onStorage); };
  }, [activeIds]);

  useEffect(() => {
    if (!ready) return;
    let storage: Storage | null = null;
    try { storage = window.localStorage; } catch { /* The current state remains usable in memory. */ }
    writeSelection(storage, state);
  }, [ready, state]);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (drawerOpen && !element.open) {
      element.showModal();
      element.querySelector<HTMLElement>("button, a[href]")?.focus();
    }
    else if (!drawerOpen && element.open) {
      element.close();
      opener.current?.focus();
    }
  }, [drawerOpen]);

  const add = useCallback((id: string) => {
    const result = addToSelection(state, id, activeIds);
    setState(result.state);
    setStatus(result.changed && result.state.productIds.length === MAX_SELECTION_SIZE ? "Added to selection. Selection is full." : result.message);
  }, [state, activeIds]);
  const remove = useCallback((id: string) => {
    const result = removeFromSelection(state, id);
    setState(result.state);
    setStatus(result.message);
  }, [state]);
  const clear = useCallback(() => { setState(clearSelection()); setStatus("Selection cleared."); }, []);
  const openDrawer = useCallback((trigger?: HTMLElement | null) => { opener.current = trigger ?? document.activeElement as HTMLElement; setDrawerOpen(true); }, []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const value = useMemo<SelectionContextValue>(() => ({
    count: state.productIds.length, isReady: ready, status, selectedIds: state.productIds,
    products, selectedProducts, canCompare: selectedProducts.length >= 2,
    add, remove, clear, openDrawer, closeDrawer,
  }), [state, ready, status, products, selectedProducts, add, remove, clear, openDrawer, closeDrawer]);
  const canCompare = selectedProducts.length >= 2;

  return <SelectionContext.Provider value={value}>
    {children}
    <p className="selection-live-status" aria-live="polite" aria-atomic="true">{status}</p>
    <dialog aria-labelledby="selection-drawer-title" className="selection-drawer" onCancel={(event) => { event.preventDefault(); closeDrawer(); }} ref={dialog}>
      <div className="selection-drawer-heading">
        <div><p className="eyebrow">A private edit</p><h2 id="selection-drawer-title">Your selection <span>{state.productIds.length}/{MAX_SELECTION_SIZE}</span></h2></div>
        <button aria-label="Close selection" className="selection-close" onClick={closeDrawer} type="button">×</button>
      </div>
      {selectedProducts.length ? <ul className="selection-drawer-list">{selectedProducts.map(({ product, image }) => <li key={product.productId}>
        <Link className="selection-thumb" href={`/products/${product.slug}`} onClick={closeDrawer}><Image alt={image.alt} fill sizes="4rem" src={image.src} /></Link>
        <div><p className="product-sku">{product.sku}</p><Link href={`/products/${product.slug}`} onClick={closeDrawer}>{product.name}</Link></div>
        <button aria-label={`Remove ${product.name} from selection`} className="selection-remove" onClick={() => remove(product.productId)} type="button">Remove</button>
      </li>)}</ul> : <div className="selection-drawer-empty"><span aria-hidden="true" className="empty-mark"><BrandEmblem /></span><p>No pieces selected yet.</p><span>Verified creations will appear here when available.</span></div>}
      <p className="selection-privacy-note">Your selection is saved on this browser only. It is not sent to Atelier Aurelia.</p>
      <div className="selection-drawer-actions">
        {canCompare ? <Link className="button button--dark" href="/selection/compare" onClick={closeDrawer}>Compare selection</Link> : <button className="button button--dark is-disabled" disabled type="button">Compare selection</button>}
        <Link className="selection-view-link" href="/selection" onClick={closeDrawer}>View selection</Link>
        {selectedProducts.length ? <button className="selection-clear" onClick={clear} type="button">Clear selection</button> : null}
      </div>
    </dialog>
  </SelectionContext.Provider>;
}

export function SelectionTrigger({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const { count, openDrawer } = useSelection();
  return (
    <button className={`selection-trigger ${className}`} onClick={(event) => openDrawer(event.currentTarget)} type="button">
      <span>Selection</span>
      <span aria-hidden="true" className={`selection-count-pill${count > 0 ? " is-active" : ""}`}>
        {count}/{MAX_SELECTION_SIZE}
      </span>
      {compact ? <span className="sr-only"> saved pieces</span> : null}
    </button>
  );
}

export function AddToSelection({ product }: { product: VerifiedProduct }) {
  const { selectedIds, add, remove, count, products, isReady } = useSelection();
  const active = products.some((entry) => entry.productId === product.productId);
  if (!active) return null;
  const selected = selectedIds.includes(product.productId);
  const full = !selected && count >= MAX_SELECTION_SIZE;
  const fullNoteId = `selection-full-${product.productId}`;
  return <>
    <button aria-describedby={full ? fullNoteId : undefined} aria-pressed={selected} className="add-selection-button" disabled={!isReady || full} onClick={() => selected ? remove(product.productId) : add(product.productId)} type="button">{selected ? "Remove from Selection" : "Add to Selection"}</button>
    {full ? <span className="selection-capacity-note" id={fullNoteId}>Your selection is full. Remove a piece before adding another.</span> : null}
  </>;
}

"use client";

import dynamic from "next/dynamic";
import { createContext, startTransition, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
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

const SelectionDrawer = dynamic(
  () => import("./selection-drawer").then((module) => module.SelectionDrawer),
  { loading: () => null },
);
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
  const wasDrawerOpen = useRef(false);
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
    if (wasDrawerOpen.current && !drawerOpen) opener.current?.focus();
    wasDrawerOpen.current = drawerOpen;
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
  const openDrawer = useCallback((trigger?: HTMLElement | null) => { opener.current = trigger ?? document.activeElement as HTMLElement; startTransition(() => setDrawerOpen(true)); }, []);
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
    {drawerOpen ? (
      <SelectionDrawer
        canCompare={canCompare}
        clear={clear}
        close={closeDrawer}
        count={state.productIds.length}
        remove={remove}
        selectedProducts={selectedProducts}
      />
    ) : null}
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

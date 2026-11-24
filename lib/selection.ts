import { validateVerifiedProduct, type VerifiedProduct } from "./catalogue.ts";

export const SELECTION_STORAGE_KEY = "atelier-aurelia:private-selection:v1";
export const MAX_SELECTION_SIZE = 6;

export type SelectionState = { version: 1; productIds: string[] };
export type SelectionStorage = Pick<Storage, "getItem" | "setItem">;

export function getActiveProductIds(products: readonly VerifiedProduct[]): Set<string> {
  return new Set(products.filter((product) => product.status === "active" && validateVerifiedProduct(product as unknown as Record<string, unknown>).length === 0).map(({ productId }) => productId));
}

export function normalizeSelection(ids: readonly unknown[], activeIds: ReadonlySet<string>): SelectionState {
  const productIds: string[] = [];
  const seen = new Set<string>();
  for (const id of ids) {
    if (typeof id !== "string" || !activeIds.has(id) || seen.has(id)) continue;
    productIds.push(id);
    seen.add(id);
    if (productIds.length === MAX_SELECTION_SIZE) break;
  }
  return { version: 1, productIds };
}

export function parseSelection(raw: string | null, activeIds: ReadonlySet<string>): SelectionState {
  if (!raw || raw.length > 4096) return { version: 1, productIds: [] };
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) return { version: 1, productIds: [] };
    const record = parsed as { version?: unknown; productIds?: unknown };
    if (record.version !== 1 || !Array.isArray(record.productIds)) return { version: 1, productIds: [] };
    return normalizeSelection(record.productIds, activeIds);
  } catch {
    return { version: 1, productIds: [] };
  }
}

export function readSelection(storage: SelectionStorage | null, activeIds: ReadonlySet<string>): SelectionState {
  try { return parseSelection(storage?.getItem(SELECTION_STORAGE_KEY) ?? null, activeIds); } catch { return { version: 1, productIds: [] }; }
}

export function writeSelection(storage: SelectionStorage | null, state: SelectionState): boolean {
  try {
    if (!storage) return false;
    storage.setItem(SELECTION_STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch { return false; }
}

export type SelectionChange = { state: SelectionState; message: string; changed: boolean };

export function addToSelection(state: SelectionState, productId: string, activeIds: ReadonlySet<string>): SelectionChange {
  if (!activeIds.has(productId)) return { state, message: "This piece is not available for selection.", changed: false };
  if (state.productIds.includes(productId)) return { state, message: "This item is already selected.", changed: false };
  if (state.productIds.length >= MAX_SELECTION_SIZE) return { state, message: "Your selection is full. Remove a piece before adding another.", changed: false };
  return { state: { version: 1, productIds: [...state.productIds, productId] }, message: "Added to selection.", changed: true };
}

export function removeFromSelection(state: SelectionState, productId: string): SelectionChange {
  if (!state.productIds.includes(productId)) return { state, message: "This item is not in your selection.", changed: false };
  return { state: { version: 1, productIds: state.productIds.filter((id) => id !== productId) }, message: "Removed from selection.", changed: true };
}

export function clearSelection(): SelectionState { return { version: 1, productIds: [] }; }

export function getComparisonProducts(state: SelectionState, products: readonly VerifiedProduct[]): VerifiedProduct[] {
  const active = new Map(products.filter((product) => product.status === "active" && validateVerifiedProduct(product as unknown as Record<string, unknown>).length === 0).map((product) => [product.productId, product]));
  const seen = new Set<string>();
  return state.productIds.flatMap((id) => {
    const product = active.get(id);
    if (!product || seen.has(id)) return [];
    seen.add(id);
    return [product];
  }).slice(0, MAX_SELECTION_SIZE);
}

export function formatAvailability(value: VerifiedProduct["availability"]): string {
  if (value === "available") return "Available";
  if (value === "made-to-order") return "Made to order";
  if (value === "unavailable") return "Unavailable";
  return "Unknown";
}

export function formatComparisonPrice(price: VerifiedProduct["price"]): string {
  if (price === null) return "Not provided";
  try { return new Intl.NumberFormat("en", { style: "currency", currency: price.currency }).format(price.minorUnits / 100); }
  catch { return "Not provided"; }
}

export function formatProductMaterial(product: VerifiedProduct): string {
  return product.metal ? [product.metal.material, product.metal.purity].filter(Boolean).join(" · ") : "Not provided";
}

export function formatGemstones(product: VerifiedProduct): string {
  return product.gemstones.length ? product.gemstones.map((stone) => [stone.species, stone.grade, stone.caratWeight === undefined ? undefined : `${stone.caratWeight} ct`, stone.certificationId ? `Certificate ${stone.certificationId}` : undefined].filter(Boolean).join(" · ")).join("; ") : "Not provided";
}

export function formatSpecifications(product: VerifiedProduct): string {
  return product.specifications.length ? product.specifications.map(({ name, value, unit }) => `${name}: ${value}${unit ? ` ${unit}` : ""}`).join("; ") : "Not provided";
}

"use client";

import { useSyncExternalStore } from "react";

/**
 * Browser-side shopping bag, saved in localStorage so it survives reloads.
 * Prices here are for display only: checkout must re-read price and stock on the server.
 */
export type BagItem = {
  key: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  color: string;
  size: string;
  quantity: number;
};

export const MAX_QUANTITY = 10;
const STORAGE_KEY = "outfitco-bag-v1";
const EMPTY: BagItem[] = [];

let items: BagItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function isBagItem(value: unknown): value is BagItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return ["key", "productId", "name", "image", "color", "size"].every((field) => typeof item[field] === "string")
    && typeof item.price === "number" && Number.isFinite(item.price)
    && Number.isInteger(item.quantity) && (item.quantity as number) >= 1 && (item.quantity as number) <= MAX_QUANTITY;
}

function read(): BagItem[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter(isBagItem) : EMPTY;
  } catch {
    return items;
  }
}

function getSnapshot() {
  if (!loaded) {
    items = read();
    loaded = true;
  }
  return items;
}

function notify() {
  listeners.forEach((listener) => listener());
}

function update(change: (current: BagItem[]) => BagItem[]) {
  // Re-read first so a change made in another tab is not overwritten.
  items = change(read());
  loaded = true;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch { /* Storage blocked: the bag still works until the page reloads. */ }
  notify();
}

function onStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  items = read();
  notify();
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

export function addToBag(item: Omit<BagItem, "key" | "quantity">) {
  const key = [item.productId, item.color, item.size].join("|");
  update((current) => current.some((entry) => entry.key === key)
    ? current.map((entry) => entry.key === key ? { ...entry, ...item, quantity: Math.min(MAX_QUANTITY, entry.quantity + 1) } : entry)
    : [...current, { ...item, key, quantity: 1 }]);
}

export function setBagQuantity(key: string, quantity: number) {
  update((current) => quantity < 1
    ? current.filter((entry) => entry.key !== key)
    : current.map((entry) => entry.key === key ? { ...entry, quantity: Math.min(MAX_QUANTITY, quantity) } : entry));
}

export function useBag() {
  const bag = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
  return {
    items: bag,
    count: bag.reduce((total, item) => total + item.quantity, 0),
    subtotal: bag.reduce((total, item) => total + item.price * item.quantity, 0),
  };
}

"use client";

import { useMemo, useSyncExternalStore } from "react";
import { DISH_BY_ID, type BagDish } from "./bagDishes";

// The bag keeps only ids, amounts and notes. Names, prices and photos always come
// from the menu data, so an old bag can never show an old price.
export interface BagLine {
  id: string;
  quantity: number;
  note?: string;
}

export interface BagItem extends BagLine {
  dish: BagDish;
}

const STORAGE_KEY = "bluefish_delivery_bag_v2";
// v1 kept dishes by name, which mixed up dishes with the same name. Ignore and remove it.
const OLD_KEYS = ["bluefish_delivery_bag_v1"];
// Empty the bag after 2 hours without changes, or on a new day.
const EXPIRY_MS = 2 * 60 * 60 * 1000;
const MAX_QTY = 99;
export const NOTE_MAX = 120;

const EMPTY: BagLine[] = [];
let cache: BagLine[] = EMPTY;
let cacheRaw: string | null | undefined;
// If the browser refuses to save (private mode, full storage), keep the bag in memory only.
let memoryOnly = false;
const listeners = new Set<() => void>();

function cleanNote(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const note = value.replace(/[\u0000-\u001F\u007F-\u009F]/g, " ").trim().slice(0, NOTE_MAX);
  return note || undefined;
}

function parse(raw: string | null): BagLine[] {
  if (!raw) return EMPTY;
  try {
    const parsed = JSON.parse(raw);
    const savedAt = typeof parsed?.savedAt === "number" ? parsed.savedAt : 0;
    const now = Date.now();
    if (!savedAt || now - savedAt > EXPIRY_MS || new Date(savedAt).toDateString() !== new Date(now).toDateString()) {
      return EMPTY;
    }
    if (!Array.isArray(parsed.items)) return EMPTY;
    const lines: BagLine[] = [];
    for (const entry of parsed.items as unknown[]) {
      if (!entry || typeof entry !== "object") continue;
      const { id, quantity, note } = entry as Record<string, unknown>;
      if (typeof id !== "string" || !DISH_BY_ID.has(id)) continue;
      if (typeof quantity !== "number" || !Number.isInteger(quantity) || quantity < 1) continue;
      const existing = lines.find((l) => l.id === id);
      if (existing) {
        existing.quantity = Math.min(MAX_QTY, existing.quantity + quantity);
        continue;
      }
      lines.push({ id, quantity: Math.min(MAX_QTY, quantity), note: cleanNote(note) });
    }
    return lines.length ? lines : EMPTY;
  } catch {
    return EMPTY;
  }
}

function read(): BagLine[] {
  if (memoryOnly) return cache;
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return cache;
  }
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    cache = parse(raw);
  }
  return cache;
}

function notify() {
  for (const l of listeners) l();
}

function write(next: BagLine[]) {
  cache = next.length ? next : EMPTY;
  if (!memoryOnly) {
    try {
      if (next.length) {
        const raw = JSON.stringify({ items: next, savedAt: Date.now() });
        localStorage.setItem(STORAGE_KEY, raw);
        cacheRaw = raw;
      } else {
        localStorage.removeItem(STORAGE_KEY);
        cacheRaw = null;
      }
    } catch {
      memoryOnly = true;
    }
  }
  notify();
}

function update(fn: (lines: BagLine[]) => BagLine[]) {
  write(fn(read()));
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  try {
    for (const key of OLD_KEYS) localStorage.removeItem(key);
  } catch {
    // storage not available
  }
  // Re-check the 2-hour limit when the guest comes back to the tab,
  // and follow changes made in another tab.
  const recheck = () => {
    if (document.visibilityState !== "visible") return;
    cacheRaw = undefined;
    listener();
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) {
      cacheRaw = undefined;
      listener();
    }
  };
  window.addEventListener("focus", recheck);
  document.addEventListener("visibilitychange", recheck);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("focus", recheck);
    document.removeEventListener("visibilitychange", recheck);
    window.removeEventListener("storage", onStorage);
  };
}

const serverSnapshot = () => EMPTY;

export function addDish(id: string) {
  if (!DISH_BY_ID.has(id)) return;
  update((lines) =>
    lines.some((l) => l.id === id)
      ? lines.map((l) => (l.id === id ? { ...l, quantity: Math.min(MAX_QTY, l.quantity + 1) } : l))
      : [...lines, { id, quantity: 1 }]
  );
}

export function changeQuantity(id: string, delta: number) {
  update((lines) =>
    lines.flatMap((l) => {
      if (l.id !== id) return [l];
      const quantity = Math.min(MAX_QTY, l.quantity + delta);
      return quantity > 0 ? [{ ...l, quantity }] : [];
    })
  );
}

export function removeDish(id: string) {
  update((lines) => lines.filter((l) => l.id !== id));
}

export function setDishNote(id: string, note: string) {
  update((lines) => lines.map((l) => (l.id === id ? { ...l, note: cleanNote(note) } : l)));
}

export function clearBag() {
  write(EMPTY);
}

export function useDeliveryBag() {
  const lines = useSyncExternalStore(subscribe, read, serverSnapshot);
  return useMemo(() => {
    const items: BagItem[] = lines.flatMap((l) => {
      const dish = DISH_BY_ID.get(l.id);
      return dish ? [{ ...l, dish }] : [];
    });
    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.dish.unitPrice * i.quantity, 0);
    const quantities = new Map(items.map((i) => [i.id, i.quantity]));
    return { items, count, subtotal, quantityOf: (id: string) => quantities.get(id) || 0 };
  }, [lines]);
}

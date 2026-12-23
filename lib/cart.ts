'use client';

import { useSyncExternalStore } from 'react';
import { formatPrice, menu } from '@/data/menu';
import { cartKey } from './cartKey';
import { whatsappUrl } from './whatsapp';

/**
 * Client-side cart. Quantities are keyed by `<category slug>/<item name>` and kept in localStorage
 * (for 12 hours) so the cart survives moving between the homepage and the menu pages. Names and
 * prices are always read from data/menu.ts, so a stale cart never shows an old price.
 */

export type CartLine = {
  key: string;
  name: string;
  category: string;
  price: number;
  qty: number;
};

export type Cart = { lines: CartLine[]; count: number; total: number };

type Quantities = Record<string, number>;

const STORAGE_KEY = 'fryit-cart-v1';
const MAX_AGE_MS = 12 * 60 * 60 * 1000;
const MAX_QTY = 50;
const OPEN_EVENT = 'fryit:cart-open';

const catalog = new Map(
  menu.flatMap((c) =>
    c.items.map((i) => {
      const key = cartKey(c.slug, i.name);
      return [key, { key, name: i.name, category: c.name, price: i.price }] as const;
    }),
  ),
);
const order = [...catalog.keys()];

const EMPTY: Cart = { lines: [], count: 0, total: 0 };
let quantities: Quantities = {};
let snapshot: Cart = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function build(q: Quantities): Cart {
  const lines = order.filter((k) => q[k] > 0).map((k) => ({ ...catalog.get(k)!, qty: q[k] }));
  if (!lines.length) return EMPTY;
  return {
    lines,
    count: lines.reduce((n, l) => n + l.qty, 0),
    total: lines.reduce((n, l) => n + l.qty * l.price, 0),
  };
}

function read(): Quantities {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const saved = JSON.parse(raw) as { t?: number; q?: Quantities };
    if (!saved.t || Date.now() - saved.t > MAX_AGE_MS || !saved.q) return {};
    const q: Quantities = {};
    for (const [k, n] of Object.entries(saved.q)) {
      if (catalog.has(k) && Number.isInteger(n) && n > 0) q[k] = Math.min(n, MAX_QTY);
    }
    return q;
  } catch {
    return {};
  }
}

function write() {
  try {
    if (Object.keys(quantities).length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ t: Date.now(), q: quantities }));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Private mode or storage full: the cart still works for this page view.
  }
}

function commit(next: Quantities, persist = true) {
  quantities = next;
  snapshot = build(next);
  if (persist) write();
  listeners.forEach((l) => l());
}

function ensureLoaded() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  commit(read(), false);
  // Keep several open tabs in step.
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) commit(read(), false);
  });
}

function subscribe(listener: () => void) {
  ensureLoaded();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useCart(): Cart {
  return useSyncExternalStore(subscribe, () => snapshot, () => EMPTY);
}

export function setQty(key: string, qty: number) {
  if (!catalog.has(key)) return;
  ensureLoaded();
  const next = { ...quantities };
  const n = Math.max(0, Math.min(MAX_QTY, Math.round(qty)));
  if (n) next[key] = n;
  else delete next[key];
  commit(next);
}

export const addOne = (key: string) => setQty(key, (quantities[key] ?? 0) + 1);
export const removeOne = (key: string) => setQty(key, (quantities[key] ?? 0) - 1);
export const clearCart = () => commit({});

export const openCart = () => window.dispatchEvent(new Event(OPEN_EVENT));
export function onOpenCart(handler: () => void) {
  window.addEventListener(OPEN_EVENT, handler);
  return () => window.removeEventListener(OPEN_EVENT, handler);
}

/** The WhatsApp message for the whole order. */
export function checkoutUrl(cart: Cart, note = '') {
  const lines = cart.lines.map((l) => `• ${l.qty} × ${l.name} (${l.category}) – ${formatPrice(l.qty * l.price)}`);
  const text = [
    "Hi Fry It, I'd like to order:",
    '',
    ...lines,
    '',
    `Total: ${formatPrice(cart.total)} (${cart.count} ${cart.count === 1 ? 'item' : 'items'})`,
    ...(note.trim() ? ['', note.trim()] : []),
  ].join('\n');
  return whatsappUrl(text);
}

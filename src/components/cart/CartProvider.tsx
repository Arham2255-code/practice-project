"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem } from "@/lib/cart";

const STORAGE_KEY = "aminomaxpro-cart";
const MAX_QTY = 99;

/** One cart line = one product in one size. */
export const itemKey = (i: Pick<CartItem, "sku" | "size">) => `${i.sku}|${i.size}`;

type CartContextValue = {
  items: CartItem[];
  count: number;
  ready: boolean; // false until the saved cart has been read in the browser
  add: (item: CartItem) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const isCartItem = (x: unknown): x is CartItem => {
  const i = x as CartItem;
  return !!i && typeof i.sku === "string" && typeof i.size === "string" && typeof i.name === "string"
    && typeof i.price === "number" && typeof i.qty === "number" && typeof i.image === "string";
};

/**
 * The shopping cart, kept in the browser (localStorage) so it survives a page refresh.
 * When the backend exists, only this file changes: load/save the cart from the server instead.
 */
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const saved = raw ? JSON.parse(raw) : [];
      if (Array.isArray(saved)) setItems(saved.filter(isCartItem));
    } catch { /* storage blocked or corrupted: start with an empty cart */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch { /* ignore */ }
  }, [items, ready]);

  const add = useCallback((item: CartItem) => {
    setItems((list) => {
      const key = itemKey(item);
      const found = list.find((i) => itemKey(i) === key);
      if (!found) return [...list, { ...item, qty: Math.min(item.qty, MAX_QTY) }];
      return list.map((i) => (itemKey(i) === key ? { ...i, qty: Math.min(i.qty + item.qty, MAX_QTY) } : i));
    });
  }, []);
  const setQty = useCallback((key: string, qty: number) => setItems((l) => l.map((i) => (itemKey(i) === key ? { ...i, qty: Math.max(1, Math.min(qty, MAX_QTY)) } : i))), []);
  const remove = useCallback((key: string) => setItems((l) => l.filter((i) => itemKey(i) !== key)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({ items, count: items.reduce((n, i) => n + i.qty, 0), ready, add, setQty, remove, clear }),
    [items, ready, add, setQty, remove, clear],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}

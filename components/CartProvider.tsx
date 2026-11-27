"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import type { CartItem } from "@/lib/types";

type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  addItem: (item: CartItem) => void;
  removeItem: (productId: number) => void;
  setQuantity: (productId: number, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "printive-cart";
const EMPTY: CartItem[] = [];
const listeners = new Set<() => void>();
let cachedItems: CartItem[] | null = null;

function parseCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        Boolean(item) &&
        typeof item === "object" &&
        typeof (item as CartItem).productId === "number" &&
        typeof (item as CartItem).qty === "number" &&
        (item as CartItem).qty > 0,
    );
  } catch {
    return [];
  }
}

function readCart(): CartItem[] {
  if (typeof window === "undefined") return EMPTY;
  if (cachedItems === null) cachedItems = parseCart(window.localStorage.getItem(STORAGE_KEY));
  return cachedItems;
}

function commit(items: CartItem[]) {
  cachedItems = items;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  listeners.forEach((listener) => listener());
}

function getServerSnapshot(): CartItem[] {
  return EMPTY;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cachedItems = parseCart(event.newValue);
      listeners.forEach((notify) => notify());
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, readCart, getServerSnapshot);

  const addItem = useCallback((item: CartItem) => {
    const current = readCart();
    const existing = current.find((candidate) => candidate.productId === item.productId);
    if (!existing) {
      commit([...current, item]);
      return;
    }
    commit(
      current.map((candidate) =>
        candidate.productId === item.productId
          ? { ...candidate, qty: candidate.qty + item.qty }
          : candidate,
      ),
    );
  }, []);

  const removeItem = useCallback((productId: number) => {
    commit(readCart().filter((item) => item.productId !== productId));
  }, []);

  const setQuantity = useCallback((productId: number, qty: number) => {
    commit(
      readCart()
        .map((item) => (item.productId === productId ? { ...item, qty } : item))
        .filter((item) => item.qty > 0),
    );
  }, []);

  const clear = useCallback(() => commit([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.reduce((sum, item) => sum + item.qty, 0),
      total: items.reduce((sum, item) => sum + item.price * item.qty, 0),
      addItem,
      removeItem,
      setQuantity,
      clear,
    }),
    [items, addItem, removeItem, setQuantity, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}

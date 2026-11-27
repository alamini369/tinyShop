"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DELIVERY_FEE, getProduct, type Product } from "./products";
import { storageKeys } from "./site";

export interface CartLine {
  slug: string;
  qty: number;
}

export interface CartLineDetail extends CartLine {
  product: Product;
  lineTotal: number;
}

interface CartContextValue {
  lines: CartLineDetail[];
  count: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  add: (slug: string, qty?: number) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
  lastAdded: string | null;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = storageKeys.cart;

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        if (Array.isArray(parsed)) {
          setLines(
            parsed.filter(
              (l) => l && typeof l.slug === "string" && getProduct(l.slug),
            ),
          );
        }
      }
    } catch {
      // A damaged saved cart is ignored; the cart starts empty.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage full or unavailable — the cart still works for this visit.
    }
  }, [lines, loaded]);

  const add = useCallback((slug: string, qty = 1) => {
    if (!getProduct(slug)) return;
    setLines((prev) => {
      const found = prev.find((l) => l.slug === slug);
      if (found) {
        return prev.map((l) =>
          l.slug === slug ? { ...l, qty: Math.min(99, l.qty + qty) } : l,
        );
      }
      return [...prev, { slug, qty: Math.max(1, qty) }];
    });
    setLastAdded(slug);
  }, []);

  const remove = useCallback((slug: string) => {
    setLines((prev) => prev.filter((l) => l.slug !== slug));
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    if (qty <= 0) {
      setLines((prev) => prev.filter((l) => l.slug !== slug));
      return;
    }
    setLines((prev) =>
      prev.map((l) =>
        l.slug === slug ? { ...l, qty: Math.min(99, qty) } : l,
      ),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(() => {
    const details: CartLineDetail[] = lines
      .map((l) => {
        const product = getProduct(l.slug);
        if (!product) return null;
        return { ...l, product, lineTotal: product.price * l.qty };
      })
      .filter((l): l is CartLineDetail => l !== null);
    const subtotal = details.reduce((s, l) => s + l.lineTotal, 0);
    const count = details.reduce((s, l) => s + l.qty, 0);
    // Flat delivery fee (see src/lib/site.ts) on every
    // non-empty delivery order. No free-delivery threshold.
    const deliveryFee = subtotal === 0 ? 0 : DELIVERY_FEE;
    return {
      lines: details,
      count,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      add,
      remove,
      setQty,
      clear,
      lastAdded,
      isCartOpen,
      openCart,
      closeCart,
    };
  }, [lines, add, remove, setQty, clear, lastAdded, isCartOpen, openCart, closeCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

export interface PlacedOrder {
  orderNumber: string;
  placedAt: string;
  name: string;
  phone: string;
  address: string;
  fulfilment: "delivery";
  lines: { slug: string; name: string; qty: number; price: number }[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export function saveOrder(order: PlacedOrder): void {
  try {
    const raw = localStorage.getItem(storageKeys.orders);
    const prev = raw ? (JSON.parse(raw) as PlacedOrder[]) : [];
    localStorage.setItem(
      storageKeys.orders,
      JSON.stringify([order, ...(Array.isArray(prev) ? prev : [])]),
    );
  } catch {
    // Order is still shown on screen even if it cannot be saved locally.
  }
}

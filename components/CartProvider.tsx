"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Produk } from "@/lib/types";

export type CartItem = { produk: Produk; qty: number };

type CartContextType = {
  items: CartItem[];
  addItem: (produk: Produk) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalHarga: number;
};

const CartContext = createContext<CartContextType | null>(null);

const STORAGE_KEY = "ibulaut_cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // ignore
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, loaded]);

  function addItem(produk: Produk) {
    setItems((prev) => {
      const existing = prev.find((i) => i.produk.id === produk.id);
      if (existing) {
        if (existing.qty >= produk.stok) return prev; // stok habis
        return prev.map((i) =>
          i.produk.id === produk.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { produk, qty: 1 }];
    });
  }

  function removeItem(id: number) {
    setItems((prev) => prev.filter((i) => i.produk.id !== id));
  }

  function clearCart() {
    setItems([]);
  }

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
  const totalHarga = items.reduce((sum, i) => sum + i.qty * i.produk.harga, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, clearCart, totalItems, totalHarga }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart harus dipakai di dalam CartProvider");
  return ctx;
}

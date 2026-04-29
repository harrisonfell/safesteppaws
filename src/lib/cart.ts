"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { PRODUCT, subscriptionPrice, type ProductSize } from "./product";

export interface CartItem {
  id: string; // unique per (size, subscription)
  productHandle: string;
  title: string;
  size: ProductSize;
  color: string;
  unitPrice: number;
  qty: number;
  isSubscription: boolean;
  image: string;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  hydrated: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  setHydrated: () => void;
  add: (input: {
    size: ProductSize;
    qty: number;
    isSubscription: boolean;
    image: string;
  }) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
}

function makeId(size: string, isSubscription: boolean) {
  return `${PRODUCT.handle}--${size}--${isSubscription ? "sub" : "one"}`;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      hydrated: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set({ isOpen: !get().isOpen }),
      setHydrated: () => set({ hydrated: true }),
      add: ({ size, qty, isSubscription, image }) => {
        const id = makeId(size, isSubscription);
        const unitPrice = isSubscription ? subscriptionPrice() : PRODUCT.basePrice;
        const existing = get().items.find((i) => i.id === id);
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.id === id ? { ...i, qty: i.qty + qty } : i
            ),
            isOpen: true,
          });
        } else {
          const item: CartItem = {
            id,
            productHandle: PRODUCT.handle,
            title: PRODUCT.name,
            size,
            color: PRODUCT.color,
            unitPrice,
            qty,
            isSubscription,
            image,
          };
          set({ items: [...get().items, item], isOpen: true });
        }
      },
      setQty: (id, qty) => {
        if (qty < 1) {
          set({ items: get().items.filter((i) => i.id !== id) });
          return;
        }
        set({
          items: get().items.map((i) => (i.id === id ? { ...i, qty } : i)),
        });
      },
      remove: (id) => set({ items: get().items.filter((i) => i.id !== id) }),
      clear: () => set({ items: [] }),
    }),
    {
      name: "ssp-cart-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ items: s.items }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);

export function selectSubtotal(items: CartItem[]): number {
  return Number(
    items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0).toFixed(2)
  );
}

export function selectItemCount(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.qty, 0);
}

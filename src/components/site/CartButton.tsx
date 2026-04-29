"use client";

import { ShoppingBag } from "lucide-react";
import { useCart, selectItemCount } from "@/lib/cart";

export function CartButton() {
  const { open, items, hydrated } = useCart();
  const count = selectItemCount(items);

  return (
    <button
      type="button"
      onClick={open}
      aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`}
      className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-sage-dark hover:bg-sage-dark/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-dark"
    >
      <ShoppingBag className="h-5 w-5" aria-hidden="true" />
      {hydrated && count > 0 && (
        <span
          aria-hidden="true"
          className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-sage-dark px-1 text-[10px] font-medium text-cream-soft"
        >
          {count}
        </span>
      )}
    </button>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { useCart, selectSubtotal, selectItemCount } from "@/lib/cart";
import { PRODUCT } from "@/lib/product";
import { formatPrice } from "@/lib/format";
import { SmartImage } from "@/components/ui/SmartImage";

export function CartView() {
  const { items, hydrated, setQty, remove } = useCart();
  const subtotal = selectSubtotal(items);
  const count = selectItemCount(items);
  const remaining = Math.max(PRODUCT.freeShippingThreshold - subtotal, 0);
  const [modal, setModal] = useState(false);

  if (!hydrated) {
    return (
      <div className="rounded-2xl border border-sage-dark/10 bg-cream-soft p-10 text-center text-sm text-ink/70">
        Loading your cart.
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-sage-dark/10 bg-cream-soft p-12 text-center">
        <p className="font-serif text-2xl text-sage-dark">Your cart is empty.</p>
        <p className="mt-3 text-sm text-ink/70 max-w-sm mx-auto">
          Calmer floors are one step away.
        </p>
        <Link href={PRODUCT.url} className="btn-primary mt-6 inline-flex">
          Shop Safe Step Paws
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <ul className="divide-y divide-sage-dark/10 border-y border-sage-dark/10">
          {items.map((item) => (
            <li key={item.id} className="py-5 flex gap-4 sm:gap-6">
              <div className="w-24 sm:w-28 shrink-0">
                <SmartImage src={item.image} alt={item.title} aspect="1/1" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-sage-dark">{item.title}</p>
                    <p className="mt-0.5 text-xs text-ink/60">
                      {item.color} · Size {item.size}
                    </p>
                    {item.isSubscription && (
                      <p className="mt-1 text-xs text-sage-mid">
                        Subscribe and save. Renews every 2 weeks.
                      </p>
                    )}
                  </div>
                  <p className="font-medium text-sage-dark whitespace-nowrap tabular-nums">
                    {formatPrice(item.unitPrice * item.qty)}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="inline-flex items-center rounded-full border border-sage-dark/15">
                    <button
                      type="button"
                      onClick={() => setQty(item.id, item.qty - 1)}
                      aria-label="Decrease quantity"
                      className="h-9 w-9 inline-flex items-center justify-center text-sage-dark hover:bg-sage-dark/5 rounded-l-full"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-3 text-sm tabular-nums" aria-live="polite">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty(item.id, item.qty + 1)}
                      aria-label="Increase quantity"
                      className="h-9 w-9 inline-flex items-center justify-center text-sage-dark hover:bg-sage-dark/5 rounded-r-full"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(item.id)}
                    className="text-xs text-ink/60 hover:text-sage-dark underline-offset-4 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <aside className="lg:col-span-1">
        <div className="sticky top-24 rounded-2xl bg-cream-soft border border-sage-dark/10 p-6 space-y-4">
          <h2 className="font-serif text-2xl text-sage-dark">Order summary</h2>
          <div className="flex items-center justify-between text-sm">
            <span className="text-ink/70">Items</span>
            <span className="font-medium tabular-nums">{count}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-ink/70">Subtotal</span>
            <span className="font-medium text-sage-dark tabular-nums">
              {formatPrice(subtotal)}
            </span>
          </div>
          <p className="text-xs text-ink/60">
            {remaining > 0
              ? `${formatPrice(remaining)} away from free shipping.`
              : "You unlocked free shipping."}
          </p>
          <button
            type="button"
            onClick={() => setModal(true)}
            className="btn-primary w-full"
          >
            Checkout
          </button>
          <Link href={PRODUCT.url} className="btn-ghost w-full">
            Continue shopping
          </Link>
        </div>
      </aside>

      {modal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-modal-title"
          onClick={() => setModal(false)}
          className="fixed inset-0 z-50 bg-sage-dark/40 flex items-center justify-center p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-cream-soft rounded-2xl shadow-card max-w-sm w-full p-6"
          >
            <h3 id="cart-modal-title" className="font-serif text-xl text-sage-dark">
              Checkout coming online soon.
            </h3>
            <p className="mt-2 text-sm text-ink/80">
              Connect Shopify Payments to enable checkout. Your cart is saved.
            </p>
            <button
              onClick={() => setModal(false)}
              className="btn-primary w-full mt-5"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

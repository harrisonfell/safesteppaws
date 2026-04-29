"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { useCart, selectSubtotal, selectItemCount } from "@/lib/cart";
import { PRODUCT } from "@/lib/product";
import { formatPrice } from "@/lib/format";
import { SmartImage } from "@/components/ui/SmartImage";

export function CartDrawer() {
  const { isOpen, close, items, setQty, remove } = useCart();
  const subtotal = selectSubtotal(items);
  const count = selectItemCount(items);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [checkoutModal, setCheckoutModal] = useState(false);

  const remaining = Math.max(PRODUCT.freeShippingThreshold - subtotal, 0);
  const progress = Math.min(
    (subtotal / PRODUCT.freeShippingThreshold) * 100,
    100
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-sage-dark/40"
          onClick={close}
          aria-hidden="true"
        >
          <motion.aside
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            className="absolute right-0 top-0 h-full w-full sm:max-w-md bg-cream flex flex-col shadow-card"
          >
            <header className="flex items-center justify-between px-5 py-4 border-b border-sage-dark/10">
              <h2 className="font-serif text-xl text-sage-dark">
                Your cart {count > 0 && <span className="text-ink/50 text-sm">({count})</span>}
              </h2>
              <button
                ref={closeRef}
                onClick={close}
                aria-label="Close cart"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-sage-dark hover:bg-sage-dark/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-dark"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            {/* Free shipping progress */}
            {items.length > 0 && (
              <div className="px-5 pt-4 pb-2">
                <div
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={PRODUCT.freeShippingThreshold}
                  aria-valuenow={Math.min(subtotal, PRODUCT.freeShippingThreshold)}
                  aria-label="Free shipping progress"
                  className="h-1.5 w-full rounded-full bg-sage-dark/10 overflow-hidden"
                >
                  <div
                    className="h-full bg-sage-dark transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-ink/70">
                  {remaining > 0
                    ? `${formatPrice(remaining)} away from free shipping.`
                    : "You unlocked free shipping."}
                </p>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-16">
                  <p className="font-serif text-2xl text-sage-dark">Your cart is empty.</p>
                  <p className="text-sm text-ink/70 max-w-xs">
                    Calmer floors are one step away.
                  </p>
                  <a href={PRODUCT.url} onClick={close} className="btn-primary mt-2">
                    Shop Safe Step Paws
                  </a>
                </div>
              ) : (
                <ul className="divide-y divide-sage-dark/10">
                  {items.map((item) => (
                    <li key={item.id} className="py-4 flex gap-4">
                      <div className="w-20 shrink-0">
                        <SmartImage
                          src={item.image}
                          alt={`${item.title} in size ${item.size}`}
                          aspect="1/1"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-2">
                          <p className="text-sm font-medium text-sage-dark line-clamp-2">
                            {item.title}
                          </p>
                          <p className="text-sm font-medium text-sage-dark whitespace-nowrap">
                            {formatPrice(item.unitPrice * item.qty)}
                          </p>
                        </div>
                        <p className="text-xs text-ink/60 mt-0.5">
                          {item.color} · Size {item.size}
                        </p>
                        {item.isSubscription && (
                          <p className="text-xs text-sage-mid mt-1">
                            Subscribe and save. Renews every 2 weeks.
                          </p>
                        )}
                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-sage-dark/15">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => setQty(item.id, item.qty - 1)}
                              className="h-8 w-8 inline-flex items-center justify-center text-sage-dark hover:bg-sage-dark/5 rounded-l-full"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="px-3 text-sm tabular-nums" aria-live="polite">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => setQty(item.id, item.qty + 1)}
                              className="h-8 w-8 inline-flex items-center justify-center text-sage-dark hover:bg-sage-dark/5 rounded-r-full"
                            >
                              <Plus className="h-3.5 w-3.5" />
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
              )}
            </div>

            {items.length > 0 && (
              <footer className="border-t border-sage-dark/10 px-5 py-5 space-y-3 bg-cream-soft">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink/70">Subtotal</span>
                  <span className="font-medium text-sage-dark">{formatPrice(subtotal)}</span>
                </div>
                <p className="text-xs text-ink/60">
                  Taxes and shipping calculated at checkout.
                </p>
                <button
                  type="button"
                  onClick={() => setCheckoutModal(true)}
                  className="btn-primary w-full"
                >
                  Checkout
                </button>
                <button type="button" onClick={close} className="btn-ghost w-full">
                  Continue shopping
                </button>
              </footer>
            )}

            {checkoutModal && (
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="checkout-modal-title"
                className="absolute inset-0 z-10 bg-sage-dark/30 flex items-center justify-center p-5"
                onClick={() => setCheckoutModal(false)}
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="bg-cream-soft rounded-2xl shadow-card max-w-sm w-full p-6"
                >
                  <h3 id="checkout-modal-title" className="font-serif text-xl text-sage-dark">
                    Checkout coming online soon.
                  </h3>
                  <p className="mt-2 text-sm text-ink/80">
                    Connect Shopify Payments to enable checkout. Your cart is saved.
                  </p>
                  <button
                    onClick={() => setCheckoutModal(false)}
                    className="btn-primary w-full mt-5"
                  >
                    Got it
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useState } from "react";
import { Minus, Plus, Ruler, Truck, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import { PRODUCT, subscriptionPrice, type ProductSize } from "@/lib/product";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { Stars } from "@/components/ui/Stars";
import { SizeGuideModal } from "./SizeGuideModal";

export function BuyBox({ image }: { image: string }) {
  const [size, setSize] = useState<ProductSize>(PRODUCT.defaultSize);
  const [qty, setQty] = useState(1);
  const [isSubscription, setIsSubscription] = useState(false);
  const [sizeOpen, setSizeOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const add = useCart((s) => s.add);

  const unitPrice = isSubscription ? subscriptionPrice() : PRODUCT.basePrice;

  function onAdd() {
    add({ size, qty, isSubscription, image });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl sm:text-4xl text-sage-dark text-balance leading-tight">
          {PRODUCT.name}
        </h1>
        <div className="mt-3 flex items-center gap-3">
          <Stars value={PRODUCT.rating} />
          <span className="text-sm text-ink/70">
            {PRODUCT.rating.toFixed(1)} out of 5{" "}
            <span className="text-ink/50">(reviews collected by Loox)</span>
          </span>
        </div>
        <p className="mt-4 text-2xl text-sage-dark font-medium tabular-nums">
          {formatPrice(unitPrice)}
          <span className="text-sm text-ink/60 font-normal ml-2">
            One 4-pack, one set of paws.
          </span>
        </p>
      </div>

      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-sage-mid font-medium">
          Color
        </p>
        <div className="mt-2 inline-flex items-center gap-3">
          <button
            type="button"
            aria-label="Color: Black"
            aria-pressed="true"
            className="inline-flex items-center gap-2 rounded-full border border-sage-dark px-3 py-1.5 text-sm"
          >
            <span className="inline-block h-4 w-4 rounded-full bg-[#0e0e0e] border border-sage-dark/30" />
            Black
          </button>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.16em] text-sage-mid font-medium">
            Size: <span className="text-sage-dark">{size}</span>
          </p>
          <button
            type="button"
            onClick={() => setSizeOpen(true)}
            className="inline-flex items-center gap-1 text-sm text-sage-mid hover:text-sage-dark underline-offset-4 hover:underline"
          >
            <Ruler className="h-4 w-4" aria-hidden="true" />
            Find my size
          </button>
        </div>
        <div className="mt-3 grid grid-cols-7 gap-2" role="radiogroup" aria-label="Size">
          {PRODUCT.sizes.map((s) => (
            <button
              key={s}
              role="radio"
              aria-checked={s === size}
              onClick={() => setSize(s)}
              className={cn(
                "h-11 rounded-full text-sm font-medium border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-dark",
                s === size
                  ? "bg-sage-dark text-cream-soft border-sage-dark"
                  : "bg-cream-soft text-ink border-sage-dark/15 hover:border-sage-dark/40"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-sage-mid font-medium">
          Quantity
        </p>
        <div className="mt-3 inline-flex items-center rounded-full border border-sage-dark/15 bg-cream-soft">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="h-11 w-11 inline-flex items-center justify-center text-sage-dark hover:bg-sage-dark/5 rounded-l-full"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-10 text-center tabular-nums" aria-live="polite">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(99, q + 1))}
            aria-label="Increase quantity"
            className="h-11 w-11 inline-flex items-center justify-center text-sage-dark hover:bg-sage-dark/5 rounded-r-full"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      <fieldset className="rounded-2xl border border-sage-dark/15 bg-cream-soft p-1.5">
        <legend className="sr-only">Purchase plan</legend>
        <div className="grid sm:grid-cols-2 gap-1.5">
          <label
            className={cn(
              "rounded-xl px-4 py-3 cursor-pointer flex items-start gap-3 transition-colors",
              !isSubscription ? "bg-cream ring-2 ring-sage-dark" : "hover:bg-cream/60"
            )}
          >
            <input
              type="radio"
              name="plan"
              checked={!isSubscription}
              onChange={() => setIsSubscription(false)}
              className="mt-1 accent-sage-dark"
            />
            <span className="text-sm">
              <span className="block font-medium text-sage-dark">One-time</span>
              <span className="block text-ink/70">{formatPrice(PRODUCT.basePrice)}</span>
            </span>
          </label>
          <label
            className={cn(
              "rounded-xl px-4 py-3 cursor-pointer flex items-start gap-3 transition-colors",
              isSubscription ? "bg-cream ring-2 ring-sage-dark" : "hover:bg-cream/60"
            )}
          >
            <input
              type="radio"
              name="plan"
              checked={isSubscription}
              onChange={() => setIsSubscription(true)}
              className="mt-1 accent-sage-dark"
            />
            <span className="text-sm">
              <span className="block font-medium text-sage-dark">
                Subscribe and save 10%
              </span>
              <span className="block text-ink/70">
                {formatPrice(subscriptionPrice())} every 2 weeks
              </span>
              <span className="block text-xs text-ink/55 mt-0.5">
                Cancel anytime in your account.
              </span>
            </span>
          </label>
        </div>
      </fieldset>

      <button type="button" onClick={onAdd} className="btn-primary w-full h-12">
        {justAdded ? "Added to cart" : "Add to cart"}
      </button>

      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-ink/75">
        <li className="inline-flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-sage-mid" aria-hidden="true" />
          30-day promise
        </li>
        <li className="inline-flex items-center gap-2">
          <Truck className="h-4 w-4 text-sage-mid" aria-hidden="true" />
          Free shipping over $40
        </li>
        <li className="inline-flex items-center gap-2">
          <span className="inline-block h-4 w-4 rounded-full bg-sage-mid/15 ring-1 ring-sage-mid/30" aria-hidden="true" />
          Ships from US warehouse
        </li>
      </ul>

      <ul className="space-y-2 text-sm text-ink/85 border-t border-sage-dark/10 pt-5">
        {PRODUCT.benefits.map((b) => (
          <li key={b} className="flex items-start gap-2">
            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 rounded-full bg-sage-mid" />
            <span>{b}</span>
          </li>
        ))}
      </ul>

      <SizeGuideModal open={sizeOpen} onClose={() => setSizeOpen(false)} />
    </div>
  );
}

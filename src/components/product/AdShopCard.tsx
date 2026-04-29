"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { PRODUCT, subscriptionPrice, type ProductSize } from "@/lib/product";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { SmartImage } from "@/components/ui/SmartImage";

export function AdShopCard({ image }: { image: string }) {
  const [size, setSize] = useState<ProductSize>(PRODUCT.defaultSize);
  const [isSubscription, setIsSubscription] = useState(false);
  const add = useCart((s) => s.add);
  const unitPrice = isSubscription ? subscriptionPrice() : PRODUCT.basePrice;

  return (
    <div className="rounded-2xl bg-cream-soft border border-sage-dark/10 shadow-card p-5 sm:p-6 grid gap-6 lg:grid-cols-2">
      <div>
        <SmartImage src={image} alt="Safe Step Paws 4-pack on cream paper." aspect="1/1" />
      </div>
      <div className="flex flex-col">
        <p className="eyebrow">Safe Step Paws</p>
        <h3 className="font-serif text-2xl sm:text-3xl mt-2 text-sage-dark text-balance leading-tight">
          Anti-slip paw pads, 4-pack.
        </h3>
        <p className="mt-3 text-base text-ink/80">
          One pad covers a full paw print. Wears 1 to 3 days. Designed for
          slick floors at home.
        </p>
        <p className="mt-4 text-2xl text-sage-dark font-medium tabular-nums">
          {formatPrice(unitPrice)}
        </p>

        <div className="mt-4">
          <p className="text-xs uppercase tracking-[0.16em] text-sage-mid font-medium">
            Size: <span className="text-sage-dark">{size}</span>
          </p>
          <div className="mt-3 grid grid-cols-7 gap-2" role="radiogroup" aria-label="Size">
            {PRODUCT.sizes.map((s) => (
              <button
                key={s}
                role="radio"
                aria-checked={s === size}
                onClick={() => setSize(s)}
                className={cn(
                  "h-10 rounded-full text-sm font-medium border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-dark",
                  s === size
                    ? "bg-sage-dark text-cream-soft border-sage-dark"
                    : "bg-cream text-ink border-sage-dark/15 hover:border-sage-dark/40"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <label className="mt-4 inline-flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={isSubscription}
            onChange={(e) => setIsSubscription(e.target.checked)}
            className="mt-1 accent-sage-dark"
          />
          <span className="text-sm text-ink/85">
            Subscribe and save 10%. Ships every 2 weeks. Cancel anytime.
          </span>
        </label>

        <button
          type="button"
          onClick={() => add({ size, qty: 1, isSubscription, image })}
          className="btn-primary mt-5"
        >
          Add to cart
        </button>
        <p className="mt-3 text-xs text-ink/60">
          30-day promise. Free US shipping over $40.
        </p>
      </div>
    </div>
  );
}

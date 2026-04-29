import type { Metadata } from "next";
import { CartView } from "@/components/site/CartView";

export const metadata: Metadata = {
  title: "Cart",
  description: "Your Safe Step Paws cart. Review items and continue to checkout.",
  alternates: { canonical: "/cart" },
};

export default function CartPage() {
  return (
    <article className="container-tight py-16 sm:py-20">
      <p className="eyebrow">Cart</p>
      <h1 className="font-serif text-4xl sm:text-5xl mt-3 text-balance leading-tight">
        Your cart.
      </h1>
      <p className="mt-3 text-base text-ink/70 max-w-prose">
        The cart drawer in the header is the primary way to manage your order. This is the fallback page if you prefer a full screen.
      </p>
      <div className="mt-10">
        <CartView />
      </div>
    </article>
  );
}

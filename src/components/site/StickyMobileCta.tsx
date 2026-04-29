"use client";

export function StickyMobileCta({ href = "#shop", label = "Add to cart" }: { href?: string; label?: string }) {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-30 p-3 bg-cream/95 backdrop-blur border-t border-sage-dark/10">
      <a href={href} className="btn-primary w-full">
        {label}
      </a>
    </div>
  );
}

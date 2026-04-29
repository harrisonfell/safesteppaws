"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { SIZE_GUIDE } from "@/lib/product";

export function SizeGuideModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
      className="fixed inset-0 z-50 bg-sage-dark/40 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        ref={ref}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-cream-soft rounded-2xl shadow-card max-w-xl w-full max-h-[85vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-sage-dark/10 sticky top-0 bg-cream-soft">
          <h2 id="size-guide-title" className="font-serif text-2xl text-sage-dark">
            Find my size.
          </h2>
          <button
            type="button"
            aria-label="Close size guide"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-sage-dark hover:bg-sage-dark/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-dark"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6 space-y-5">
          <p className="text-sm text-ink/80">
            Measure the widest part of your dog's central paw pad, where the pad
            will sit. If you are between sizes, size up. The pad should sit
            fully under the central paw print without wrapping past the toes.
          </p>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b border-sage-dark/15">
                <th className="py-2 pr-2 font-medium text-sage-dark">Size</th>
                <th className="py-2 pr-2 font-medium text-sage-dark">Inches</th>
                <th className="py-2 pr-2 font-medium text-sage-dark">cm</th>
                <th className="py-2 font-medium text-sage-dark">Examples</th>
              </tr>
            </thead>
            <tbody>
              {SIZE_GUIDE.map((row) => (
                <tr key={row.size} className="border-b border-sage-dark/5 last:border-0">
                  <td className="py-2 pr-2 font-medium">{row.size}</td>
                  <td className="py-2 pr-2 tabular-nums">{row.pawWidthIn}</td>
                  <td className="py-2 pr-2 tabular-nums">{row.pawWidthCm}</td>
                  <td className="py-2 text-ink/80">{row.examples}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-ink/60">
            Sizes are general guides. Real paw widths vary by breed and weight.
          </p>
        </div>
      </div>
    </div>
  );
}

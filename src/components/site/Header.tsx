"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { CartButton } from "./CartButton";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "/products/safe-step-paws-anti-slip-paw-pads", label: "Shop" },
  { href: "/pages/how-it-works", label: "How it works" },
  { href: "/pages/about", label: "About" },
  { href: "/pages/faq", label: "FAQ" },
];

export function Header({ minimal = false }: { minimal?: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const close = () => setMobileOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/80 border-b border-sage-dark/10">
      <div className="container-wide flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {!minimal && (
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-sage-dark hover:bg-sage-dark/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-dark"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          )}
          <Logo />
        </div>

        {!minimal && (
          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="text-sm text-ink hover:text-sage-mid transition-colors"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-1">
          {!minimal && <CartButton />}
        </div>
      </div>

      {!minimal && (
        <div
          id="mobile-nav"
          className={cn(
            "md:hidden border-t border-sage-dark/10 overflow-hidden transition-[max-height] duration-300",
            mobileOpen ? "max-h-80" : "max-h-0"
          )}
        >
          <nav aria-label="Mobile" className="container-wide py-3 flex flex-col">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm text-ink border-b border-sage-dark/5 last:border-b-0"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

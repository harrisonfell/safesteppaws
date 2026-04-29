"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface AccordionItemData {
  q: string;
  a: React.ReactNode;
}

export function Accordion({
  items,
  defaultOpen = -1,
  className,
}: {
  items: AccordionItemData[];
  defaultOpen?: number;
  className?: string;
}) {
  const [open, setOpen] = useState<number>(defaultOpen);

  return (
    <div className={cn("divide-y divide-sage-dark/10 border-y border-sage-dark/10", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const id = `acc-${i}`;
        return (
          <div key={i}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-panel`}
                id={`${id}-header`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="w-full flex items-center justify-between gap-4 py-5 text-left text-base sm:text-lg font-medium text-sage-dark hover:text-sage-mid transition-colors"
              >
                <span className="font-serif">{item.q}</span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-sage-dark/70 transition-transform",
                    isOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={`${id}-panel`}
              role="region"
              aria-labelledby={`${id}-header`}
              hidden={!isOpen}
              className="pb-5 text-ink/80 text-sm sm:text-base leading-relaxed max-w-prose"
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}

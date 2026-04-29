"use client";

import { useState } from "react";
import { SmartImage } from "@/components/ui/SmartImage";
import { cn } from "@/lib/cn";

export interface GalleryImage {
  src: string;
  alt: string;
}

export function Gallery({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState(0);
  const current = images[active];

  return (
    <div className="grid gap-4">
      <div>
        <SmartImage
          src={current.src}
          alt={current.alt}
          aspect="1/1"
          priority={active === 0}
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>
      <div className="grid grid-cols-7 gap-2">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show image ${i + 1}: ${img.alt}`}
            aria-current={i === active}
            className={cn(
              "rounded-lg overflow-hidden border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-dark",
              i === active
                ? "border-sage-dark"
                : "border-sage-dark/10 hover:border-sage-dark/30"
            )}
          >
            <SmartImage src={img.src} alt={img.alt} aspect="1/1" rounded={false} />
          </button>
        ))}
      </div>
    </div>
  );
}

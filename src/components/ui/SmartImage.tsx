"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

type Aspect = "1/1" | "16/9" | "4/5" | "3/4" | "2/3";

interface SmartImageProps extends Omit<ImageProps, "src" | "alt"> {
  src: string;
  alt: string;
  aspect?: Aspect;
  rounded?: boolean;
  className?: string;
  containerClassName?: string;
}

const aspectClass: Record<Aspect, string> = {
  "1/1": "aspect-square",
  "16/9": "aspect-[16/9]",
  "4/5": "aspect-[4/5]",
  "3/4": "aspect-[3/4]",
  "2/3": "aspect-[2/3]",
};

// SVG placeholder, encoded inline as a data URL.
function placeholderDataUrl(label: string, aspect: Aspect): string {
  const [w, h] = aspect.split("/").map(Number);
  const ratio = w / h;
  const W = 1200;
  const H = Math.round(W / ratio);
  const safeLabel = label.replace(/[<>&]/g, "").slice(0, 60);
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>
    <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0%" stop-color="#FAF6EE"/>
      <stop offset="100%" stop-color="#EFE7D8"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <g fill="#5A7A5A" opacity="0.85" transform="translate(${W / 2 - 60}, ${H / 2 - 90})">
    <circle cx="60" cy="100" r="22"/>
    <circle cx="20" cy="50" r="14"/>
    <circle cx="60" cy="30" r="14"/>
    <circle cx="100" cy="50" r="14"/>
  </g>
  <text x="50%" y="${H / 2 + 70}" font-family="Georgia, serif" font-size="22" fill="#2C3E2C" text-anchor="middle" opacity="0.55">${safeLabel}</text>
</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function SmartImage({
  src,
  alt,
  aspect = "1/1",
  rounded = true,
  className,
  containerClassName,
  priority,
  sizes,
  fill,
  ...rest
}: SmartImageProps) {
  const [errored, setErrored] = useState(false);
  const finalSrc = errored ? placeholderDataUrl(alt, aspect) : src;

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-cream-soft",
        aspectClass[aspect],
        rounded && "rounded-2xl",
        containerClassName
      )}
    >
      <Image
        src={finalSrc}
        alt={alt}
        fill
        sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
        priority={priority}
        onError={() => setErrored(true)}
        className={cn("object-cover", className)}
        {...rest}
      />
    </div>
  );
}

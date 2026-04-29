import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizes = { sm: "h-7", md: "h-8", lg: "h-10" }[size];
  return (
    <Link
      href="/"
      aria-label="Safe Step Paws home"
      className={cn(
        "inline-flex items-center gap-2 text-sage-dark hover:opacity-80 transition-opacity",
        className
      )}
    >
      <span className={cn("inline-block", sizes)}>
        <svg
          viewBox="0 0 64 64"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M6 36 Q 16 22 32 22 T 58 36"
            fill="none"
            stroke="#5A7A5A"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          <g fill="#2C3E2C">
            <ellipse cx="20" cy="32" rx="4.2" ry="5.6" />
            <ellipse cx="32" cy="26" rx="4.4" ry="5.8" />
            <ellipse cx="44" cy="32" rx="4.2" ry="5.6" />
            <path d="M22 50 Q 32 38 42 50 Q 42 58 32 58 Q 22 58 22 50 Z" />
          </g>
        </svg>
      </span>
      <span className="font-serif text-lg sm:text-xl font-medium leading-none tracking-tightish">
        Safe Step Paws
      </span>
    </Link>
  );
}

import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

export function Stars({
  value = 5,
  size = "md",
  className,
}: {
  value?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = { sm: "h-3.5 w-3.5", md: "h-4 w-4", lg: "h-5 w-5" }[size];
  const v = Math.max(0, Math.min(5, value));
  return (
    <div className={cn("inline-flex items-center gap-0.5", className)} aria-label={`${v} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = i + 1 <= Math.round(v);
        return (
          <Star
            key={i}
            className={cn(sizes, fill ? "fill-sage-mid text-sage-mid" : "text-sage-mid/40")}
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
}

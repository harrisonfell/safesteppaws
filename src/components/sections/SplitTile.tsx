import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

interface SplitTileProps {
  eyebrow?: string;
  heading: string;
  body: string;
  cta: { href: string; label: string };
  image: string;
  alt: string;
  imageAspect?: "1/1" | "16/9" | "4/5";
  reverse?: boolean;
}

export function SplitTile({
  eyebrow,
  heading,
  body,
  cta,
  image,
  alt,
  imageAspect = "4/5",
  reverse = false,
}: SplitTileProps) {
  return (
    <section className="mt-20 sm:mt-28">
      <div className="container-wide grid gap-10 lg:grid-cols-12 items-center">
        <div className={cn("lg:col-span-6", reverse ? "lg:order-2" : "lg:order-1")}>
          <Reveal>
            <SmartImage src={image} alt={alt} aspect={imageAspect} />
          </Reveal>
        </div>
        <div className={cn("lg:col-span-5 lg:col-start-8", reverse ? "lg:order-1 lg:col-start-1" : "lg:order-2")}>
          <Reveal delay={0.05}>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl mt-3 leading-tight text-balance">
              {heading}
            </h2>
            <p className="mt-5 text-base sm:text-lg text-ink/80 max-w-prose text-pretty">
              {body}
            </p>
            <Link href={cta.href} className="btn-primary mt-6">
              {cta.label}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

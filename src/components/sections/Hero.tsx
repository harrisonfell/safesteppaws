import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage";
import { IMG } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section className="relative">
      <div className="container-wide pt-10 sm:pt-14 lg:pt-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">For senior, post-surgery, slip-prone dogs</p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-4 text-balance leading-[1.05]">
                Confidence under every paw.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-ink/80 max-w-prose text-pretty">
                A thin silicone grip pad that gives senior, post-surgery, and
                slip-prone dogs steady footing on the floors they live on every
                day.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/products/safe-step-paws-anti-slip-paw-pads"
                  className="btn-primary"
                >
                  Shop Safe Step Paws
                </Link>
                <Link href="/pages/how-it-works" className="btn-secondary">
                  See how it works
                </Link>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <SmartImage
                src={IMG.heroEditorial}
                alt="Senior golden retriever standing in a calm cream living room with hardwood floors and sage accents."
                aspect="16/9"
                priority
                sizes="(min-width: 1024px) 60vw, 100vw"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { SmartImage } from "@/components/ui/SmartImage";
import { Stars } from "@/components/ui/Stars";
import { Reveal } from "@/components/ui/Reveal";
import { AdShopCard } from "@/components/product/AdShopCard";
import { StickyMobileCta } from "@/components/site/StickyMobileCta";
import { IMG } from "@/lib/images";

export const metadata: Metadata = {
  title: "Stop the scrambling on hardwood. Safe Step Paws.",
  description:
    "A thin silicone grip pad that disappears under your dog's fur and gives them steady footing on the rooms they live in every day.",
  alternates: { canonical: "/pages/safe-floors" },
};

const STEPS = [
  { n: "01", h: "Peel.", b: "One pad, one paw, no fuss." },
  { n: "02", h: "Press.", b: "Hold for a few seconds against a clean, dry pad." },
  { n: "03", h: "Walk.", b: "Most dogs forget they are wearing them within minutes." },
];

const REVIEWS = [
  {
    name: "Marcy P.",
    quote: "Our 13-year-old lab can finally cross the kitchen without spreading out.",
  },
  {
    name: "Jordan K.",
    quote: "TPLO recovery has been less stressful for everyone. He stopped sliding.",
  },
  {
    name: "Aisha R.",
    quote: "The only thing my dachshund has actually kept on. Tile is no longer a no-go.",
  },
  {
    name: "Theo B.",
    quote: "We removed three rugs and the kitchen finally feels like a kitchen again.",
  },
];

export default function SafeFloorsPage() {
  return (
    <>
      <section className="relative">
        <div className="container-wide pt-10 lg:pt-14">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="eyebrow">For senior + slip-prone dogs</p>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-4 leading-[1.05] text-balance">
                  Stop the scrambling on hardwood.
                </h1>
                <p className="mt-5 text-base sm:text-lg text-ink/80 max-w-prose">
                  Safe Step Paws is a thin silicone grip pad that disappears
                  under your dog's fur and gives them steady footing on the
                  rooms they live in every day.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="#shop" className="btn-primary">Shop Safe Step Paws</a>
                  <a href="#how" className="btn-secondary">How it works</a>
                </div>
                <div className="mt-6 inline-flex items-center gap-3 text-sm text-ink/70">
                  <Stars value={5} />
                  <span>30-day promise. Free US shipping over $40.</span>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <SmartImage
                  src={IMG.r2.chocLabMarble}
                  alt="A chocolate Labrador stands steadily on glossy marble tile in a warm room."
                  aspect="16/9"
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mt-20 sm:mt-24">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow text-center">How it works</p>
            <h2 className="font-serif text-3xl sm:text-4xl mt-3 text-center text-balance">
              Three steps. Calmer floors.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.05}>
                <article className="bg-cream-soft rounded-2xl p-6 border border-sage-dark/5 h-full">
                  <span className="eyebrow">{s.n}</span>
                  <h3 className="font-serif text-2xl text-sage-dark mt-2">{s.h}</h3>
                  <p className="mt-2 text-sm text-ink/80">{s.b}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="mt-20 sm:mt-24">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow text-center">From dog parents</p>
            <h2 className="font-serif text-3xl sm:text-4xl mt-3 text-center text-balance">
              Real homes, real floors.
            </h2>
            <p className="mt-2 text-center text-xs text-ink/55">
              Verified review (placeholder) cards until Loox starts collecting real reviews.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REVIEWS.map((r) => (
              <article key={r.name} className="bg-cream-soft rounded-2xl p-5 border border-sage-dark/5 h-full flex flex-col">
                <Stars value={5} size="sm" />
                <p className="mt-3 text-sm text-ink/85 text-pretty">{r.quote}</p>
                <p className="mt-auto pt-4 text-xs font-medium text-sage-dark">{r.name}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Product card */}
      <section id="shop" className="mt-20 sm:mt-24 scroll-mt-20">
        <div className="container-wide">
          <Reveal>
            <p className="eyebrow text-center">Shop</p>
            <h2 className="font-serif text-3xl sm:text-4xl mt-3 text-center text-balance">
              One 4-pack. Seven sizes.
            </h2>
          </Reveal>
          <div className="mt-10 max-w-3xl mx-auto">
            <AdShopCard image={IMG.pdpLead} />
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="mt-20 sm:mt-24">
        <div className="container-tight">
          <div className="rounded-2xl bg-cream-soft border border-sage-dark/10 p-8 sm:p-10 text-center">
            <p className="eyebrow">30 day promise</p>
            <h2 className="font-serif text-2xl sm:text-3xl mt-3 text-balance">
              Try Safe Step Paws at home.
            </h2>
            <p className="mt-3 text-sm text-ink/80 max-w-prose mx-auto">
              If they are not the right fit for your dog, contact us within 30
              days and we will make it right.
            </p>
            <a href="#shop" className="btn-primary mt-6">Add to cart</a>
          </div>
        </div>
      </section>

      <div className="h-20 md:h-0" aria-hidden="true" />
      <StickyMobileCta href="#shop" label="Add to cart" />
    </>
  );
}

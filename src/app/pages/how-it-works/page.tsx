import type { Metadata } from "next";
import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage";
import { IMG } from "@/lib/images";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Peel, press, walk. The full guide to applying Safe Step Paws, the materials we use, sizing, and replacement cadence.",
  alternates: { canonical: "/pages/how-it-works" },
};

const STEPS = [
  {
    n: "01",
    h: "Peel.",
    b: "Wipe the central pad of the paw with a clean, dry cloth. Peel the backing from the silicone pad. Each pad is sized to cover one full paw print.",
    image: IMG.r2.handAttaching,
    alt: "A hand peels and lines up a Safe Step Paws pad against a sleeping retriever's paw.",
  },
  {
    n: "02",
    h: "Press.",
    b: "Place the pad on the central paw print and hold for a few seconds. The adhesive sets within 15 minutes. Distract your dog with a chew or a meal during that window.",
    image: IMG.applying,
    alt: "An owner presses a Safe Step Paws pad into place on their dog's paw.",
  },
  {
    n: "03",
    h: "Walk.",
    b: "Most dogs forget they are wearing them within minutes. Plan to swap each pad as it begins to lift. Wear time is 1 to 3 days per pad.",
    image: IMG.step3Senior,
    alt: "A senior dog rests calmly on a hardwood floor.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <section className="container-wide py-16 sm:py-20">
        <p className="eyebrow">How it works</p>
        <h1 className="font-serif text-4xl sm:text-5xl mt-3 text-balance leading-tight">
          Three steps. Calmer floors at home.
        </h1>
        <p className="mt-5 max-w-2xl text-base sm:text-lg text-ink/80 text-pretty">
          Safe Step Paws is the simplest version of the fix for a slick floor.
          One pad, one paw, no boots and no socks. Here is exactly how it goes
          on, what it is made of, and how often to swap.
        </p>
      </section>

      <section>
        <div className="container-wide grid gap-12">
          {STEPS.map((s, i) => (
            <article
              key={s.n}
              className={`grid gap-8 lg:grid-cols-12 items-center ${
                i % 2 === 1 ? "" : ""
              }`}
            >
              <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <SmartImage src={s.image} alt={s.alt} aspect="4/5" />
              </div>
              <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-1" : "lg:col-start-8"}`}>
                <span className="eyebrow">Step {s.n}</span>
                <h2 className="font-serif text-3xl sm:text-4xl mt-3 leading-tight text-balance">
                  {s.h}
                </h2>
                <p className="mt-4 text-base text-ink/80 max-w-prose">{s.b}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container-wide mt-20 sm:mt-24 grid gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Materials</p>
          <h2 className="font-serif text-3xl mt-3 text-balance leading-tight">
            What it is made of.
          </h2>
          <p className="mt-4 text-base text-ink/80 max-w-prose">
            One single piece of soft, matte black silicone with a fine fabric
            weave texture. Skin-safe and pet-safe. Very thin and very
            flexible. Designed to sit low against the central paw pad, fully
            under the fur.
          </p>
        </div>
        <div>
          <p className="eyebrow">Sizing and cadence</p>
          <h2 className="font-serif text-3xl mt-3 text-balance leading-tight">
            7 sizes. 1 to 3 days per pad.
          </h2>
          <p className="mt-4 text-base text-ink/80 max-w-prose">
            We make sizes XS through XXXL, fit by the width of the central
            paw pad. Plan on a fresh set every 1 to 3 days, depending on your
            floors, your dog's activity, and how much they lick at it.
          </p>
        </div>
      </section>

      <section className="container-tight mt-20 sm:mt-24">
        <div className="rounded-2xl bg-cream-soft border border-sage-dark/10 p-8 sm:p-10">
          <p className="eyebrow">What it is not</p>
          <h2 className="font-serif text-3xl mt-3 text-balance">
            Plain rules of the road.
          </h2>
          <ul className="mt-5 space-y-3 text-base text-ink/85">
            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sage-mid" aria-hidden="true" />
              <span>Safe Step Paws is not a medical device. It does not diagnose, treat, or replace professional veterinary care.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sage-mid" aria-hidden="true" />
              <span>Not designed for outdoor heavy abrasion or wet outdoor use.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sage-mid" aria-hidden="true" />
              <span>Not a substitute for stair gates, ramps, or other home safety tools your vet recommends.</span>
            </li>
          </ul>
        </div>
        <div className="mt-10 text-center">
          <Link href="/products/safe-step-paws-anti-slip-paw-pads" className="btn-primary">
            Shop Safe Step Paws
          </Link>
        </div>
      </section>
    </>
  );
}

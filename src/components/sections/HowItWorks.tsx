import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";
import { IMG } from "@/lib/images";

const STEPS = [
  {
    n: "01",
    image: IMG.r2.handAttaching,
    alt: "A hand gently presses a single black silicone Safe Step Paws pad onto the underside of a dog's paw.",
    heading: "Peel.",
    body: "One pad, one paw, no fuss.",
  },
  {
    n: "02",
    image: IMG.applying,
    alt: "An owner kneels and presses a Safe Step Paws pad into place on a relaxed dog's paw.",
    heading: "Press.",
    body: "Hold for a few seconds against a clean, dry pad.",
  },
  {
    n: "03",
    image: IMG.step3Senior,
    alt: "A senior dog lies calmly on a hardwood floor, paws relaxed.",
    heading: "Walk.",
    body: "Most dogs forget they are wearing them within minutes.",
  },
];

export function HowItWorks() {
  return (
    <section className="mt-20 sm:mt-28">
      <div className="container-wide">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">How it works</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl mt-3 text-balance leading-tight">
              Three steps. Calmer floors.
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.05}>
              <article className="bg-cream-soft rounded-2xl overflow-hidden border border-sage-dark/5">
                <SmartImage
                  src={s.image}
                  alt={s.alt}
                  aspect="4/5"
                  rounded={false}
                />
                <div className="p-6">
                  <span className="eyebrow">{s.n}</span>
                  <h3 className="font-serif text-2xl text-sage-dark mt-2">{s.heading}</h3>
                  <p className="mt-2 text-sm text-ink/80 max-w-prose">{s.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

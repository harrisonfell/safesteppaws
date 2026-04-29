import { Stars } from "@/components/ui/Stars";
import { Reveal } from "@/components/ui/Reveal";

const REVIEWS = [
  {
    name: "Marcy P.",
    quote:
      "Our 13-year-old lab can finally cross the kitchen without spreading out. We are using these every other day and the change in her confidence is real.",
  },
  {
    name: "Jordan K.",
    quote:
      "Recovery from his TPLO has been less stressful for everyone. He stopped sliding when he stood up from the couch, which is exactly what I wanted.",
  },
  {
    name: "Aisha R.",
    quote:
      "I spent months buying socks and rugs. These are the only thing my dachshund has actually kept on. Tile is no longer a no-go zone.",
  },
];

export function ReviewsPlaceholder() {
  return (
    <section className="mt-20 sm:mt-28">
      <div className="container-wide">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">Real homes, real floors</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl mt-3 text-balance leading-tight">
              From the dog parents using them.
            </h2>
            <p className="mt-3 text-sm text-ink/60">
              Real reviews are collected by Loox once orders ship. The cards
              below are placeholders so we never publish fake testimonials.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.05}>
              <article className="bg-cream-soft rounded-2xl p-6 border border-sage-dark/5 shadow-soft h-full flex flex-col">
                <Stars value={5} />
                <p className="mt-3 text-base text-ink/85 text-pretty">{r.quote}</p>
                <div className="mt-auto pt-5 flex items-center justify-between text-xs">
                  <span className="font-medium text-sage-dark">{r.name}</span>
                  <span className="text-ink/50">Verified review (placeholder)</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

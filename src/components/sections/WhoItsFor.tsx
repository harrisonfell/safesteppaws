import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";
import { IMG } from "@/lib/images";

const TILES = [
  {
    image: IMG.r2.elderlyPoodle,
    alt: "An older woman gently rests her hand on her senior poodle's back in a sunlit room.",
    heading: "Senior dogs.",
    body: "Aging joints and tired toes get steady ground at home.",
  },
  {
    image: IMG.r2.dachshundTile,
    alt: "A long-bodied dachshund standing carefully on glossy white tile.",
    heading: "Small + slick floors.",
    body: "Tile, laminate, and marble stop being slip zones.",
  },
  {
    image: IMG.multiDog,
    alt: "A French bulldog and a German shepherd sit together on a light oak floor in a calm cream living room.",
    heading: "Multi-dog homes.",
    body: "4-packs in 7 sizes, mix and match.",
  },
];

export function WhoItsFor() {
  return (
    <section className="mt-20 sm:mt-28">
      <div className="container-wide">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">Who it is for</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl mt-3 text-balance leading-tight">
              The dogs we built it for.
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TILES.map((t, i) => (
            <Reveal key={t.heading} delay={i * 0.05}>
              <article className="bg-cream-soft rounded-2xl overflow-hidden border border-sage-dark/5 shadow-soft">
                <SmartImage
                  src={t.image}
                  alt={t.alt}
                  aspect="1/1"
                  rounded={false}
                  containerClassName=""
                />
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-sage-dark">{t.heading}</h3>
                  <p className="mt-2 text-sm text-ink/80">{t.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { SmartImage } from "@/components/ui/SmartImage";
import { IMG } from "@/lib/images";
import { Reveal } from "@/components/ui/Reveal";

export function PullQuote() {
  return (
    <section className="mt-20 sm:mt-28">
      <div className="container-wide">
        <Reveal>
          <figure className="relative overflow-hidden rounded-2xl">
            <SmartImage
              src={IMG.r2.seniorGoldenPortrait}
              alt="Close portrait of a senior golden retriever resting calmly indoors."
              aspect="16/9"
              rounded={false}
              sizes="100vw"
              containerClassName="rounded-2xl"
            />
            <div className="absolute inset-0 bg-sage-dark/65" aria-hidden="true" />
            <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-10">
              <blockquote className="max-w-3xl text-center text-cream-soft">
                <p className="font-serif text-2xl sm:text-3xl lg:text-4xl leading-snug text-pretty">
                  "Within a week she stopped freezing at the kitchen door. That
                  is the most peace I have had in months."
                </p>
                <figcaption className="mt-5 text-sm text-cream-soft/80">
                  Lina T., golden retriever mom.{" "}
                  <span className="opacity-70">
                    (Verified review placeholder until Loox starts collecting real reviews.)
                  </span>
                </figcaption>
              </blockquote>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

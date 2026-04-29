import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage";
import { Reveal } from "@/components/ui/Reveal";

export function EditorialBanner({
  image,
  alt,
  heading,
  body,
  ctaLabel,
  ctaHref,
}: {
  image: string;
  alt: string;
  heading: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  return (
    <section className="mt-20 sm:mt-28">
      <div className="container-wide">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl">
            <SmartImage
              src={image}
              alt={alt}
              aspect="16/9"
              rounded={false}
              sizes="100vw"
              containerClassName="rounded-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sage-dark/65 via-sage-dark/25 to-transparent" />
            <div className="absolute inset-0 flex">
              <div className="self-end p-6 sm:p-10 lg:p-14 max-w-2xl text-cream-soft">
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-cream-soft text-balance leading-tight">
                  {heading}
                </h2>
                <p className="mt-4 text-base sm:text-lg text-cream-soft/85 max-w-prose">
                  {body}
                </p>
                <Link
                  href={ctaHref}
                  className="btn mt-6 bg-cream-soft text-sage-dark hover:bg-cream px-6 py-3 text-sm tracking-wide"
                >
                  {ctaLabel}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { EmailCapture } from "@/components/site/EmailCapture";
import { Reveal } from "@/components/ui/Reveal";

export function EmailCaptureBand() {
  return (
    <section className="mt-20 sm:mt-28">
      <div className="container-tight">
        <Reveal>
          <div className="rounded-2xl bg-cream-soft border border-sage-dark/10 shadow-soft p-8 sm:p-12 text-center">
            <p className="eyebrow">Free guide</p>
            <h2 className="font-serif text-3xl sm:text-4xl mt-3 text-balance">
              Get the senior-dog floor guide.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink/80 max-w-prose mx-auto">
              One email, one PDF, real tips on making your home safer for an
              aging dog. No spam.
            </p>
            <div className="mt-6 max-w-md mx-auto">
              <EmailCapture
                buttonLabel="Send me the guide"
                placeholder="you@example.com"
                source="home-band"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

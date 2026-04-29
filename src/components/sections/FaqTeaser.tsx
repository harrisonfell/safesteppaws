import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { FAQ_TEASER } from "@/lib/faq";

export function FaqTeaser() {
  return (
    <section className="mt-20 sm:mt-28">
      <div className="container-tight">
        <Reveal>
          <p className="eyebrow text-center">Quick answers</p>
          <h2 className="font-serif text-3xl sm:text-4xl mt-3 text-center text-balance leading-tight">
            Common questions, short answers.
          </h2>
        </Reveal>
        <div className="mt-10">
          <Accordion items={FAQ_TEASER} defaultOpen={0} />
        </div>
        <div className="mt-8 flex justify-center">
          <Link href="/pages/faq" className="btn-secondary">
            See all FAQs
          </Link>
        </div>
      </div>
    </section>
  );
}

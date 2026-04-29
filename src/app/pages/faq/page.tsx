import type { Metadata } from "next";
import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";
import { FAQ_FULL } from "@/lib/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Sizing, application, wear time, multi-dog homes, returns, shipping, and subscription questions about Safe Step Paws.",
  alternates: { canonical: "/pages/faq" },
};

export default function FaqPage() {
  return (
    <article className="container-tight py-16 sm:py-20">
      <p className="eyebrow">FAQ</p>
      <h1 className="font-serif text-4xl sm:text-5xl mt-3 text-balance leading-tight">
        Common questions, plain answers.
      </h1>
      <p className="mt-4 text-base text-ink/80 max-w-prose">
        Have a question we did not cover? {""}
        <Link href="/pages/contact" className="text-sage-mid hover:text-sage-dark underline-offset-4 hover:underline">
          Send us a note.
        </Link>
      </p>
      <div className="mt-10">
        <Accordion items={FAQ_FULL} defaultOpen={0} />
      </div>
    </article>
  );
}

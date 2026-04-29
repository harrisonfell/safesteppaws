import type { Metadata } from "next";
import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage";
import { IMG } from "@/lib/images";

export const metadata: Metadata = {
  title: "About",
  description:
    "Safe Step Paws started with one specific senior dog and one specific kitchen floor. Built quietly for the dogs who deserve calmer ground at home.",
  alternates: { canonical: "/pages/about" },
};

export default function AboutPage() {
  return (
    <article className="container-tight py-16 sm:py-20">
      <p className="eyebrow">About</p>
      <h1 className="font-serif text-4xl sm:text-5xl mt-3 text-balance leading-tight">
        Built for one specific dog. Then for thousands like her.
      </h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-5 items-start">
        <div className="lg:col-span-2">
          <SmartImage
            src={IMG.r2.bedroomBeagle}
            alt="A senior beagle rests in a bedroom with soft afternoon light, wood floors, and a sage throw."
            aspect="4/5"
          />
        </div>
        <div className="lg:col-span-3 space-y-5 text-base text-ink/85 max-w-prose">
          <p>
            Safe Step Paws started with my 13-year-old retriever, Honey, and a
            kitchen she suddenly refused to walk into. The floors had not
            changed. She had. Her back legs were tired, her toes splayed, and
            every step on the tile turned into a slow scramble.
          </p>
          <p>
            We tried boots. We tried socks. We tried a runner from the door to
            her water bowl, then another runner, then another, until our home
            looked like an obstacle course. Nothing fixed the actual problem,
            which was traction at the exact place where her paw met the floor.
          </p>
          <p>
            Safe Step Paws is the simplest version of that fix. A thin silicone
            grip pad that sits low under the fur and gives senior, post-surgery,
            and slip-prone dogs steady footing on the floors they live on every
            day. Not a medical device. Not a miracle. Just steady ground at
            home.
          </p>
          <p>
            We launched in the US in 2026. We ship from a US warehouse. We
            stand behind every order with a 30-day promise.
          </p>
          <div className="pt-4">
            <Link
              href="/products/safe-step-paws-anti-slip-paw-pads"
              className="btn-primary"
            >
              Shop Safe Step Paws
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

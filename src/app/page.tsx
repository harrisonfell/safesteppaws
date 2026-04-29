import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { SplitTile } from "@/components/sections/SplitTile";
import { EditorialBanner } from "@/components/sections/EditorialBanner";
import { WhoItsFor } from "@/components/sections/WhoItsFor";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PullQuote } from "@/components/sections/PullQuote";
import { ReviewsPlaceholder } from "@/components/sections/ReviewsPlaceholder";
import { FaqTeaser } from "@/components/sections/FaqTeaser";
import { EmailCaptureBand } from "@/components/sections/EmailCaptureBand";
import { IMG } from "@/lib/images";

export const metadata: Metadata = {
  title: "Safe Step Paws. Confidence under every paw.",
  description:
    "A thin silicone grip pad that gives senior, post-surgery, and slip-prone dogs steady footing on hardwood, tile, laminate, vinyl, marble, and stairs. 1 to 3 day wear time. Free US shipping over $40.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Safe Step Paws. Confidence under every paw.",
    description:
      "Steady footing for senior, post-surgery, and slip-prone dogs at home.",
    url: "/",
    images: [{ url: IMG.heroEditorial }],
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />

      <SplitTile
        eyebrow="Confident steps"
        heading="Confident steps, again."
        body="Watch your senior dog stand up, walk, and turn without that scared little scramble. Safe Step Paws adds traction at the exact point where their paw meets the floor."
        cta={{ href: "/pages/how-it-works", label: "See how it works" }}
        image={IMG.r2.smilingChocLab}
        alt="A smiling chocolate Lab stands confidently on hardwood floor in a bright, calm room."
        imageAspect="1/1"
      />

      <SplitTile
        eyebrow="No boots, no socks, no rug maze"
        heading="No boots. No socks. No rug maze."
        body="A thin silicone grip pad that sits low on the paw and disappears under fur. Most dogs forget they are wearing them within minutes."
        cta={{ href: "/products/safe-step-paws-anti-slip-paw-pads", label: "Try Safe Step Paws" }}
        image={IMG.r2.macroPadOnPaw}
        alt="Macro view of a hand pinching a single black silicone Safe Step Paws pad against a dog's paw, showing how thin it is."
        imageAspect="16/9"
        reverse
      />

      <EditorialBanner
        image={IMG.editorial2}
        alt="A senior labrador walks across a glossy tile kitchen floor in soft afternoon light."
        heading="Built for the rooms your dog avoids."
        body="Hardwood. Tile. Laminate. Vinyl. Marble. Stairs. The slick surfaces that make beautiful homes also make scary floors for senior, post-surgery, and weak-rear-leg dogs. Safe Step Paws is designed for exactly those rooms."
        ctaLabel="Shop sizes"
        ctaHref="/products/safe-step-paws-anti-slip-paw-pads"
      />

      <WhoItsFor />
      <HowItWorks />
      <PullQuote />
      <ReviewsPlaceholder />
      <FaqTeaser />
      <EmailCaptureBand />
    </>
  );
}

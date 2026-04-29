import type { Metadata } from "next";
import { Gallery, type GalleryImage } from "@/components/product/Gallery";
import { BuyBox } from "@/components/product/BuyBox";
import { Accordion } from "@/components/ui/Accordion";
import { ReviewsPlaceholder } from "@/components/sections/ReviewsPlaceholder";
import { SmartImage } from "@/components/ui/SmartImage";
import { IMG } from "@/lib/images";
import { PRODUCT, SIZE_GUIDE, subscriptionPrice } from "@/lib/product";
import { FAQ_FULL } from "@/lib/faq";

export const metadata: Metadata = {
  title:
    "Safe Step Paws. Anti-Slip Paw Pads for Hardwood, Tile, and Stairs.",
  description:
    "Silicone grip pads that give senior and post-surgery dogs steady footing on slick floors. 1 to 3 day wear time. Free US shipping over $40.",
  alternates: { canonical: PRODUCT.url },
  openGraph: {
    title:
      "Safe Step Paws. Anti-Slip Paw Pads for Hardwood, Tile, and Stairs.",
    description:
      "Silicone grip pads that give senior and post-surgery dogs steady footing on slick floors.",
    url: PRODUCT.url,
    images: [{ url: IMG.pdpLead }],
  },
};

const GALLERY: GalleryImage[] = [
  {
    src: IMG.pdpLead,
    alt: "Studio top-down view of the Safe Step Paws 4-pack on warm cream paper.",
  },
  {
    src: IMG.r2.sideThinness,
    alt: "Side profile of a paw with Safe Step Paws attached, showing how thin the pad is.",
  },
  {
    src: IMG.r2.singlePadMacro,
    alt: "Close macro of a single Safe Step Paws silicone pad with fine fabric weave texture.",
  },
  {
    src: IMG.r2.padFlexed,
    alt: "A Safe Step Paws pad held flexed between two fingers to show flexibility.",
  },
  {
    src: IMG.r2.macroPadOnPaw,
    alt: "Macro of a hand pinching a Safe Step Paws pad against a dog's paw.",
  },
  {
    src: IMG.r2.handAttaching,
    alt: "A hand attaches a Safe Step Paws pad to the underside of a sleeping retriever's paw.",
  },
  {
    src: IMG.r2.seniorGoldenPortrait,
    alt: "Calm portrait of a senior golden retriever resting indoors.",
  },
];

export default function ProductPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: PRODUCT.name,
    image: [
      `https://safesteppaws.com${IMG.pdpLead}`,
      `https://safesteppaws.com${IMG.r2.singlePadMacro}`,
      `https://safesteppaws.com${IMG.r2.macroPadOnPaw}`,
    ],
    description: PRODUCT.description,
    brand: { "@type": "Brand", name: PRODUCT.brand },
    sku: `SSP-${PRODUCT.color.toUpperCase()}`,
    color: PRODUCT.color,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: PRODUCT.rating.toFixed(1),
      reviewCount: 1,
      bestRating: "5",
      worstRating: "1",
    },
    offers: PRODUCT.sizes.map((s) => ({
      "@type": "Offer",
      sku: `SSP-${PRODUCT.color.toUpperCase()}-${s}`,
      price: PRODUCT.basePrice.toFixed(2),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: `https://safesteppaws.com${PRODUCT.url}?size=${s}`,
      itemCondition: "https://schema.org/NewCondition",
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="container-wide py-10 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Gallery images={GALLERY} />
          <div>
            <BuyBox image={GALLERY[0].src} />
          </div>
        </div>
      </section>

      {/* Why dogs need it */}
      <section className="mt-12 sm:mt-20">
        <div className="container-wide grid gap-10 lg:grid-cols-2 items-center">
          <SmartImage
            src={IMG.r2.macroPadOnPaw}
            alt="Macro of a Safe Step Paws pad pressed against a dog's paw."
            aspect="1/1"
          />
          <div>
            <p className="eyebrow">Why dogs need it</p>
            <h2 className="font-serif text-3xl sm:text-4xl mt-3 leading-tight text-balance">
              Traction at the exact place it matters.
            </h2>
            <p className="mt-4 text-base text-ink/80 max-w-prose">
              Slick floors strip dogs of confidence. Their toes splay, their
              back legs slip, and they start avoiding rooms entirely. Safe
              Step Paws sits low on the central pad of the paw and adds a fine
              silicone grip exactly where the dog meets the floor. Most dogs
              forget they are wearing them within minutes.
            </p>
            <p className="mt-4 text-base text-ink/80 max-w-prose">
              The pad is matte black, very thin, and very flexible. It is not a
              boot, not a sock, not a rug. It is the simplest version of the
              fix.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-12 sm:mt-20">
        <div className="container-wide grid gap-10 lg:grid-cols-2 items-center">
          <div className="lg:order-2">
            <SmartImage
              src={IMG.r2.handAttaching}
              alt="A hand applies a Safe Step Paws pad to a relaxed dog's paw."
              aspect="1/1"
            />
          </div>
          <div className="lg:order-1">
            <p className="eyebrow">How it goes on</p>
            <h2 className="font-serif text-3xl sm:text-4xl mt-3 leading-tight text-balance">
              Peel. Press. Walk.
            </h2>
            <ol className="mt-4 space-y-3 text-base text-ink/80 max-w-prose list-decimal pl-5">
              <li>Wipe the central paw pad clean and dry.</li>
              <li>Peel the backing and place the pad on the central pad.</li>
              <li>
                Hold for a few seconds. Distract your dog for the first 15
                minutes while the adhesive sets.
              </li>
              <li>
                Replace each pad as it begins to lift. Plan on 1 to 3 days per
                pad.
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Sizing */}
      <section id="sizing" className="mt-16 sm:mt-24">
        <div className="container-wide">
          <p className="eyebrow">Sizing</p>
          <h2 className="font-serif text-3xl sm:text-4xl mt-3 leading-tight text-balance">
            Find the right size in 60 seconds.
          </h2>
          <p className="mt-3 text-base text-ink/80 max-w-prose">
            Measure the widest part of your dog's central paw pad. If you are
            between sizes, size up.
          </p>
          <div className="mt-8 overflow-hidden rounded-2xl border border-sage-dark/10 bg-cream-soft">
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[640px]">
                <thead className="bg-cream-deep/60">
                  <tr className="text-left">
                    <th className="px-5 py-3 font-medium text-sage-dark">Size</th>
                    <th className="px-5 py-3 font-medium text-sage-dark">Inches</th>
                    <th className="px-5 py-3 font-medium text-sage-dark">Centimeters</th>
                    <th className="px-5 py-3 font-medium text-sage-dark">Examples</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZE_GUIDE.map((row, i) => (
                    <tr
                      key={row.size}
                      className={
                        i % 2 === 0
                          ? "border-t border-sage-dark/5"
                          : "border-t border-sage-dark/5 bg-cream/40"
                      }
                    >
                      <td className="px-5 py-3 font-medium text-sage-dark">{row.size}</td>
                      <td className="px-5 py-3 tabular-nums">{row.pawWidthIn}</td>
                      <td className="px-5 py-3 tabular-nums">{row.pawWidthCm}</td>
                      <td className="px-5 py-3 text-ink/85">{row.examples}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Materials and care */}
      <section className="mt-16 sm:mt-24">
        <div className="container-wide grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Materials</p>
            <h2 className="font-serif text-3xl sm:text-4xl mt-3 leading-tight text-balance">
              Made from soft, matte silicone.
            </h2>
            <p className="mt-4 text-base text-ink/80 max-w-prose">
              Each pad is a single piece of black silicone with a fine fabric
              weave texture. Matte finish so it does not catch the light.
              Flexible enough to bend easily between your fingers, thin enough
              to disappear under fur.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink/85">
              <li>· One central pad and four toe pads, fused into a single silhouette.</li>
              <li>· Skin-safe, pet-safe, food-grade silicone.</li>
              <li>· No nails, no ties, no boots.</li>
            </ul>
          </div>
          <div>
            <p className="eyebrow">Care</p>
            <h2 className="font-serif text-3xl sm:text-4xl mt-3 leading-tight text-balance">
              Replace every 1 to 3 days of wear.
            </h2>
            <p className="mt-4 text-base text-ink/80 max-w-prose">
              Plan on swapping a full set every 1 to 3 days, depending on your
              floors and your dog. The pad is single use. Subscribe and we will
              ship a fresh 4-pack every 2 weeks at {""}
              <span className="font-medium text-sage-dark tabular-nums">
                ${subscriptionPrice().toFixed(2)}
              </span>
              .
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink/85">
              <li>· If a pad lifts early, swap that one rather than the whole set.</li>
              <li>· Keep unused pads sealed in their pouch to preserve the adhesive.</li>
              <li>· Not for outdoor heavy abrasion or wet outdoor use.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mt-16 sm:mt-24">
        <div className="container-tight">
          <p className="eyebrow text-center">FAQ</p>
          <h2 className="font-serif text-3xl sm:text-4xl mt-3 text-center text-balance leading-tight">
            Everything we get asked.
          </h2>
          <div className="mt-8">
            <Accordion items={FAQ_FULL} defaultOpen={0} />
          </div>
        </div>
      </section>

      <ReviewsPlaceholder />
    </>
  );
}

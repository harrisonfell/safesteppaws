import { type AccordionItemData } from "@/components/ui/Accordion";

export const FAQ_FULL: AccordionItemData[] = [
  {
    q: "How do I find the right size?",
    a: (
      <>
        Measure the widest part of your dog's central paw pad in inches or
        centimeters. Match that number to the sizing chart on the product page.
        If you are between sizes, size up. The pad should sit fully under the
        central paw print without wrapping past the toes.
      </>
    ),
  },
  {
    q: "How long does each pad wear?",
    a: (
      <>
        Each pad wears 1 to 3 days, depending on your floors, your dog's
        activity, and how much they lick at it. Plan to swap a full set roughly
        every 1 to 3 days for steady traction.
      </>
    ),
  },
  {
    q: "Do I need to shave my dog's paw?",
    a: (
      <>
        No. The pad is designed to sit low against the central paw print under
        the fur. If your dog has very long fur between the toes, a light trim
        can help adhesion, but most dogs do not need anything trimmed.
      </>
    ),
  },
  {
    q: "Can I use Safe Step Paws with multiple dogs?",
    a: (
      <>
        Yes. Each 4-pack covers one dog for one application. For multi-dog
        homes, order one 4-pack per dog or stock up so each dog has a fresh
        rotation.
      </>
    ),
  },
  {
    q: "What if my dog licks at their paws?",
    a: (
      <>
        Most dogs leave the pads alone after the first hour. If your dog is a
        committed licker, distract them with a chew or a meal during the first
        15 minutes, which is when the adhesive is fully setting.
      </>
    ),
  },
  {
    q: "Hardwood, tile, vinyl, marble. Which floors are these for?",
    a: (
      <>
        Safe Step Paws is built for indoor slick floors. Hardwood, tile,
        laminate, vinyl, marble, and finished stairs all work well. For outdoor
        rough surfaces, we do not recommend them.
      </>
    ),
  },
  {
    q: "Is it safe to use after surgery?",
    a: (
      <>
        Many of our customers use Safe Step Paws while their dog recovers from
        surgery to keep them from sliding at home. Always follow your
        veterinarian's recovery plan. Safe Step Paws is not a medical device
        and is not a substitute for professional care.
      </>
    ),
  },
  {
    q: "Do you have a size for very large breeds?",
    a: (
      <>
        Yes. We make sizes through XXXL for great danes, mastiffs, and large
        newfoundlands. Use the sizing chart and measure the central paw pad.
      </>
    ),
  },
  {
    q: "Will it bother my dog to wear them?",
    a: (
      <>
        Most dogs forget they are wearing them within minutes. The pad is thin
        and flexible, so it moves with the paw rather than against it.
      </>
    ),
  },
  {
    q: "How does the subscription work?",
    a: (
      <>
        Subscribe and save 10 percent. We ship a fresh 4-pack every 2 weeks. You
        can pause, change frequency, or cancel any time from your account.
      </>
    ),
  },
  {
    q: "How fast is shipping?",
    a: (
      <>
        Orders ship from our US warehouse within 1 business day. Most US orders
        arrive in 3 to 5 business days. Free shipping on orders over $40.
      </>
    ),
  },
  {
    q: "What is your return policy?",
    a: (
      <>
        We offer a 30-day promise. If Safe Step Paws is not the right fit for
        your dog, contact us within 30 days and we will make it right.
      </>
    ),
  },
];

export const FAQ_TEASER: AccordionItemData[] = FAQ_FULL.filter((_, i) =>
  [0, 1, 2, 11].includes(i)
);

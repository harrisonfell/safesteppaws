export const PRODUCT = {
  handle: "safe-step-paws-anti-slip-paw-pads",
  name: "Safe Step Paws Anti-Slip Paw Pads",
  shortName: "Safe Step Paws",
  url: "/products/safe-step-paws-anti-slip-paw-pads",
  basePrice: 34.99,
  subscriptionDiscount: 0.1,
  freeShippingThreshold: 40,
  description:
    "A thin silicone grip pad that gives senior, post-surgery, and slip-prone dogs steady footing on hardwood, tile, laminate, vinyl, marble, and stairs. One pad covers a full paw print. Sold in a 4-pack, one full set of paws.",
  brand: "Safe Step Paws",
  color: "Black",
  sizes: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"] as const,
  defaultSize: "M",
  rating: 4.8,
  reviewCount: 0,
  benefits: [
    "Wears 1 to 3 days per pad",
    "Sits low under the fur, invisible from above",
    "Designed for slick floors at home",
  ],
} as const;

export type ProductSize = (typeof PRODUCT.sizes)[number];

export function subscriptionPrice(): number {
  return Number((PRODUCT.basePrice * (1 - PRODUCT.subscriptionDiscount)).toFixed(2));
}

export const SIZE_GUIDE: Array<{
  size: ProductSize;
  pawWidthIn: string;
  pawWidthCm: string;
  examples: string;
}> = [
  { size: "XS", pawWidthIn: "Up to 1.0 in", pawWidthCm: "Up to 2.5 cm", examples: "Yorkie, Chihuahua, Toy Poodle" },
  { size: "S", pawWidthIn: "1.0 to 1.4 in", pawWidthCm: "2.5 to 3.5 cm", examples: "Mini Dachshund, Shih Tzu, Maltese" },
  { size: "M", pawWidthIn: "1.4 to 1.8 in", pawWidthCm: "3.5 to 4.5 cm", examples: "Beagle, French Bulldog, Cocker Spaniel" },
  { size: "L", pawWidthIn: "1.8 to 2.2 in", pawWidthCm: "4.5 to 5.5 cm", examples: "Border Collie, Aussie, small Lab" },
  { size: "XL", pawWidthIn: "2.2 to 2.6 in", pawWidthCm: "5.5 to 6.5 cm", examples: "Golden Retriever, Lab, Boxer" },
  { size: "XXL", pawWidthIn: "2.6 to 3.0 in", pawWidthCm: "6.5 to 7.5 cm", examples: "GSD, Rottweiler, Bernese" },
  { size: "XXXL", pawWidthIn: "3.0 in and up", pawWidthCm: "7.5 cm and up", examples: "Great Dane, Mastiff, large Newfoundland" },
];

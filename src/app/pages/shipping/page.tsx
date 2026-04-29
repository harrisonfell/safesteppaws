import type { Metadata } from "next";
import { PolicyLayout } from "@/components/site/PolicyLayout";

export const metadata: Metadata = {
  title: "Shipping",
  description:
    "Shipping speed, carriers, and where Safe Step Paws ships. US shipping from a US warehouse.",
  alternates: { canonical: "/pages/shipping" },
};

export default function ShippingPage() {
  return (
    <PolicyLayout eyebrow="Shipping" title="How and when we ship.">
      <p>
        We ship Safe Step Paws from a US warehouse. Orders placed before 1pm ET
        on a business day ship the same day. Orders placed after 1pm ET ship
        the following business day.
      </p>

      <h2>Speed</h2>
      <p>
        Most US orders arrive in 3 to 5 business days. Tracked orders include a
        live link emailed to you when the label is created.
      </p>

      <h2>Cost</h2>
      <p>
        Free standard shipping on orders over $40. Orders under $40 ship for a
        flat $4.95.
      </p>

      <h2>Where we ship</h2>
      <p>
        We currently ship to all 50 US states, including Alaska and Hawaii. We
        do not ship internationally yet. Drop us a note if you want to be the
        first to know when we open international shipping.
      </p>

      <h2>Lost or delayed</h2>
      <p>
        If your order has not moved in 7 business days, contact us at
        support@safesteppaws.com with your order number and we will sort it
        out.
      </p>
    </PolicyLayout>
  );
}

import type { Metadata } from "next";
import { PolicyLayout } from "@/components/site/PolicyLayout";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms that govern your use of safesteppaws.com.",
  alternates: { canonical: "/pages/terms" },
};

export default function TermsPage() {
  return (
    <PolicyLayout eyebrow="Terms" title="Terms of service.">
      <p>
        These terms govern your use of safesteppaws.com and the purchase of
        Safe Step Paws products. By using the site, you agree to these terms.
        If you do not agree, please do not use the site.
      </p>

      <h2>Eligibility</h2>
      <p>
        You must be at least 18 years old to place an order. If you are
        younger, please ask a parent or guardian to order on your behalf.
      </p>

      <h2>Product information</h2>
      <p>
        Safe Step Paws is a consumer pet accessory. It is not a medical
        device. It does not diagnose, treat, or replace veterinary care.
        Always follow your veterinarian's guidance for your dog's health and
        recovery.
      </p>

      <h2>Orders</h2>
      <p>
        We may decline or cancel an order if we suspect fraud, if a product is
        out of stock, or if there is a pricing error. If we cancel an order
        you already paid for, we will refund the full amount to your original
        payment method.
      </p>

      <h2>Subscriptions</h2>
      <p>
        Subscription plans renew automatically every 2 weeks until you cancel.
        You can pause, change frequency, or cancel any time from your account
        before the next billing date.
      </p>

      <h2>Intellectual property</h2>
      <p>
        Safe Step Paws, the logo, the photography, and the site copy are owned
        by Safe Step Paws. Please do not copy or republish without written
        permission.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, Safe Step Paws is not liable
        for any indirect, incidental, or consequential damages arising from
        your use of the products or the site. Our total liability is limited
        to the amount you paid for the product.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms from time to time. The updated date is shown
        below. Continued use of the site after changes go live counts as
        acceptance of the new terms.
      </p>

      <p className="text-sm text-ink/60">Last updated: April 2026.</p>
    </PolicyLayout>
  );
}

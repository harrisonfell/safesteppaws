import type { Metadata } from "next";
import { PolicyLayout } from "@/components/site/PolicyLayout";

export const metadata: Metadata = {
  title: "Refund policy",
  description:
    "Our 30-day promise. If Safe Step Paws is not the right fit for your dog, we will make it right.",
  alternates: { canonical: "/pages/refund" },
};

export default function RefundPage() {
  return (
    <PolicyLayout eyebrow="Refunds" title="The 30 day promise.">
      <p>
        We want Safe Step Paws to actually help your dog. If they are not the
        right fit, contact us within 30 days of delivery and we will make it
        right. That can mean a free size exchange, a refund, or store credit,
        whichever you prefer.
      </p>

      <h2>How to start a return</h2>
      <p>
        Email support@safesteppaws.com with your order number and a quick note
        on what is going on. We will respond within 24 hours on business days
        with next steps.
      </p>

      <h2>What you do not need to do</h2>
      <ul>
        <li>You do not need to return used pads. Throw the unused ones away or recycle them per local guidance.</li>
        <li>You do not need a receipt. Your order number is enough.</li>
        <li>You do not need to argue with anyone. We will sort it out.</li>
      </ul>

      <h2>Refund timing</h2>
      <p>
        Approved refunds typically post to the original payment method within
        5 to 10 business days, depending on your bank.
      </p>

      <h2>Subscriptions</h2>
      <p>
        Subscription orders fall under the same 30-day promise. You can pause,
        change frequency, or cancel any time from your account.
      </p>
    </PolicyLayout>
  );
}

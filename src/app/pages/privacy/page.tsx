import type { Metadata } from "next";
import { PolicyLayout } from "@/components/site/PolicyLayout";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Safe Step Paws collects, uses, and protects your data.",
  alternates: { canonical: "/pages/privacy" },
};

export default function PrivacyPage() {
  return (
    <PolicyLayout eyebrow="Privacy" title="What we collect, what we do with it.">
      <p>
        Safe Step Paws is a US launch. This privacy policy covers our US
        customers. EU and UK users should not rely on this policy for GDPR
        compliance. {""}
        <strong>TODO: full GDPR-compliant privacy policy before opening EU and UK shipping.</strong>
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>Contact details you give us. Name, email, shipping address, phone.</li>
        <li>Order information. Items, totals, payment status. Card details are processed by our payment processor and never stored on our servers.</li>
        <li>Site analytics. Page views, device type, referrer. Used to make the site work better.</li>
        <li>Email engagement. Whether you opened a newsletter or clicked a link.</li>
      </ul>

      <h2>Why we collect it</h2>
      <ul>
        <li>To take and ship your order.</li>
        <li>To answer support questions.</li>
        <li>To send the newsletter you asked for and improve the products.</li>
        <li>To prevent fraud and protect the store.</li>
      </ul>

      <h2>Who sees your data</h2>
      <p>
        Trusted vendors who help us run the store. That includes our shipping
        carriers, our payment processor, our email tool, and our analytics
        tool. We do not sell your data to anyone.
      </p>

      <h2>Cookies</h2>
      <p>
        We use a few essential cookies to run the cart and the checkout. We
        also use a small number of analytics cookies. You can clear cookies in
        your browser settings any time.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>You can unsubscribe from marketing email at any time using the link in the footer of any email.</li>
        <li>You can request a copy of your data, or ask us to delete it, by writing to support@safesteppaws.com.</li>
      </ul>

      <h2>Children</h2>
      <p>
        Our site is not directed to children under 13. We do not knowingly
        collect data from children under 13.
      </p>

      <h2>Updates</h2>
      <p>
        We will update this policy as we grow. The updated date is shown
        below. If we make a change that affects how we use your existing
        data, we will email you.
      </p>

      <p className="text-sm text-ink/60">Last updated: April 2026.</p>
    </PolicyLayout>
  );
}

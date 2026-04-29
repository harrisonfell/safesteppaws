import type { Metadata } from "next";
import { ContactForm } from "@/components/site/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Safe Step Paws support. We respond within 24 hours on business days.",
  alternates: { canonical: "/pages/contact" },
};

export default function ContactPage() {
  return (
    <article className="container-tight py-16 sm:py-20">
      <p className="eyebrow">Contact</p>
      <h1 className="font-serif text-4xl sm:text-5xl mt-3 text-balance leading-tight">
        Real people. Real replies.
      </h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div className="text-base text-ink/80 max-w-prose space-y-4">
          <p>
            Send us a note and we will get back to you within 24 hours on
            business days. If you are sizing, please include your dog's central
            paw pad width, breed, and weight if you have it.
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <span className="text-ink/60">Email </span>
              <a
                href="mailto:support@safesteppaws.com"
                className="text-sage-mid hover:text-sage-dark underline-offset-4 hover:underline"
              >
                support@safesteppaws.com
              </a>
            </li>
            <li>
              <span className="text-ink/60">Hours </span>
              Monday to Friday, 9am to 5pm ET
            </li>
            <li>
              <span className="text-ink/60">Response time </span>
              Within 24 hours on business days
            </li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </article>
  );
}

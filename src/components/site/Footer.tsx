import Link from "next/link";
import { Logo } from "./Logo";
import { EmailCapture } from "./EmailCapture";

const SHOP = [
  { href: "/products/safe-step-paws-anti-slip-paw-pads", label: "Safe Step Paws" },
  { href: "/pages/how-it-works", label: "How it works" },
  { href: "/pages/safe-floors", label: "For slick floors" },
];
const HELP = [
  { href: "/pages/faq", label: "FAQ" },
  { href: "/pages/shipping", label: "Shipping" },
  { href: "/pages/refund", label: "Refunds" },
  { href: "/pages/contact", label: "Contact" },
];
const COMPANY = [
  { href: "/pages/about", label: "About" },
  { href: "/pages/terms", label: "Terms" },
  { href: "/pages/privacy", label: "Privacy" },
];

export function Footer() {
  return (
    <footer className="bg-sage-dark text-cream-soft mt-24">
      {/* Custom section 1 */}
      <section className="border-b border-cream-soft/10">
        <div className="container-wide py-16 grid gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow text-cream-soft/70">Our promise</p>
            <h2 className="font-serif text-3xl sm:text-4xl mt-3 text-cream-soft">
              30 day promise.
            </h2>
          </div>
          <p className="text-base text-cream-soft/85 max-w-prose">
            Try Safe Step Paws at home. If they are not the right fit for your dog,
            contact us within 30 days and we will make it right.
          </p>
        </div>
      </section>

      {/* Custom section 2 */}
      <section className="border-b border-cream-soft/10">
        <div className="container-wide py-16 grid gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow text-cream-soft/70">Why we built this</p>
            <h2 className="font-serif text-3xl sm:text-4xl mt-3 text-cream-soft">
              Made for the dogs who deserve it.
            </h2>
          </div>
          <p className="text-base text-cream-soft/85 max-w-prose">
            Senior dogs. Post-surgery dogs. Dogs who freeze at slick floors. We
            built Safe Step Paws to give them the steady ground they need at home.
          </p>
        </div>
      </section>

      {/* Columns */}
      <div className="container-wide py-14 grid gap-10 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <Logo className="text-cream-soft [&_span]:text-cream-soft" />
          <p className="mt-4 text-sm text-cream-soft/70 max-w-xs">
            Calm floors at home for senior, post-surgery, and slip-prone dogs.
          </p>
        </div>

        <FooterCol heading="Shop" links={SHOP} />
        <FooterCol heading="Help" links={HELP} />

        <div>
          <h3 className="text-sm font-medium tracking-wide text-cream-soft mb-3">
            Stay in touch
          </h3>
          <p className="text-sm text-cream-soft/70 mb-3">
            Senior-dog floor tips, no spam.
          </p>
          <EmailCapture
            variant="footer"
            buttonLabel="Subscribe"
            source="footer"
            placeholder="Email address"
          />
        </div>
      </div>

      {/* Company column appears on the bottom row to keep balanced */}
      <div className="container-wide pb-10 grid gap-6 md:grid-cols-2 items-end">
        <FooterCol heading="Company" links={COMPANY} inline />
        <PaymentIcons />
      </div>

      <div className="border-t border-cream-soft/10">
        <div className="container-wide py-6 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between text-xs text-cream-soft/60">
          <p>© {new Date().getFullYear()} Safe Step Paws. All rights reserved.</p>
          <p>Made for steady floors at home.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  heading,
  links,
  inline = false,
}: {
  heading: string;
  links: { href: string; label: string }[];
  inline?: boolean;
}) {
  return (
    <div>
      <h3 className="text-sm font-medium tracking-wide text-cream-soft mb-3">
        {heading}
      </h3>
      <ul className={inline ? "flex flex-wrap gap-x-5 gap-y-2" : "space-y-2"}>
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-sm text-cream-soft/75 hover:text-cream-soft transition-colors"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PaymentIcons() {
  const items = ["Visa", "Mastercard", "Amex", "Discover", "Apple Pay", "Shop Pay", "PayPal"];
  return (
    <div className="flex flex-wrap gap-2 justify-start md:justify-end">
      {items.map((label) => (
        <span
          key={label}
          aria-label={label}
          className="inline-flex items-center justify-center h-7 px-3 rounded-md bg-cream-soft/10 border border-cream-soft/15 text-[10px] tracking-wider uppercase text-cream-soft/80"
        >
          {label}
        </span>
      ))}
    </div>
  );
}

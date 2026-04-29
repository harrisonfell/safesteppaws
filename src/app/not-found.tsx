import Link from "next/link";

export default function NotFound() {
  return (
    <article className="container-tight py-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="font-serif text-4xl sm:text-5xl mt-3 text-balance">
        That page wandered off.
      </h1>
      <p className="mt-4 text-base text-ink/70 max-w-prose mx-auto">
        Let us get you back to steady ground.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn-primary">Go home</Link>
        <Link href="/products/safe-step-paws-anti-slip-paw-pads" className="btn-secondary">
          Shop
        </Link>
      </div>
    </article>
  );
}

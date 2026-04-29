const ITEMS = [
  "Wears 1 to 3 days",
  "Fits under the fur",
  "7 sizes from XS to XXXL",
  "30-day promise",
];

export function TrustStrip() {
  return (
    <section className="mt-14 sm:mt-20 border-y border-sage-dark/10 bg-cream-soft/60">
      <div className="container-wide py-5 sm:py-6 grid grid-cols-2 sm:grid-cols-4 gap-y-3 sm:gap-y-0 text-center">
        {ITEMS.map((label, i) => (
          <div
            key={label}
            className={`flex items-center justify-center gap-3 text-sm text-ink/80 ${
              i > 0 ? "sm:border-l sm:border-sage-dark/10" : ""
            }`}
          >
            <span aria-hidden="true" className="hidden sm:inline-block h-px w-6 bg-sage-line" />
            <span>{label}</span>
            <span aria-hidden="true" className="hidden sm:inline-block h-px w-6 bg-sage-line" />
          </div>
        ))}
      </div>
    </section>
  );
}

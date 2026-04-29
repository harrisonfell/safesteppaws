// Replace the global layout chrome with a minimal header for paid traffic.
// Next.js layouts compose, so we render a simple wrapper here. The root layout
// still provides the announcement bar, header, footer, and cart drawer; this
// adds a top spacing block so the page reads as a focused landing page.

export default function SafeFloorsLayout({ children }: { children: React.ReactNode }) {
  return <div className="ad-landing">{children}</div>;
}

import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { CartDrawer } from "@/components/site/CartDrawer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "opsz"],
});

const SITE_URL = "https://safesteppaws.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Safe Step Paws. Anti-slip paw pads for senior dogs.",
    template: "%s · Safe Step Paws",
  },
  description:
    "A thin silicone grip pad that gives senior, post-surgery, and slip-prone dogs steady footing on hardwood, tile, laminate, vinyl, marble, and stairs.",
  applicationName: "Safe Step Paws",
  authors: [{ name: "Safe Step Paws" }],
  keywords: [
    "anti-slip paw pads",
    "senior dog hardwood",
    "dog paw grip",
    "slippery floor dog",
    "post-surgery dog",
  ],
  openGraph: {
    type: "website",
    siteName: "Safe Step Paws",
    title: "Safe Step Paws. Anti-slip paw pads for senior dogs.",
    description:
      "Steady footing for senior, post-surgery, and slip-prone dogs at home.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Safe Step Paws",
    description:
      "Steady footing for senior, post-surgery, and slip-prone dogs at home.",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="bg-cream text-ink min-h-screen flex flex-col">
        <a
          href="#main"
          className="sr-only-focusable absolute top-2 left-2 z-50 rounded-full bg-sage-dark px-4 py-2 text-cream-soft text-sm"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}

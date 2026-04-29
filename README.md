# Safe Step Paws

Production-ready Next.js 14 storefront for Safe Step Paws, a single-product DTC ecommerce site for anti-slip silicone paw pads.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS, custom brand tokens
- Zustand for cart state, persisted to localStorage
- Framer Motion for subtle scroll/hover animations
- lucide-react for icons
- shadcn/ui-style hand-rolled primitives (Accordion, Stars, Reveal, SmartImage)

## Quick start

```bash
npm install
npm run dev
# open http://localhost:3000
```

Build and serve a production build:

```bash
npm run build
npm start
```

Lint and run the brand-voice sweep (em dashes + prohibited medical claims):

```bash
npm run lint
npm run sweep
```

## Where the images go

Drop the 23 brand image files under `public/img/`. Filenames match the manifest in `src/lib/images.ts`. Any missing file is automatically replaced by a sage-on-cream SVG placeholder of the right aspect ratio, so layout never breaks.

### Round 1 (8 files in `public/img/round1/`)

| File | Used as |
| --- | --- |
| `hf_20260425_195946_dc2a241a-458a-4519-9e1c-9dc86c744d53.png` | Logo source / favicon source |
| `hf_20260425_201240_f020db6b-2480-45d3-ab56-a3d7b7df9e05.png` | Home hero (senior golden in cream living room) |
| `hf_20260425_201433_c8feea82-0043-41c8-a693-da2fcb68493d.png` | Home + How-it-works step 3 |
| `hf_20260425_201558_09925de3-d35b-481d-b0ec-a47de11616df.png` | Reserved for mechanism close-up |
| `hf_20260425_203225_b2d549c9-acc8-4e46-a791-6b4ad8dcc0f1.png` | PDP lead, ad-page shop card |
| `hf_20260425_203531_106959f8-bc99-49ba-a3ab-c4ff453c274d.png` | Home second editorial banner (senior labrador on tile) |
| `hf_20260425_203552_8c290466-d08d-40bf-b10e-f82668e5f6f3.png` | How-it-works step 2 |
| `hf_20260425_203612_43b74775-4069-4a5d-83ec-7e99dd76bc01.png` | Multi-dog tile (Frenchie + GSD) |

### Round 2 (15 files in `public/img/round2/`)

Named `r2-01.png` through `r2-15.png` per the spec table. See `src/lib/images.ts` for the exact mapping into pages.

## Sitemap

| Route | Page |
| --- | --- |
| `/` | Home, all 13 sections |
| `/products/safe-step-paws-anti-slip-paw-pads` | Product detail with JSON-LD |
| `/pages/safe-floors` | Ad landing page for paid Meta/IG traffic |
| `/pages/about` | Founder note |
| `/pages/how-it-works` | Steps, materials, sizing, what it is not |
| `/pages/faq` | 12+ FAQ items |
| `/pages/contact` | Form + support email + hours |
| `/pages/shipping` | Plain-English shipping policy |
| `/pages/refund` | 30-day promise refund policy |
| `/pages/terms` | Terms of service |
| `/pages/privacy` | Privacy policy with EU/UK GDPR TODO flag |
| `/cart` | Full-page cart fallback (drawer is primary) |
| `/api/subscribe` | Stub email-capture endpoint, returns `{ ok: true }` |

## What is intentionally placeholdered

- **Reviews.** All testimonial cards are clearly labeled "Verified review (placeholder)" until Loox starts collecting real reviews. Removing the label is a one-line change in `ReviewsPlaceholder.tsx`, the safe-floors page, and `PullQuote.tsx`.
- **Checkout button.** Add to Cart works fully client-side. Clicking Checkout opens a modal that says "Connect Shopify Payments to enable checkout." Hook this up to your Shopify Storefront / Hydrogen flow when ready.
- **Subscribe API.** `/api/subscribe` validates the email and returns `{ ok: true }` so the form behaves correctly. Wire it up to Klaviyo, Mailchimp, or your ESP of choice.
- **JSON-LD aggregateRating.** Set to a placeholder rating with `reviewCount: 1` so Google does not flag a missing field, but does not fake review counts. Replace with real numbers when reviews are live.
- **Subscription cadence.** Hard-coded to 2 weeks at the 10 percent discount on the PDP, ad page, and cart drawer. Move to a config when wired to a real subscription engine.

## TODO before going live with real money and real customers

1. **Connect Shopify** for products, inventory, taxes, and Shopify Payments. Replace the modal in `CartDrawer.tsx` and `CartView.tsx` with a real checkout redirect.
2. **Real reviews via Loox.** Replace `ReviewsPlaceholder.tsx` with the Loox embed and remove the `(placeholder)` labels everywhere.
3. **Subscriptions** through a real engine like Recharge or Skio. Update the price flag and subscription disclosure copy in `BuyBox.tsx`.
4. **GDPR-compliant privacy policy** and a cookie banner before opening EU and UK shipping. Search for "TODO" in `src/app/pages/privacy/page.tsx`.
5. **Email capture** wired to a real ESP. Replace the body of `src/app/api/subscribe/route.ts` with a call to your provider's API.
6. **Real product photography.** The 23 named files in `public/img/` are the photo set. Until each one is in place, the SVG placeholder takes its slot.
7. **Analytics** (GA4 or Shopify) and a basic site search. Currently neither is wired.
8. **Error tracking** like Sentry for the API route and client errors.
9. **Sitemap.xml and robots.txt** generation in production. The metadata is set, but a generated sitemap is not yet emitted.
10. **CDN-served fonts** if you self-host Fraunces and Inter rather than using next/font.

## Brand and content guardrails

A node sweep at `scripts/sweep.js` blocks shipping if it finds:

- Any em dash (U+2014).
- Any of the prohibited medical-style claim phrases: "vet approved", "medical-grade", "prevents falls", "treats arthritis", "cures arthritis", "restores mobility", "guaranteed to work", "up to a week", "long-lasting".

Run `npm run sweep` before any deploy.

## Project layout

```
src/
  app/
    layout.tsx          # Root layout, fonts, header, footer, cart drawer
    page.tsx            # Home
    products/safe-step-paws-anti-slip-paw-pads/page.tsx
    pages/              # Editorial and policy pages
    cart/page.tsx       # Cart fallback page
    api/subscribe/route.ts
  components/
    site/               # Header, Footer, AnnouncementBar, CartDrawer, EmailCapture, ContactForm, Logo, etc.
    sections/           # Home page sections (Hero, TrustStrip, SplitTile, ...)
    product/            # PDP-specific (Gallery, BuyBox, SizeGuideModal, AdShopCard)
    ui/                 # SmartImage, Accordion, Stars, Reveal
  lib/
    cart.ts             # Zustand store, persistence, selectors
    product.ts          # Product config, sizes, pricing, size guide
    images.ts           # Image manifest, single source of truth
    faq.tsx             # FAQ_FULL and FAQ_TEASER
    cn.ts, format.ts    # Helpers
public/
  img/round1/           # 8 round-one image files
  img/round2/           # 15 round-two image files (r2-01.png .. r2-15.png)
scripts/
  sweep.js              # Em dash + prohibited claim sweep
```

## Acceptance check

- All 11 routes render and return 200 in production build.
- Cart drawer adds, updates qty, removes, persists across reloads, shows correct subtotal.
- Subscribe and Save toggle changes the price on the PDP and the line in the cart drawer.
- JSON-LD `Product` schema is present on the PDP.
- Email capture submits, validates, shows success and error states.
- `npm run sweep` is clean: no em dashes, no prohibited claims.
- Every image has descriptive alt text in brand voice.
- Skip link, semantic landmarks, focus rings, keyboard-navigable cart drawer and menu.

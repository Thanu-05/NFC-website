# ONXCARD — Website

Marketing site and storefront for **ONXCARD**: *Your Identity. Beyond the Card.*

Built with Next.js (App Router) + TypeScript and plain CSS design tokens. No other runtime dependencies.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck
```

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` before deploying. Canonical URLs, the sitemap, robots and Open Graph tags all use it.

## Where to edit things

| What | File |
| --- | --- |
| Brand name, legal name, social links, navigation | `src/config/site.ts` |
| Markets (CA/LK): currency, locale, time zone, contact details, hours, shipping options | `src/config/regions.ts` |
| **What is live vs. in development** (drives every "Available / In development" badge) | `src/config/features.ts` |
| Products: copy, per-region prices, availability, finishes, personalisation, photos | `src/data/products.ts` |
| FAQ | `src/data/faqs.ts` |
| Design tokens (colour, type, spacing, motion) | `src/styles/tokens.css` |

### Placeholders on purpose
Nothing unconfirmed is invented. Prices, materials, shipping rates and estimates, contact phone numbers, social links, the legal entity and parts of the legal pages are `null`/empty. They render as a dashed **"To be confirmed"** marker. Search the site for that marker before launch.

- **Prices** are set per region, in minor units (`prices: { CA: 4900, LK: 1500000 }`). There is deliberately no currency conversion.
- **Photography**: put images in `/public/products/…` and set `image` on the product. Until then an illustrative CSS render is shown and labelled as such.
- **Legal pages** (`/privacy`, `/terms`) are drafts that reference PIPEDA and Sri Lanka's PDPA No. 9 of 2022. Have counsel review them.

## Integrations (not yet connected)

| Area | Status | How to connect |
| --- | --- | --- |
| Forms (contact, quote, newsletter) | Validated server-side, with honeypot, origin check and rate limit. Responds "not yet connected" until configured. | Set `FORM_WEBHOOK_URL` (and optionally `FORM_WEBHOOK_SECRET` for an HMAC signature). See `src/app/api/forms/[form]/route.ts`. |
| Orders | The cart opens WhatsApp with the order filled in. Delivery to Sri Lanka goes to the Sri Lankan number, everywhere else to the Canadian one (`whatsapp` in `src/config/site.ts`). The country is suggested from the IP address on Vercel, Cloudflare or Netlify (`/api/country`), and from the time zone elsewhere. | Send a test order to each number. |
| Online payments / tax / shipping rates | Not connected. | Implement `CheckoutProvider` in `src/lib/commerce/checkout.ts` (e.g. Stripe for CA, PayHere for LK) and register it. A "Pay online" button then appears in the cart. |
| Customer accounts | `/account` explains that it requires integration. | Add an auth provider. |
| Rate limiting | In-memory, per instance. | Use a shared store (e.g. Redis) when running more than one instance. |

## Structure

```
src/
  app/              routes, metadata, sitemap.ts, robots.ts, opengraph-image.tsx, api/forms
  components/
    layout/         Header, Footer, RegionSelect, Providers
    ui/             primitives (buttons, badges, section heads), Icon, RevealObserver
    visuals/        CardVisual, Phone/Profile, Browser, Dashboard mockups
    commerce/       Price, CollectionCard, ShopCatalogue, ProductPurchase, CartView
    forms/          Contact, Quote, Newsletter + shared fields and submit hook
    sections/       TapDemo (interactive NFC/QR demo), OfficeClocks (time-zone aware)
  config/ data/ lib/ styles/
```

SEO: unique titles and descriptions per page, Open Graph and Twitter tags, a generated OG image, sitemap, robots, and JSON-LD (Organization, Product, FAQPage, BreadcrumbList).

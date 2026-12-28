import type { RegionCode } from "@/config/regions";
import { cardDesigns, type CardDesign } from "@/data/cards";

/**
 * Product catalogue. Materials, specifications and prices are NOT invented:
 * anything unconfirmed is null and renders as "to be confirmed".
 */
export type CardFinish = "essential" | "signature" | "business" | "custom";

export type Product = {
  slug: string;
  name: string;
  audience: "individual" | "business";
  finish: CardFinish;
  tagline: string;
  summary: string;
  overview: string;
  benefits: string[];
  /** Main card artwork in /public. null falls back to an illustrative render. */
  image: string | null;
  /** Card colours, shown in the gallery and offered at purchase. The first is the default. */
  designs: CardDesign[];
  /** Price per region in minor units (cents). null = not yet confirmed. */
  prices: Record<RegionCode, number | null>;
  /** Markets where the product can be ordered. */
  availableIn: RegionCode[];
  /** Confirmed material / finish options. Empty until confirmed. */
  finishes: string[];
  /** Confirmed personalisation options. Empty until confirmed. */
  personalisation: string[];
  /** Ordering mode: direct add-to-cart, or a quote request. */
  purchase: "cart" | "quote";
  faqs: { q: string; a: string }[];
};

const sharedFaqs = [
  { q: "Does the person I meet need an app?", a: "No. Your profile opens in their phone's browser. No app is required on their side." },
  { q: "What if their phone doesn't support NFC?", a: "Every Onxcard profile can also be shared by QR code, so anyone with a camera can open it." },
];

export const products: Product[] = [
  {
    slug: "wzcard-essential",
    name: "Onxcard Essential",
    audience: "individual",
    finish: "essential",
    tagline: "Simplicity, perfected.",
    summary: "For everyday professionals who want a simple, elegant digital business card.",
    overview:
      "Everything you need to make a confident first impression. Onxcard Essential pairs a clean, understated card with a digital profile that keeps your details current long after the meeting ends.",
    benefits: ["Share your details with a single tap", "Update your profile at any time", "QR sharing included"],
    image: cardDesigns.essentialBlack.front,
    designs: [cardDesigns.essentialBlack, cardDesigns.essentialWhite, cardDesigns.essentialBlue],
    prices: { CA: null, LK: null },
    availableIn: ["CA", "LK"],
    finishes: [],
    personalisation: [],
    purchase: "cart",
    faqs: sharedFaqs,
  },
  {
    slug: "wzcard-signature",
    name: "Onxcard Signature",
    audience: "individual",
    finish: "signature",
    tagline: "A distinctive presence.",
    summary: "For individuals who appreciate premium design and a distinctive professional presence.",
    overview:
      "Onxcard Signature is for those who consider every detail. A more distinctive card, designed to be noticed, connected to a digital profile that reflects the care you bring to your work.",
    benefits: ["Premium card design", "A profile that reflects your standards", "QR sharing included"],
    image: null,
    designs: [],
    prices: { CA: null, LK: null },
    availableIn: ["CA", "LK"],
    finishes: [],
    personalisation: [],
    purchase: "cart",
    faqs: sharedFaqs,
  },
  {
    slug: "wzcard-business",
    name: "Onxcard Business",
    audience: "business",
    finish: "business",
    tagline: "One brand. Every introduction.",
    summary: "For companies looking to provide employees with consistent digital identities.",
    overview:
      "Give every member of your team a consistent, professional way to introduce themselves and your company. Onxcard Business brings company-branded cards and employee profiles together under one standard.",
    benefits: ["Company-branded cards", "Consistent employee profiles", "Pricing tailored to your team"],
    image: cardDesigns.businessBlack.front,
    designs: [cardDesigns.businessBlack, cardDesigns.businessWhite, cardDesigns.businessBlue],
    prices: { CA: null, LK: null },
    availableIn: ["CA", "LK"],
    finishes: [],
    personalisation: [],
    purchase: "quote",
    faqs: [
      ...sharedFaqs,
      { q: "How are business orders priced?", a: "Business pricing depends on team size and requirements. Request a quote and we will prepare a proposal for you." },
    ],
  },
  {
    slug: "wzcard-custom",
    name: "Onxcard Custom",
    audience: "business",
    finish: "custom",
    tagline: "Made for you alone.",
    summary: "For businesses and individuals looking for bespoke designs and personalised experiences.",
    overview:
      "When your identity calls for something singular. Onxcard Custom is a collaborative process: we work with you to design a card and profile experience that is entirely your own.",
    benefits: ["Bespoke card design", "A personalised profile experience", "Guided design process"],
    image: null,
    designs: [],
    prices: { CA: null, LK: null },
    availableIn: ["CA", "LK"],
    finishes: [],
    personalisation: [],
    purchase: "quote",
    faqs: [
      ...sharedFaqs,
      { q: "How does the custom process work?", a: "Tell us about your idea through the quote form. We will follow up to discuss your requirements, design direction and timeline." },
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

/** The product's design for a colour, falling back to its default. Undefined if it has no designs. */
export function getDesign(product: Product, colour?: string) {
  return product.designs.find((d) => d.id === colour) ?? product.designs[0];
}

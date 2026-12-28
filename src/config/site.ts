/**
 * Global brand configuration.
 *
 * Values set to `null` are intentionally unconfirmed. The UI renders them as
 * visible "to confirm" markers so nothing invented ever reaches a customer.
 */
export const site = {
  name: "ONXCARD",
  legalName: null as string | null, // e.g. "Onxcard Technologies Inc."
  supportEmail: "support@onxcard.com",
  /** Order numbers in wa.me format: country code first, digits only. */
  whatsapp: { LK: "94725856101", CA: "14375518683" },
  tagline: "Your Identity. Beyond the Card.",
  secondaryTagline: "One Tap. A Lasting Impression.",
  description:
    "Onxcard is a digital identity platform for professionals and businesses in Canada and Sri Lanka. Share your professional identity with a single tap.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  social: {
    instagram: null as string | null, // e.g. "https://www.instagram.com/onxcard"
    linkedin: null as string | null, // e.g. "https://www.linkedin.com/company/onxcard"
  },
} as const;

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Shop", href: "/shop" },
  { label: "Individuals", href: "/individuals" },
  { label: "Businesses", href: "/business" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Our Story", href: "/our-story" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Explore",
    items: [
      { label: "Shop", href: "/shop" },
      { label: "Individuals", href: "/individuals" },
      { label: "Businesses", href: "/business" },
      { label: "How It Works", href: "/how-it-works" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/our-story" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Support",
    items: [
      { label: "Shipping and Returns", href: "/shipping-returns" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms and Conditions", href: "/terms" },
    ],
  },
];

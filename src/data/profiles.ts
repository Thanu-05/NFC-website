import type { IconName } from "@/components/ui/Icon";

/**
 * Customer profiles, each served at onxcard.com/<slug>.
 * Add one by adding an entry here and its images to /public/profiles/<slug>.
 * A slug must not match an existing page, such as "shop" or "contact".
 */
export type Profile = {
  slug: string;
  person: { first: string; last: string; title: string };
  company: string;
  tagline: string;
  /** Brand colours. `strong` carries white text; `soft` carries dark text. */
  theme: { strong: string; soft: string; background: string; text: string };
  logo: { src: string; width: number; height: number };
  cover: string;
  badges: string[];
  mobile: Phone;
  office: Phone;
  email: string;
  website: { label: string; url: string };
  address: { street: string; city: string; region: string; postalCode: string; country: string };
  action: { label: string; url: string };
  about: string[];
  social: { label: string; icon: IconName; url: string }[];
};

/** `dial` is the international number; `ext` is dialled after a pause. */
type Phone = { label: string; dial: string; ext?: string };

export const profiles: Profile[] = [
  {
    slug: "nichebakers",
    person: { first: "Yogan", last: "Kandasamy", title: "Plant Manager" },
    company: "Niche Bakers Corp.",
    tagline: "Home of Charlotte’s Baked Goods",
    theme: { strong: "#80561b", soft: "#cfab7a", background: "#faf5ed", text: "#3b2a1a" },
    logo: { src: "/profiles/nichebakers/logo.png", width: 350, height: 162 },
    cover: "/profiles/nichebakers/cover.jpg",
    badges: ["Dairy Kosher Certified", "Whole Grains Council Member", "Canadian Family Owned"],
    mobile: { label: "416-919-9001", dial: "+14169199001" },
    office: { label: "416-213-8696 ext. 228", dial: "+14162138696", ext: "228" },
    email: "yogan@nichebakers.com",
    website: { label: "nichebakers.com", url: "https://nichebakers.com/" },
    address: { street: "6680 Finch Avenue West, Suite 7", city: "Toronto", region: "Ontario", postalCode: "M9W 6C2", country: "Canada" },
    action: { label: "View Our Products", url: "https://nichebakers.com/our-products/" },
    about: [
      "Niche Bakers is a Canadian family-owned business, passionate about baking and providing delicious, high-quality desserts for all occasions at an affordable price.",
      "We use wholesome ingredients you would have in your own kitchen, like real chocolate, butter, eggs and milk, to create our cakes, squares, cookies and frozen pancakes.",
    ],
    social: [{ label: "Facebook", icon: "facebook", url: "https://www.facebook.com/pages/Niche-Bakers-Corp/216387578751405" }],
  },
];

export const getProfile = (slug: string) => profiles.find((p) => p.slug === slug);
export const fullName = (p: Profile) => `${p.person.first} ${p.person.last}`;
export const telUrl = (phone: Phone) => `tel:${phone.dial}${phone.ext ? `,${phone.ext}` : ""}`;

export function mapsUrl({ company, address: a }: Profile) {
  const query = `${company}, ${a.street}, ${a.city}, ${a.region} ${a.postalCode}, ${a.country}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

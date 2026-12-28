import { countryName } from "@/config/countries";
import { site } from "@/config/site";

export type WhatsAppOrder = {
  country: string;
  items: { name: string; colour?: string; quantity: number }[];
  delivery?: string;
  /** Formatted subtotal, or null while prices are unconfirmed. */
  subtotal: string | null;
};

/** Orders delivered to Sri Lanka go to the Sri Lankan number, all others to the Canadian one. */
export const whatsAppNumber = (country: string) => (country === "LK" ? site.whatsapp.LK : site.whatsapp.CA);

export function whatsAppOrderUrl({ country, items, delivery, subtotal }: WhatsAppOrder) {
  const message = [
    "Hi Onxcard, I'd like to place an order:",
    "",
    ...items.map((i) => `• ${i.quantity} × ${i.name}${i.colour ? ` (${i.colour})` : ""}`),
    "",
    `Deliver to: ${countryName(country)}`,
    ...(delivery ? [`Delivery option: ${delivery}`] : []),
    ...(subtotal ? [`Subtotal: ${subtotal}`] : []),
  ].join("\n");
  return `https://wa.me/${whatsAppNumber(country)}?text=${encodeURIComponent(message)}`;
}

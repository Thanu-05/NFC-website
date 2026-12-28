import { site } from "@/config/site";

/**
 * Regional configuration. Add a market by adding an entry here — every
 * region-aware component (selector, prices, shipping, contact) reads from it.
 *
 * Prices are configured per region on each product (see src/data/products.ts).
 * There is deliberately NO currency conversion: each market has its own price.
 */
export type RegionCode = "CA" | "LK";

export type ShippingOption = {
  id: string;
  label: string;
  /** Human-readable estimate, or null until confirmed. */
  estimate: string | null;
  /** Price in minor units (cents), or null until confirmed. */
  price: number | null;
};

export type Region = {
  code: RegionCode;
  country: string;
  currency: "CAD" | "LKR";
  locale: string;
  timeZone: string;
  city: string;
  /** Contact details, null until confirmed. */
  email: string | null;
  phone: string | null;
  address: string | null;
  /** Business hours in the region's local time, 24h clock. Mon=1 … Sun=7. */
  hours: { days: number[]; open: number; close: number };
  shipping: ShippingOption[];
  /** Tax display note. Tax calculation belongs to the checkout integration. */
  taxNote: string;
};

export const regions: Record<RegionCode, Region> = {
  CA: {
    code: "CA",
    country: "Canada",
    currency: "CAD",
    locale: "en-CA",
    timeZone: "America/Toronto",
    city: "Toronto",
    email: site.supportEmail,
    phone: null,
    address: null,
    hours: { days: [1, 2, 3, 4, 5], open: 9, close: 17 },
    shipping: [
      { id: "ca-standard", label: "Standard shipping", estimate: null, price: null },
      { id: "ca-express", label: "Express shipping", estimate: null, price: null },
    ],
    taxNote: "Applicable GST/HST/PST calculated at checkout.",
  },
  LK: {
    code: "LK",
    country: "Sri Lanka",
    currency: "LKR",
    locale: "en-LK",
    timeZone: "Asia/Colombo",
    city: "Colombo",
    email: site.supportEmail,
    phone: null,
    address: null,
    hours: { days: [1, 2, 3, 4, 5], open: 9, close: 17 },
    shipping: [
      { id: "lk-standard", label: "Island-wide delivery", estimate: null, price: null },
      { id: "lk-colombo", label: "Colombo express", estimate: null, price: null },
    ],
    taxNote: "Applicable taxes calculated at checkout.",
  },
};

export const regionList = Object.values(regions);
export const defaultRegion: RegionCode = "CA";

export function isRegionCode(value: unknown): value is RegionCode {
  return typeof value === "string" && value in regions;
}

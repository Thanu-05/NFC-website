import { regions, type RegionCode } from "@/config/regions";

/** Formats a minor-unit amount in the region's own currency. No conversion. */
export function formatPrice(minor: number, region: RegionCode) {
  const r = regions[region];
  return new Intl.NumberFormat(r.locale, { style: "currency", currency: r.currency }).format(minor / 100);
}

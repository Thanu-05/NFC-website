"use client";

import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useRegion } from "@/lib/region-context";
import { Tbc } from "@/components/ui/primitives";

/** Region-aware price. Never converts currencies; shows each market's own price. */
export function Price({ product }: { product: Product }) {
  const { region } = useRegion();
  if (!product.availableIn.includes(region.code)) return <span className="muted">Not available in {region.country}</span>;
  if (product.purchase === "quote") return <span>Pricing by quote</span>;
  const price = product.prices[region.code];
  return price == null ? <Tbc>Price to be confirmed</Tbc> : <span>{formatPrice(price, region.code)}</span>;
}

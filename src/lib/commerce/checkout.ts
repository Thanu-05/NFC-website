import type { RegionCode } from "@/config/regions";
import type { CartLine } from "@/lib/cart-context";

/**
 * Payment provider seam. Implement this interface for Stripe, PayHere,
 * Shopify, etc. — one per region if needed — and register it below.
 * Taxes and shipping rates should be calculated by the provider, not here.
 */
export interface CheckoutProvider {
  id: string;
  supports: RegionCode[];
  /** Returns a hosted-checkout URL to redirect to. */
  createCheckout(input: { lines: CartLine[]; region: RegionCode; shippingOptionId: string }): Promise<{ url: string }>;
}

const providers: CheckoutProvider[] = [
  // e.g. stripeProvider (CA), payHereProvider (LK)
];

export function getCheckoutProvider(region: RegionCode): CheckoutProvider | null {
  return providers.find((p) => p.supports.includes(region)) ?? null;
}

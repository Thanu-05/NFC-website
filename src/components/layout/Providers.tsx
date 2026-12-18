"use client";

import { CartProvider } from "@/lib/cart-context";
import { RegionProvider } from "@/lib/region-context";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <RegionProvider>
      <CartProvider>{children}</CartProvider>
    </RegionProvider>
  );
}

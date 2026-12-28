"use client";

import Link from "next/link";
import { useState } from "react";
import { getDesign, type Product } from "@/data/products";
import { useCart } from "@/lib/cart-context";
import { useRegion } from "@/lib/region-context";
import { ColourPicker } from "./ColourPicker";
import { useProductDesign } from "./ProductDesign";
import { Notice } from "@/components/ui/primitives";

export function ProductPurchase({ product }: { product: Product }) {
  const { region } = useRegion();
  const { add } = useCart();
  const { colour, select } = useProductDesign();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState<string | null>(null);
  const design = getDesign(product, colour);

  if (!product.availableIn.includes(region.code)) {
    return <Notice>{product.name} is not currently available in {region.country}. <Link href="/contact" className="text-link">Contact us</Link></Notice>;
  }

  if (product.purchase === "quote") {
    return (
      <div className="purchase">
        <div className="btn-row">
          <Link href="/business#quote" className="btn btn--primary">Request a Custom Quote</Link>
          <Link href="/contact" className="btn btn--ghost">Speak with us</Link>
        </div>
      </div>
    );
  }

  const set = (n: number) => setQty(Math.max(1, Math.min(99, Number.isFinite(n) ? n : 1)));

  return (
    <div className="purchase">
      {design && <ColourPicker designs={product.designs} value={design.id} onChange={(id) => select(id)} />}
      <div className="purchase__row">
        <div className="qty" role="group" aria-label="Quantity">
          <button type="button" onClick={() => set(qty - 1)} aria-label="Decrease quantity">−</button>
          <input type="number" min={1} max={99} value={qty} onChange={(e) => set(parseInt(e.target.value, 10))} aria-label="Quantity" inputMode="numeric" />
          <button type="button" onClick={() => set(qty + 1)} aria-label="Increase quantity">+</button>
        </div>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => {
            add(product.slug, qty, design?.id);
            setAdded(design ? `${product.name} in ${design.label.toLowerCase()}` : product.name);
          }}
        >
          Add to Cart
        </button>
      </div>
      <p aria-live="polite" className="small muted">
        {added && <>{added} added to your bag. <Link href="/cart" className="text-link">View bag</Link></>}
      </p>
    </div>
  );
}

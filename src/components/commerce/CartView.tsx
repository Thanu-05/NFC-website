"use client";

import Link from "next/link";
import { useState } from "react";
import { getProduct } from "@/data/products";
import { useCart } from "@/lib/cart-context";
import { getCheckoutProvider } from "@/lib/commerce/checkout";
import { formatPrice } from "@/lib/format";
import { useRegion } from "@/lib/region-context";
import { CardVisual } from "@/components/visuals/CardVisual";
import { Notice, Tbc } from "@/components/ui/primitives";

export function CartView() {
  const { lines, ready, update, remove } = useCart();
  const { region } = useRegion();
  const [shipping, setShipping] = useState(region.shipping[0]?.id ?? "");
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!ready) return <p className="muted" role="status">Loading your bag…</p>;

  const items = lines.flatMap((l) => {
    const product = getProduct(l.slug);
    return product ? [{ ...l, product }] : [];
  });

  if (items.length === 0) {
    return (
      <div className="empty">
        <p className="h3">Your bag is empty.</p>
        <p>Discover the collection and find your way to connect.</p>
        <Link href="/shop" className="btn btn--primary">Explore the Collection</Link>
      </div>
    );
  }

  const unavailable = items.filter((i) => !i.product.availableIn.includes(region.code));
  const unpriced = items.some((i) => i.product.prices[region.code] == null);
  const subtotal = unpriced ? null : items.reduce((sum, i) => sum + (i.product.prices[region.code] ?? 0) * i.quantity, 0);
  const shippingOpt = region.shipping.find((s) => s.id === shipping) ?? region.shipping[0];
  const provider = getCheckoutProvider(region.code);
  const canCheckout = !!provider && !unpriced && unavailable.length === 0;

  async function checkout() {
    if (!provider || !shippingOpt) return;
    setBusy(true);
    setCheckoutError(null);
    try {
      const { url } = await provider.createCheckout({ lines, region: region.code, shippingOptionId: shippingOpt.id });
      window.location.assign(url);
    } catch {
      setCheckoutError("We couldn't start checkout. Please try again.");
      setBusy(false);
    }
  }

  return (
    <div className="cart">
      <div>
        <ul className="cart__lines">
          {items.map(({ product, quantity }) => {
            const price = product.prices[region.code];
            return (
              <li key={product.slug} className="cart__line">
                <div className="cart__thumb"><CardVisual finish={product.finish} image={product.image} sizes="120px" /></div>
                <div style={{ display: "grid", gap: "0.4rem" }}>
                  <Link href={`/shop/${product.slug}`} className="h4">{product.name}</Link>
                  {!product.availableIn.includes(region.code) && <span className="field__error">Not available in {region.country}</span>}
                  <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                    <div className="qty" style={{ height: 38 }} role="group" aria-label={`Quantity for ${product.name}`}>
                      <button type="button" onClick={() => update(product.slug, quantity - 1)} aria-label="Decrease quantity">−</button>
                      <span style={{ minWidth: 28, textAlign: "center" }} aria-live="polite">{quantity}</span>
                      <button type="button" onClick={() => update(product.slug, quantity + 1)} aria-label="Increase quantity">+</button>
                    </div>
                    <button type="button" className="cart__remove" onClick={() => remove(product.slug)}>Remove</button>
                  </div>
                </div>
                <div className="small">{price == null ? <Tbc>TBC</Tbc> : formatPrice(price * quantity, region.code)}</div>
              </li>
            );
          })}
        </ul>
      </div>

      <aside className="cart__summary" aria-label="Order summary">
        <h2 className="h3">Summary</h2>
        <div className="cart__row"><span>Subtotal</span><span>{subtotal == null ? <Tbc>TBC</Tbc> : formatPrice(subtotal, region.code)}</span></div>
        <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="small" style={{ marginBottom: "0.5rem" }}>Delivery to {region.country}</legend>
          {region.shipping.map((opt) => (
            <label key={opt.id} className="check" style={{ justifyContent: "space-between" }}>
              <span style={{ display: "flex", gap: "0.75rem" }}>
                <input type="radio" name="shipping" value={opt.id} checked={shippingOpt?.id === opt.id} onChange={() => setShipping(opt.id)} />
                <span>{opt.label}{opt.estimate && <> · {opt.estimate}</>}</span>
              </span>
              <span>{opt.price == null ? <Tbc>TBC</Tbc> : formatPrice(opt.price, region.code)}</span>
            </label>
          ))}
        </fieldset>
        <p className="small muted">{region.taxNote} Prices shown in {region.currency}.</p>
        <button type="button" className="btn btn--primary btn--block" disabled={!canCheckout || busy} aria-describedby="checkout-note" onClick={checkout}>
          {busy ? "Starting checkout…" : "Checkout"}
        </button>
        <div id="checkout-note">
          {!provider ? (
            <Notice><strong>Checkout requires integration.</strong> No payment provider is connected for {region.country} yet. Your bag is saved on this device.</Notice>
          ) : unpriced ? (
            <Notice>Checkout opens once pricing is confirmed for {region.country}.</Notice>
          ) : null}
          {checkoutError && <p className="form-status form-status--error" role="alert">{checkoutError}</p>}
        </div>
      </aside>
    </div>
  );
}

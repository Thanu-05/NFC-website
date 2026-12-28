"use client";

import Link from "next/link";
import { useState } from "react";
import { countryName, mainCountries, otherCountries } from "@/config/countries";
import { isRegionCode } from "@/config/regions";
import { getDesign, getProduct } from "@/data/products";
import { useCart } from "@/lib/cart-context";
import { getCheckoutProvider } from "@/lib/commerce/checkout";
import { whatsAppOrderUrl } from "@/lib/commerce/whatsapp";
import { formatPrice } from "@/lib/format";
import { useRegion } from "@/lib/region-context";
import { ColourPicker } from "./ColourPicker";
import { CardVisual } from "@/components/visuals/CardVisual";
import { Notice, Tbc } from "@/components/ui/primitives";

export function CartView() {
  const { lines, ready, update, setColour, remove } = useCart();
  const { region, country, setCountry } = useRegion();
  const [shipping, setShipping] = useState(region.shipping[0]?.id ?? "");
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!ready) return <p className="muted" role="status">Loading your bag…</p>;

  const items = lines.flatMap((l) => {
    const product = getProduct(l.slug);
    return product ? [{ line: l, quantity: l.quantity, product, design: getDesign(product, l.colour) }] : [];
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
  const hasLocalDelivery = isRegionCode(country);
  const orderUrl = whatsAppOrderUrl({
    country,
    items: items.map((i) => ({ name: i.product.name, colour: i.design?.label, quantity: i.quantity })),
    delivery: hasLocalDelivery ? shippingOpt?.label : undefined,
    subtotal: subtotal == null ? null : formatPrice(subtotal, region.code),
  });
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
          {items.map(({ line, product, quantity, design }) => {
            const price = product.prices[region.code];
            const label = design ? `${product.name} in ${design.label.toLowerCase()}` : product.name;
            return (
              <li key={`${product.slug}:${design?.id ?? ""}`} className="cart__line">
                <div className="cart__thumb"><CardVisual finish={product.finish} image={design?.front ?? product.image} sizes="120px" /></div>
                <div style={{ display: "grid", gap: "0.4rem" }}>
                  <Link href={`/shop/${product.slug}`} className="h4">{product.name}</Link>
                  {design && <ColourPicker compact designs={product.designs} value={design.id} onChange={(id) => setColour(line, id)} label={`Colour for ${label}`} />}
                  {!product.availableIn.includes(region.code) && <span className="field__error">Not available in {region.country}</span>}
                  <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                    <div className="qty" style={{ height: 38 }} role="group" aria-label={`Quantity for ${label}`}>
                      <button type="button" onClick={() => update(line, quantity - 1)} aria-label="Decrease quantity">−</button>
                      <span style={{ minWidth: 28, textAlign: "center" }} aria-live="polite">{quantity}</span>
                      <button type="button" onClick={() => update(line, quantity + 1)} aria-label="Increase quantity">+</button>
                    </div>
                    <button type="button" className="cart__remove" aria-label={`Remove ${label}`} onClick={() => remove(line)}>Remove</button>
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
        <div className="field">
          <label htmlFor="delivery-country">Deliver to</label>
          <select id="delivery-country" className="select" value={country} onChange={(e) => setCountry(e.target.value)}>
            {mainCountries.map((c) => <option key={c} value={c}>{countryName(c)}</option>)}
            <optgroup label="Other countries">
              {otherCountries.map((c) => <option key={c} value={c}>{countryName(c)}</option>)}
            </optgroup>
          </select>
        </div>
        {hasLocalDelivery && (
          <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="small" style={{ marginBottom: "0.5rem" }}>Delivery option</legend>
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
        )}
        {unavailable.length === 0 ? (
          <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--block" aria-describedby="order-note">Order on WhatsApp</a>
        ) : (
          <Notice>Remove the items that are not available in {countryName(country)} to place your order.</Notice>
        )}
        <p id="order-note" className="small muted">
          WhatsApp opens with your order filled in. Press send, and we&rsquo;ll confirm the price, taxes and delivery with you before you pay. Prices are in {region.currency}.
        </p>
        {provider && (
          <button type="button" className="btn btn--ghost btn--block" disabled={!canCheckout || busy} onClick={checkout}>
            {busy ? "Starting checkout…" : "Pay online"}
          </button>
        )}
        {checkoutError && <p className="form-status form-status--error" role="alert">{checkoutError}</p>}
      </aside>
    </div>
  );
}

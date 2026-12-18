import type { Metadata } from "next";
import { CartView } from "@/components/commerce/CartView";

export const metadata: Metadata = { title: "Your Bag", robots: { index: false, follow: true } };

export default function CartPage() {
  return (
    <section className="section" aria-labelledby="cart-title">
      <div className="container">
        <h1 className="h2" id="cart-title" style={{ marginBottom: "3rem" }}>Your bag</h1>
        <CartView />
      </div>
    </section>
  );
}

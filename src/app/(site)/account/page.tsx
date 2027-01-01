import type { Metadata } from "next";
import { ButtonLink, Notice } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Account", robots: { index: false, follow: true } };

export default function AccountPage() {
  return (
    <section className="section" aria-labelledby="account-title">
      <div className="container" style={{ maxWidth: 640, display: "grid", gap: "1.5rem" }}>
        <p className="eyebrow">Account</p>
        <h1 className="h2" id="account-title">Your Onxcard account</h1>
        <p className="lede">Sign in to manage your orders and your digital profile.</p>
        <Notice>
          <strong>Requires integration.</strong> Customer accounts are not yet connected to an authentication provider. Once connected, sign-in and order history will appear here.
        </Notice>
        <div className="btn-row">
          <ButtonLink href="/contact">Contact support</ButtonLink>
          <ButtonLink href="/shop" variant="ghost">Explore the Collection</ButtonLink>
        </div>
      </div>
    </section>
  );
}

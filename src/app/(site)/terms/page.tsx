import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { Notice, PageHero, Tbc } from "@/components/ui/primitives";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms and Conditions",
  description: "The terms that apply to using the Onxcard website, purchasing Onxcard products and using the Onxcard platform.",
  path: "/terms",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Terms and Conditions", path: "/terms" }];

export default function TermsPage() {
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow="Legal" title="Terms and Conditions" lede={<>Last updated: <Tbc>Date to be confirmed</Tbc></>} />
      <section className="section" style={{ paddingTop: 0 }} aria-label="Terms and conditions">
        <div className="container prose">
          <Notice><strong>Draft for legal review.</strong> These terms are a structured starting point, not legal advice. Have them reviewed for Canada and Sri Lanka before launch.</Notice>

          <h2>1. About these terms</h2>
          <p>These terms apply to your use of this website and your purchase of Onxcard products from {site.legalName ?? <Tbc>Legal entity name</Tbc>}. By using the website or placing an order, you agree to them.</p>

          <h2>2. Products and the Onxcard platform</h2>
          <p>A Onxcard card shares a link to your digital profile. Product descriptions, images and features are presented as accurately as possible. Product images may be illustrative renders. Features marked &ldquo;In development&rdquo; are not yet available and are not part of any purchase.</p>

          <h2>3. Orders and pricing</h2>
          <p>Prices are set separately for each market and shown in local currency (CAD or LKR). Orders are placed through WhatsApp, where we confirm the price, taxes and delivery charges with you before you pay. Order acceptance, cancellation and payment terms: <Tbc /></p>

          <h2>4. Delivery, returns and refunds</h2>
          <p>See <Link href="/shipping-returns">Shipping and Returns</Link>.</p>

          <h2>5. Your profile content</h2>
          <p>You are responsible for the content you publish on your Onxcard profile and must have the right to share it. We may remove content that is unlawful or infringes the rights of others. Acceptable use policy: <Tbc /></p>

          <h2>6. Intellectual property</h2>
          <p>The Onxcard name, logo, website and platform are owned by Onxcard. You may not copy or reuse them without permission.</p>

          <h2>7. Service availability</h2>
          <p>We work to keep the Onxcard platform available, but cannot guarantee uninterrupted service. Service commitments and profile continuity terms: <Tbc /></p>

          <h2>8. Limitation of liability</h2>
          <p><Tbc>To be drafted by counsel for each jurisdiction</Tbc></p>

          <h2>9. Governing law</h2>
          <p><Tbc>Governing law and jurisdiction to be confirmed</Tbc></p>

          <h2>10. Contact</h2>
          <p>Questions about these terms? <Link href="/contact">Contact us</Link>.</p>
        </div>
      </section>
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}

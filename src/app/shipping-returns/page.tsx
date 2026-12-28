import type { Metadata } from "next";
import Link from "next/link";
import { regionList } from "@/config/regions";
import { Notice, PageHero, Tbc } from "@/components/ui/primitives";
import { formatPrice } from "@/lib/format";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Shipping and Returns",
  description: "Shipping options, delivery estimates and returns for Onxcard orders in Canada and Sri Lanka.",
  path: "/shipping-returns",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Shipping and Returns", path: "/shipping-returns" }];

export default function ShippingPage() {
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow="Support" title="Shipping and Returns" />
      <section className="section" style={{ paddingTop: 0 }} aria-label="Shipping and returns policy">
        <div className="container prose">
          <Notice><strong>Draft.</strong> Delivery estimates, rates and the returns policy are awaiting confirmation. Items marked &ldquo;To be confirmed&rdquo; are configured in <code>src/config/regions.ts</code>.</Notice>

          <h2>Where we ship</h2>
          <p>Onxcard currently delivers to {regionList.map((r) => r.country).join(" and ")}. Prices are set separately for each market and shown in local currency.</p>

          {regionList.map((r) => (
            <div key={r.code}>
              <h3>{r.country} ({r.currency})</h3>
              <ul>
                {r.shipping.map((s) => (
                  <li key={s.id}>
                    {s.label}: {s.estimate ?? <Tbc>Estimate to be confirmed</Tbc>} · {s.price == null ? <Tbc>Rate to be confirmed</Tbc> : formatPrice(s.price, r.code)}
                  </li>
                ))}
              </ul>
              <p>{r.taxNote}</p>
            </div>
          ))}

          <h2>Personalised and custom orders</h2>
          <p>Cards that are personalised or custom designed are produced for you. Production timelines for these orders: <Tbc /></p>

          <h2>Returns and exchanges</h2>
          <p>Return window, eligibility and process: <Tbc>Returns policy to be confirmed</Tbc></p>

          <h2>Damaged or faulty cards</h2>
          <p>If your card arrives damaged or does not work as expected, please <Link href="/contact">contact us</Link> and we will help.</p>
        </div>
      </section>
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}

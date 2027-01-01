import type { Metadata } from "next";
import { products } from "@/data/products";
import { ShopCatalogue } from "@/components/commerce/ShopCatalogue";
import { PageHero } from "@/components/ui/primitives";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Shop the Collections",
  description: "Explore Onxcard Essential, Signature, Business and Custom: NFC cards connected to a digital identity that grows with you.",
  path: "/shop",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }];

export default function ShopPage() {
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow="The collections" title="Find Your Way to Connect." lede="Every Onxcard card opens a digital identity that you can update at any time. Choose the expression that suits you." />
      <section className="section" style={{ paddingTop: 0 }} aria-label="Collections">
        <div className="container"><ShopCatalogue products={products} /></div>
      </section>
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}

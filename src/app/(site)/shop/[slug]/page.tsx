import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { getProduct, products } from "@/data/products";
import { Price } from "@/components/commerce/Price";
import { ProductDesignProvider } from "@/components/commerce/ProductDesign";
import { ProductGallery } from "@/components/commerce/ProductGallery";
import { ProductPurchase } from "@/components/commerce/ProductPurchase";
import { CollectionCard } from "@/components/commerce/CollectionCard";
import { Icon } from "@/components/ui/Icon";
import { Tbc } from "@/components/ui/primitives";
import { CardVisual } from "@/components/visuals/CardVisual";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return pageMetadata({ title: product.name, description: `${product.summary} ${product.tagline}`, path: `/shop/${product.slug}` });
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: product.name, path: `/shop/${product.slug}` },
  ];
  const others = products.filter((p) => p.slug !== product.slug).slice(0, 2);

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.overview,
    brand: { "@type": "Brand", name: site.name },
    url: `${site.url}/shop/${product.slug}`,
    ...(product.image && { image: `${site.url}${product.image}` }),
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: product.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb" style={{ paddingTop: "2rem" }}>
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/shop">Shop</Link></li>
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>
        <ProductDesignProvider key={product.slug} initialColour={product.designs[0]?.id ?? ""}>
        <div className="product">
          <div className="product__media">
            {product.designs.length ? (
              <ProductGallery name={product.name} designs={product.designs} />
            ) : (
              <CardVisual finish={product.finish} image={product.image} alt={`${product.name} card`} />
            )}
            {!product.image && <span className="media-caption" style={{ left: 20, bottom: 16 }}>Illustrative render. Product photography to follow.</span>}
          </div>

          <div className="product__info">
            <div style={{ display: "grid", gap: "1rem" }}>
              <p className="eyebrow">{product.audience === "business" ? "For business" : "For individuals"}</p>
              <h1 className="display" style={{ fontSize: "var(--fs-2xl)" }}>{product.name}</h1>
              <p className="h3 accent" style={{ color: "var(--text-soft)" }}>{product.tagline}</p>
              <p className="product__price"><Price product={product} /></p>
            </div>
            <p className="lede">{product.overview}</p>
            <ProductPurchase product={product} />

            <section className="product__block" aria-labelledby="benefits">
              <h2 className="h4" id="benefits">Why you&rsquo;ll love it</h2>
              <ul className="collection-card__benefits">{product.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
            </section>

            <section className="product__block" aria-labelledby="finishes">
              <h2 className="h4" id="finishes">Material and finish</h2>
              {product.finishes.length ? (
                <ul className="collection-card__benefits">{product.finishes.map((f) => <li key={f}>{f}</li>)}</ul>
              ) : (
                <p className="muted small"><Tbc>Material and finish options to be confirmed</Tbc></p>
              )}
            </section>

            <section className="product__block" aria-labelledby="personal">
              <h2 className="h4" id="personal">Personalisation</h2>
              {product.personalisation.length ? (
                <ul className="collection-card__benefits">{product.personalisation.map((f) => <li key={f}>{f}</li>)}</ul>
              ) : (
                <p className="muted small"><Tbc>Personalisation options to be confirmed</Tbc></p>
              )}
            </section>

            <section className="product__block" aria-labelledby="profile">
              <h2 className="h4" id="profile">Your digital profile</h2>
              <p className="muted small">Your card opens a digital profile with your photo, introduction, contact details, links and services. Update it whenever you like; your card stays the same.</p>
            </section>

            <section className="product__block" aria-labelledby="nfc">
              <h2 className="h4" id="nfc">How NFC works</h2>
              <p className="muted small">Hold the card near the top of a compatible smartphone. Your profile opens in the browser. No app is needed on the other person&rsquo;s phone.</p>
              <p className="muted small" style={{ display: "flex", gap: ".5rem", alignItems: "center" }}><span style={{ width: 18, height: 18, flex: "none", display: "inline-flex" }}><Icon name="qr" /></span> <span><strong style={{ color: "var(--text)", fontWeight: 500 }}>QR alternative:</strong> every profile can also be shared by QR code for phones without NFC.</span></p>
            </section>

            <section className="product__block" aria-labelledby="pfaq">
              <h2 className="h4" id="pfaq">Questions</h2>
              <div className="faq">
                {product.faqs.map((f) => (
                  <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
                ))}
              </div>
            </section>
          </div>
        </div>
        </ProductDesignProvider>
      </div>

      <section className="section section--surface" aria-labelledby="more">
        <div className="container">
          <h2 className="h2" id="more" style={{ marginBottom: "3rem" }}>Explore other collections</h2>
          <div className="collection-grid">{others.map((p) => <CollectionCard key={p.slug} product={p} />)}</div>
        </div>
      </section>

      <JsonLd data={productLd} />
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}

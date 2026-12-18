import Link from "next/link";
import type { Product } from "@/data/products";
import { CardVisual } from "@/components/visuals/CardVisual";
import { Price } from "./Price";

export function CollectionCard({ product, headingLevel = 3 }: { product: Product; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="collection-card reveal">
      <div className="collection-card__media">
        <CardVisual finish={product.finish} image={product.image} alt={product.image ? `${product.name} card` : ""} />
        {!product.image && <span className="media-caption">Illustrative render</span>}
      </div>
      <div className="collection-card__body">
        <p className="eyebrow">{product.audience === "business" ? "For business" : "For individuals"}</p>
        <H className="h3">
          <Link href={`/shop/${product.slug}`} className="collection-card__link">{product.name}</Link>
        </H>
        <p className="muted small">{product.summary}</p>
        <ul className="collection-card__benefits">
          {product.benefits.map((b) => <li key={b}>{b}</li>)}
        </ul>
        <div className="collection-card__foot">
          <Price product={product} />
          <span className="text-link" aria-hidden="true">Explore</span>
        </div>
      </div>
    </article>
  );
}

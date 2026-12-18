"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/data/products";
import { useRegion } from "@/lib/region-context";
import { Icon } from "@/components/ui/Icon";
import { CollectionCard } from "./CollectionCard";

const filters = [
  { id: "all", label: "All" },
  { id: "individual", label: "Individuals" },
  { id: "business", label: "Businesses" },
] as const;

type FilterId = (typeof filters)[number]["id"];

export function ShopCatalogue({ products }: { products: Product[] }) {
  const { region } = useRegion();
  const [filter, setFilter] = useState<FilterId>("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        p.availableIn.includes(region.code) &&
        (filter === "all" || p.audience === filter) &&
        (!q || `${p.name} ${p.summary} ${p.benefits.join(" ")}`.toLowerCase().includes(q)),
    );
  }, [products, region.code, filter, query]);

  return (
    <>
      <div className="shop-tools">
        <div className="chips" role="group" aria-label="Filter collections">
          {filters.map((f) => (
            <button key={f.id} type="button" className="chip" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
        <div className="search">
          <Icon name="search" />
          <label htmlFor="shop-search" className="sr-only">Search collections</label>
          <input id="shop-search" type="search" className="input" placeholder="Search collections" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{visible.length} collections shown for {region.country}</p>
      {visible.length > 0 ? (
        <div className="collection-grid">
          {visible.map((p) => <CollectionCard key={p.slug} product={p} headingLevel={2} />)}
        </div>
      ) : (
        <div className="empty">
          <p className="h3">No collections match your search.</p>
          <button type="button" className="btn btn--ghost" onClick={() => { setQuery(""); setFilter("all"); }}>Clear filters</button>
        </div>
      )}
    </>
  );
}

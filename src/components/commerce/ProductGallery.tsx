"use client";

import { useState } from "react";
import type { CardDesign } from "@/data/cards";
import { CardVisual } from "@/components/visuals/CardVisual";

/** Product artwork with front/back views of each card design. */
export function ProductGallery({ name, designs }: { name: string; designs: CardDesign[] }) {
  const views = designs.flatMap((d) => [
    { src: d.front, label: `${d.label}, front` },
    { src: d.back, label: `${d.label}, back` },
  ]);
  const [active, setActive] = useState(0);
  const view = views[active];

  return (
    <>
      <CardVisual image={view.src} alt={`${name} card in ${view.label.toLowerCase()}`} preload={active === 0} />
      <div className="product__thumbs" role="group" aria-label="Card views">
        {views.map((v, i) => (
          <button key={v.src} type="button" aria-label={v.label} aria-pressed={i === active} onClick={() => setActive(i)}>
            <CardVisual image={v.src} sizes="96px" />
          </button>
        ))}
      </div>
    </>
  );
}

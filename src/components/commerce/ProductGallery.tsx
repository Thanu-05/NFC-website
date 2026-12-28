"use client";

import type { CardDesign } from "@/data/cards";
import { CardVisual } from "@/components/visuals/CardVisual";
import { type CardSide, useProductDesign } from "./ProductDesign";

const sides: CardSide[] = ["front", "back"];

/** Product artwork with front/back views of each card design. */
export function ProductGallery({ name, designs }: { name: string; designs: CardDesign[] }) {
  const { colour, side, select } = useProductDesign();
  const active = designs.find((d) => d.id === colour) ?? designs[0];

  return (
    <>
      <CardVisual image={active[side]} alt={`${name} card in ${active.label.toLowerCase()}, ${side}`} preload={active === designs[0] && side === "front"} />
      <div className="product__thumbs" role="group" aria-label="Card views">
        {designs.flatMap((d) =>
          sides.map((s) => (
            <button key={d[s]} type="button" aria-label={`${d.label}, ${s}`} aria-pressed={d === active && s === side} onClick={() => select(d.id, s)}>
              <CardVisual image={d[s]} sizes="96px" />
            </button>
          )),
        )}
      </div>
    </>
  );
}

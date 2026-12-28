"use client";

import { useId } from "react";
import type { CardDesign } from "@/data/cards";

/** Radio group of card colours. `label` names the group for assistive tech. */
export function ColourPicker({ designs, value, onChange, label = "Colour", compact = false }: {
  designs: CardDesign[];
  value: string;
  onChange: (id: string) => void;
  label?: string;
  compact?: boolean;
}) {
  const name = useId();
  const selected = designs.find((d) => d.id === value);
  return (
    <div className={`colours${compact ? " colours--compact" : ""}`} role="radiogroup" aria-label={label}>
      <span className="colours__label" aria-hidden="true">Colour: <strong>{selected?.label}</strong></span>
      <div className="colours__options">
        {designs.map((d) => (
          <label key={d.id} className="colours__option" title={d.label}>
            <input type="radio" name={name} value={d.id} checked={d.id === value} onChange={() => onChange(d.id)} aria-label={d.label} />
            <span style={{ background: d.swatch }} />
          </label>
        ))}
      </div>
    </div>
  );
}

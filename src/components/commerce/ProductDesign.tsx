"use client";

import { createContext, useContext, useState } from "react";

export type CardSide = "front" | "back";
type Selection = { colour: string; side: CardSide };
type ProductDesignValue = Selection & { select: (colour: string, side?: CardSide) => void };

const ProductDesignContext = createContext<ProductDesignValue | null>(null);

/** Shares the chosen card colour between the gallery and the purchase form. */
export function ProductDesignProvider({ initialColour, children }: { initialColour: string; children: React.ReactNode }) {
  const [selection, setSelection] = useState<Selection>({ colour: initialColour, side: "front" });
  const select = (colour: string, side: CardSide = "front") => setSelection({ colour, side });
  return <ProductDesignContext.Provider value={{ ...selection, select }}>{children}</ProductDesignContext.Provider>;
}

export function useProductDesign() {
  const ctx = useContext(ProductDesignContext);
  if (!ctx) throw new Error("useProductDesign must be used within ProductDesignProvider");
  return ctx;
}

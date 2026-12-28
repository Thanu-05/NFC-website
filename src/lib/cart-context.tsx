"use client";

import { getDesign, getProduct } from "@/data/products";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "wzcard.cart.v1";

/** One product in one colour. `colour` is unset for products without colour options. */
export type CartLine = { slug: string; quantity: number; colour?: string };
export type LineRef = Pick<CartLine, "slug" | "colour">;

type CartContextValue = {
  lines: CartLine[];
  count: number;
  ready: boolean;
  add: (slug: string, quantity?: number, colour?: string) => void;
  update: (line: LineRef, quantity: number) => void;
  setColour: (line: LineRef, colour: string) => void;
  remove: (line: LineRef) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const MAX_QTY = 99;

const sameLine = (a: LineRef, b: LineRef) => a.slug === b.slug && a.colour === b.colour;

/** Ensures a valid colour, including on bags saved before colours existed. */
function normalise({ slug, quantity, colour }: CartLine): CartLine {
  const product = getProduct(slug);
  const design = product && getDesign(product, colour);
  return design ? { slug, quantity, colour: design.id } : { slug, quantity };
}

function mergeLines(lines: CartLine[]) {
  return lines.reduce<CartLine[]>((merged, line) => {
    const i = merged.findIndex((l) => sameLine(l, line));
    if (i === -1) return [...merged, { ...line, quantity: Math.min(MAX_QTY, line.quantity) }];
    return merged.map((l, n) => (n === i ? { ...l, quantity: Math.min(MAX_QTY, l.quantity + line.quantity) } : l));
  }, []);
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) {
        setLines(
          mergeLines(
            parsed
              .filter((l): l is CartLine => typeof l?.slug === "string" && Number.isInteger(l?.quantity) && l.quantity > 0)
              .map(normalise),
          ),
        );
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const add = useCallback((slug: string, quantity = 1, colour?: string) => {
    setLines((prev) => mergeLines([...prev, normalise({ slug, quantity, colour })]));
  }, []);

  const update = useCallback((line: LineRef, quantity: number) => {
    setLines((prev) =>
      quantity <= 0
        ? prev.filter((l) => !sameLine(l, line))
        : prev.map((l) => (sameLine(l, line) ? { ...l, quantity: Math.min(MAX_QTY, quantity) } : l)),
    );
  }, []);

  /** Changes a line's colour, combining it with an existing line of that colour. */
  const setColour = useCallback((line: LineRef, colour: string) => {
    setLines((prev) => mergeLines(prev.map((l) => (sameLine(l, line) ? { ...l, colour } : l))));
  }, []);

  const remove = useCallback((line: LineRef) => setLines((prev) => prev.filter((l) => !sameLine(l, line))), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(
    () => ({ lines, ready, count: lines.reduce((n, l) => n + l.quantity, 0), add, update, setColour, remove, clear }),
    [lines, ready, add, update, setColour, remove, clear],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

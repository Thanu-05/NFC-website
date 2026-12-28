/** Card artwork in /public/cards, cropped to the card edge. */
export type CardDesign = {
  /** Colour id stored on cart lines and sent to checkout, e.g. "black". */
  id: string;
  label: string;
  /** CSS background for the colour swatch. */
  swatch: string;
  front: string;
  back: string;
};

const swatches = { black: "#0a0a0a", white: "#ffffff", blue: "#0a2560" };

const design = (range: "essential" | "business", id: keyof typeof swatches, label: string): CardDesign => ({
  id,
  label,
  swatch: swatches[id],
  front: `/cards/${range}-${id}-front.png`,
  back: `/cards/${range}-${id}-back.png`,
});

export const cardDesigns = {
  essentialBlack: design("essential", "black", "Black"),
  essentialWhite: design("essential", "white", "White"),
  essentialBlue: design("essential", "blue", "Blue"),
  businessBlack: design("business", "black", "Black"),
  businessWhite: design("business", "white", "White"),
  businessBlue: design("business", "blue", "Blue"),
};

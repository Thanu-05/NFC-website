/** Card artwork in /public/cards, cropped to the card edge. */
export type CardDesign = { label: string; front: string; back: string };

const design = (file: string, label: string): CardDesign => ({
  label,
  front: `/cards/${file}-front.png`,
  back: `/cards/${file}-back.png`,
});

export const cardDesigns = {
  essentialBlack: design("essential-black", "Black"),
  essentialWhite: design("essential-white", "White"),
  essentialBlue: design("essential-blue", "Blue"),
  businessBlack: design("business-black", "Black"),
  businessWhite: design("business-white", "White"),
  businessBlue: design("business-blue", "Blue"),
};

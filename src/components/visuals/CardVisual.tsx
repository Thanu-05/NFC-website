import Image from "next/image";
import type { CardFinish } from "@/data/products";
import { Icon } from "@/components/ui/Icon";

/**
 * A card. Pass `image` (a /public path, cropped to the card edge) to show real
 * artwork; without it, an illustrative render of the `finish` is shown.
 */
export function CardVisual({
  finish = "essential",
  image,
  alt = "",
  name = "Your Name",
  role = "Your Title",
  sizes = "(min-width: 1000px) 40vw, 90vw",
  preload = false,
}: {
  finish?: CardFinish;
  image?: string | null;
  alt?: string;
  name?: string;
  role?: string;
  sizes?: string;
  preload?: boolean;
}) {
  if (image) {
    return (
      <div className="card-visual card-visual--image">
        <Image src={image} alt={alt} fill sizes={sizes} preload={preload} />
      </div>
    );
  }
  return (
    <div className={`card-visual card-visual--${finish}`} role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}>
      <div className="card-visual__face">
        <div className="card-visual__row">
          <span className="card-visual__mark brand-mark" />
          <Icon name="nfc" className="card-visual__nfc" />
        </div>
        <div className="card-visual__row">
          {finish === "business" ? (
            <span className="card-visual__company"><i /> Your Company</span>
          ) : (
            <div>
              <div className="card-visual__name">{name}</div>
              <div className="card-visual__role">{role}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import Image from "next/image";
import type { CardFinish } from "@/data/products";
import { Icon } from "@/components/ui/Icon";

/**
 * Illustrative card render used until product photography is supplied.
 * Pass `image` (a /public path) to show real photography instead.
 */
export function CardVisual({
  finish = "essential",
  image,
  alt = "",
  name = "Your Name",
  role = "Your Title",
}: {
  finish?: CardFinish;
  image?: string | null;
  alt?: string;
  name?: string;
  role?: string;
}) {
  if (image) {
    return <Image src={image} alt={alt} width={1200} height={760} sizes="(min-width: 1000px) 40vw, 90vw" />;
  }
  return (
    <div className={`card-visual card-visual--${finish}`} role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}>
      <div className="card-visual__face">
        <div className="card-visual__row">
          <span className="card-visual__mark">ONXCARD</span>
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

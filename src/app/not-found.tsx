import { SiteChrome } from "@/components/layout/SiteChrome";
import { ButtonLink } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <SiteChrome>
    <section className="section">
      <div className="container cta-final">
        <p className="eyebrow">404</p>
        <h1 className="display">This page has moved on.</h1>
        <p className="lede">The page you are looking for doesn&rsquo;t exist or is no longer available.</p>
        <div className="btn-row" style={{ justifyContent: "center" }}>
          <ButtonLink href="/" arrow>Return home</ButtonLink>
          <ButtonLink href="/shop" variant="ghost">Explore the Collection</ButtonLink>
        </div>
      </div>
    </section>
    </SiteChrome>
  );
}

import { regionList } from "@/config/regions";
import { site } from "@/config/site";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { JsonLd } from "@/lib/seo";

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  ...(site.legalName && { legalName: site.legalName }),
  url: site.url,
  logo: `${site.url}/brand/onx-mark-black.png`,
  slogan: site.tagline,
  description: site.description,
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: site.supportEmail },
  areaServed: regionList.map((r) => ({ "@type": "Country", name: r.country })),
  sameAs: Object.values(site.social).filter(Boolean),
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteChrome>{children}</SiteChrome>
      <JsonLd data={organizationLd} />
    </>
  );
}

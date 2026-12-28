import type { Metadata } from "next";
import { profileFeatures } from "@/config/features";
import { products } from "@/data/products";
import { CollectionCard } from "@/components/commerce/CollectionCard";
import { ButtonLink, FeatureList, PageHero, SectionHead, StatusLegend } from "@/components/ui/primitives";
import { Phone, ProfileScreen } from "@/components/visuals/Phone";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "For Individuals",
  description: "For professionals, entrepreneurs, freelancers and consultants. Present your complete professional identity with a single tap.",
  path: "/individuals",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Individuals", path: "/individuals" }];

const audiences = [
  { title: "Professionals", text: "Leave every meeting with a clear, current impression of who you are." },
  { title: "Entrepreneurs", text: "Introduce yourself and your venture in the same moment." },
  { title: "Freelancers", text: "Let your portfolio speak for you, right when it matters." },
  { title: "Consultants", text: "Present your services with the clarity your clients expect." },
];

export default function IndividualsPage() {
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow="For individuals" title={<>Present yourself, <span className="accent">precisely.</span></>} lede="Your work, your story and your contact details, brought together in one considered profile and shared with a single tap.">
        <div className="btn-row"><ButtonLink href="/shop" arrow>Explore the Collection</ButtonLink></div>
      </PageHero>

      <section className="section section--surface" aria-labelledby="who">
        <div className="container">
          <SectionHead id="who" eyebrow="Made for" title="However you work, make it memorable." />
          <div className="grid-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            {audiences.map((a) => (
              <div key={a.title} className="pillar reveal"><h3 className="h3">{a.title}</h3><p className="muted">{a.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="profile-title">
        <div className="container split">
          <div style={{ maxWidth: 300, margin: "0 auto", width: "70%" }} className="reveal">
            <Phone label="Illustration of a sample Onxcard profile on a smartphone"><ProfileScreen /></Phone>
          </div>
          <div className="split__copy">
            <h2 className="h2" id="profile-title">Your identity, beyond the card.</h2>
            <p className="lede">Update your profile whenever your work evolves. The card in your pocket always shares the latest version of you.</p>
            <StatusLegend />
            <FeatureList features={profileFeatures} />
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="ind-collections">
        <div className="container">
          <SectionHead id="ind-collections" eyebrow="Collections" title="Choose your expression." />
          <div className="collection-grid">
            {products.filter((p) => p.audience === "individual" || p.slug === "wzcard-custom").map((p) => <CollectionCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}

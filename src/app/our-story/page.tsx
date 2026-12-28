import type { Metadata } from "next";
import { ButtonLink, PageHero } from "@/components/ui/primitives";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Story",
  description: "Onxcard brings physical simplicity and digital possibilities together, helping people make every introduction more meaningful.",
  path: "/our-story",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Our Story", path: "/our-story" }];

const values = [
  { title: "Identity", text: "Everyone deserves to be presented as they truly are: completely, clearly and with care." },
  { title: "Experience", text: "Sharing and connecting should feel effortless, for you and for the people you meet." },
  { title: "Growth", text: "An introduction is a beginning. We help turn first meetings into lasting opportunities." },
];

export default function OurStoryPage() {
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow="Our story" title={<>The Future of <span className="accent">First Impressions.</span></>} />
      <section className="section" style={{ paddingTop: 0 }} aria-label="Our belief">
        <div className="container statement reveal">
          <p className="h2" style={{ fontSize: "clamp(1.75rem, 1.2rem + 2.4vw, 3rem)", lineHeight: 1.15 }}>
            We believe the way we connect should evolve with the way we live and work.
          </p>
          <p className="lede" style={{ fontSize: "var(--fs-md)" }}>
            Onxcard brings physical simplicity and digital possibilities together, helping people make every introduction more meaningful. The card is only the beginning. It opens a digital identity that grows with you.
          </p>
          <p className="lede" style={{ fontSize: "var(--fs-md)" }}>
            We serve professionals and businesses across Canada and Sri Lanka, and we are building Onxcard to grow with the people who use it.
          </p>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="values">
        <div className="container">
          <h2 className="h2" id="values" style={{ marginBottom: "4rem" }}>What we stand for.</h2>
          <ul className="values">
            {values.map((v, i) => (
              <li key={v.title} className="pillar reveal"><span className="num">0{i + 1}</span><h3 className="h3">{v.title}</h3><p className="muted">{v.text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-label="Next steps">
        <div className="container cta-final" style={{ paddingBlock: 0 }}>
          <h2 className="h2">Make your next introduction count.</h2>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <ButtonLink href="/shop" arrow>Explore the Collection</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">Contact us</ButtonLink>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}

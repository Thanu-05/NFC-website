import type { Metadata } from "next";
import { faqGroups } from "@/data/faqs";
import { ButtonLink, PageHero } from "@/components/ui/primitives";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Frequently Asked Questions",
  description: "Answers to common questions about Onxcard cards, digital profiles, NFC and QR sharing, orders and business solutions.",
  path: "/faq",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }];

export default function FaqPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqGroups.flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow="Support" title="Questions, answered." />
      <section className="section" style={{ paddingTop: 0 }} aria-label="Frequently asked questions">
        <div className="container" style={{ display: "grid", gap: "4rem", maxWidth: 920 }}>
          {faqGroups.map((g) => (
            <div key={g.title} style={{ display: "grid", gap: "1.5rem" }}>
              <h2 className="h3">{g.title}</h2>
              <div className="faq">
                {g.items.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
              </div>
            </div>
          ))}
          <div className="notice" style={{ justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }}>
            <span>Can&rsquo;t find what you&rsquo;re looking for?</span>
            <ButtonLink href="/contact" variant="ghost">Contact us</ButtonLink>
          </div>
        </div>
      </section>
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}

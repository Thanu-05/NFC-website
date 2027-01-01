import type { Metadata } from "next";
import { businessFeatures } from "@/config/features";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { ButtonLink, FeatureList, PageHero, SectionHead, StatusLegend } from "@/components/ui/primitives";
import { cardDesigns } from "@/data/cards";
import { CardVisual } from "@/components/visuals/CardVisual";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Business Solutions",
  description: "Company-branded NFC cards and consistent employee digital identities. One brand, one platform, every connection.",
  path: "/business",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Businesses", path: "/business" }];

const process = [
  { n: "01", title: "Consult", text: "Tell us about your team, your brand and how your people meet clients." },
  { n: "02", title: "Design", text: "We prepare company-branded cards and a consistent profile standard." },
  { n: "03", title: "Onboard", text: "Each team member receives their card and digital identity." },
];

export default function BusinessPage() {
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow="For business" title={<>One Brand. One Platform. <span className="accent">Every Connection.</span></>} lede="Give every member of your team a consistent, professional digital identity that reflects your company with precision.">
        <div className="btn-row">
          <ButtonLink href="#quote" arrow>Request a Custom Quote</ButtonLink>
          <ButtonLink href="/shop/wzcard-business" variant="ghost">View Onxcard Business</ButtonLink>
        </div>
      </PageHero>

      <section className="section section--surface" aria-labelledby="biz-features">
        <div className="container split">
          <div className="biz-visual reveal" role="img" aria-label="Illustrative render of company-branded Onxcard cards">
            <CardVisual image={cardDesigns.businessBlack.front} sizes="(min-width: 900px) 30vw, 58vw" />
            <CardVisual image={cardDesigns.businessWhite.front} sizes="(min-width: 900px) 30vw, 58vw" />
            <CardVisual image={cardDesigns.businessBlue.front} sizes="(min-width: 900px) 30vw, 58vw" />
          </div>
          <div className="split__copy">
            <h2 className="h2" id="biz-features">A standard for every introduction.</h2>
            <StatusLegend />
            <FeatureList features={businessFeatures} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="process">
        <div className="container">
          <SectionHead id="process" eyebrow="The process" title="Simple from the first conversation." />
          <ol className="steps">
            {process.map((s) => (
              <li key={s.n} className="step reveal"><span className="step__num">{s.n}</span><h3 className="h3">{s.title}</h3><p className="muted">{s.text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--surface" id="quote" aria-labelledby="quote-title" style={{ scrollMarginTop: "var(--header-h)" }}>
        <div className="container contact">
          <div className="split__copy">
            <p className="eyebrow">Request a quote</p>
            <h2 className="h2" id="quote-title">Let&rsquo;s design your team&rsquo;s identity.</h2>
            <p className="lede">Share a few details and we&rsquo;ll prepare a proposal tailored to your team&rsquo;s size and requirements, in Canada or Sri Lanka.</p>
          </div>
          <QuoteForm />
        </div>
      </section>
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}

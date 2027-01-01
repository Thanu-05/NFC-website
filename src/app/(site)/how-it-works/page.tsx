import type { Metadata } from "next";
import { TapDemo } from "@/components/sections/TapDemo";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink, PageHero, SectionHead } from "@/components/ui/primitives";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "How It Works",
  description: "Tap your Onxcard card on a compatible smartphone and your digital identity opens instantly in the browser. No app required. QR sharing included.",
  path: "/how-it-works",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "How It Works", path: "/how-it-works" }];

const steps = [
  { n: "01", title: "Tap", text: "Bring your Onxcard card close to a compatible smartphone." },
  { n: "02", title: "Connect", text: "Your digital identity opens instantly in the browser. No recipient app required." },
  { n: "03", title: "Remember", text: "Let people explore your work, save your details and connect with you." },
];

const setup = [
  { title: "Choose your card", text: "Select the collection that suits you, or request a bespoke design." },
  { title: "Build your profile", text: "Add your photo, introduction, contact details, links and services." },
  { title: "Start connecting", text: "Share with a tap, a QR code or your custom profile link." },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow="How it works" title="One Tap Changes the Introduction." lede="A simple gesture that replaces typing, searching and forgetting. Here is how Onxcard works." />
      <section className="section" style={{ paddingTop: 0 }} aria-label="Three steps">
        <div className="container">
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.n} className="step reveal"><span className="step__num">{s.n}</span><h2 className="h3">{s.title}</h2><p className="muted">{s.text}</p></li>
            ))}
          </ol>
          <TapDemo />
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="alt">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div className="pillar reveal">
            <span className="pillar__icon"><Icon name="nfc" /></span>
            <h2 className="h3" id="alt">NFC, the simplest gesture</h2>
            <p className="muted">Near Field Communication lets a phone read your card when the two are held close together. Most modern smartphones support it. On some phones, NFC may need to be switched on in settings.</p>
          </div>
          <div className="pillar reveal">
            <span className="pillar__icon"><Icon name="qr" /></span>
            <h2 className="h3">QR, for every other phone</h2>
            <p className="muted">Every Onxcard profile can also be shared as a QR code. Anyone with a smartphone camera can open your profile, with or without NFC.</p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="setup">
        <div className="container">
          <SectionHead id="setup" eyebrow="Getting started" title="From order to first introduction." />
          <ol className="steps">
            {setup.map((s, i) => (
              <li key={s.title} className="step reveal"><span className="step__num">0{i + 1}</span><h3 className="h3">{s.title}</h3><p className="muted">{s.text}</p></li>
            ))}
          </ol>
          <div className="btn-row" style={{ marginTop: "3rem", justifyContent: "center" }}>
            <ButtonLink href="/shop" arrow>Explore the Collection</ButtonLink>
            <ButtonLink href="/faq" variant="ghost">Read the FAQ</ButtonLink>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}

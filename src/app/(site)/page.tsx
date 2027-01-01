import type { Metadata } from "next";
import { analyticsFeatures, businessFeatures, networkingFeatures, profileFeatures } from "@/config/features";
import { site } from "@/config/site";
import { products } from "@/data/products";
import { CollectionCard } from "@/components/commerce/CollectionCard";
import { TapDemo } from "@/components/sections/TapDemo";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink, FeatureList, SectionHead, StatusBadge, StatusLegend, TextLink } from "@/components/ui/primitives";
import { cardDesigns } from "@/data/cards";
import { CardVisual } from "@/components/visuals/CardVisual";
import { DashboardMockup, DesktopProfile } from "@/components/visuals/Mockups";
import { Phone, ProfileScreen } from "@/components/visuals/Phone";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: `${site.name} — ${site.tagline}`,
    description: "Make every introduction count. Share your professional identity, showcase your work and create meaningful connections with a single tap.",
    path: "",
  }),
  title: { absolute: `${site.name} — ${site.tagline}` },
};

const pillars = [
  { icon: "identity", title: "Your Identity", text: "Everything about you, in one place." },
  { icon: "connect", title: "Designed to Connect", text: "Share effortlessly with a single tap." },
  { icon: "growth", title: "Built for Growth", text: "Create meaningful professional connections." },
] as const;

const steps = [
  { n: "01", title: "Tap", text: "Bring your Onxcard card close to a compatible smartphone." },
  { n: "02", title: "Connect", text: "Your digital identity opens instantly in the browser. No recipient app required." },
  { n: "03", title: "Remember", text: "Let people explore your work, save your details and connect with you." },
];

export default function Home() {
  const networkingLive = networkingFeatures.some((f) => f.status === "available");
  const analyticsLive = analyticsFeatures.some((f) => f.status === "available");

  return (
    <>
      {/* Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">Digital identity, Canada and Sri Lanka</p>
            <h1 className="display" id="hero-title">
              Your Identity. <span className="accent">Beyond</span> the Card.
            </h1>
            <p className="lede">
              Make every introduction count. Share your professional identity, showcase your work and create meaningful connections with a single tap.
            </p>
            <div className="btn-row">
              <ButtonLink href="/shop" arrow>Explore the Collection</ButtonLink>
              <ButtonLink href="/how-it-works" variant="ghost">Discover Onxcard</ButtonLink>
            </div>
            <div className="hero__meta">
              <span><Icon name="nfc" /> One tap with NFC</span>
              <span><Icon name="qr" /> QR sharing included</span>
              <span><Icon name="phone" /> No app for recipients</span>
            </div>
          </div>
          <div className="stage" role="img" aria-label="A Onxcard card beside a smartphone displaying a digital identity profile">
            <div className="stage__phone"><Phone><ProfileScreen /></Phone></div>
            <div className="stage__card"><CardVisual image={cardDesigns.essentialBlack.front} sizes="(min-width: 640px) 372px, 60vw" preload /></div>
            <span className="stage__caption">Illustrative render</span>
          </div>
        </div>
      </section>

      {/* Brand introduction */}
      <section className="section section--surface" aria-labelledby="intro-title">
        <div className="container">
          <div className="section__head section__head--split reveal">
            <div style={{ display: "grid", gap: "1.5rem" }}>
              <p className="eyebrow">Onxcard</p>
              <h2 className="h2" id="intro-title">Not Just a Card. A Better Way to Connect.</h2>
            </div>
            <p className="lede">
              Your professional identity deserves more than a piece of paper. Onxcard brings your contact information, professional presence and digital world together in one seamless experience.
            </p>
          </div>
          <div className="grid-3">
            {pillars.map((p) => (
              <div key={p.title} className="pillar reveal">
                <span className="pillar__icon"><Icon name={p.icon} /></span>
                <h3 className="h3">{p.title}</h3>
                <p className="muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead id="how-title" eyebrow="How it works" title="One Tap Changes the Introduction." lede="No apps to download, no details to type. Just a simple gesture that opens your world." />
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.n} className="step reveal">
                <span className="step__num">{s.n}</span>
                <h3 className="h3">{s.title}</h3>
                <p className="muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <TapDemo />
        </div>
      </section>

      {/* Collections */}
      <section className="section section--surface" aria-labelledby="collections-title">
        <div className="container">
          <SectionHead id="collections-title" eyebrow="The collections" title="Find Your Way to Connect.">
            <TextLink href="/shop">View all collections</TextLink>
          </SectionHead>
          <div className="collection-grid collection-grid--4">
            {products.map((p) => <CollectionCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      {/* Platform */}
      <section className="section" aria-labelledby="platform-title">
        <div className="container">
          <SectionHead
            id="platform-title"
            eyebrow="The platform"
            title="Everything About You. One Digital Destination."
            lede="More than sharing contact details. Create a digital presence that represents who you are and what you do."
          />
          <div className="split">
            <div className="showcase reveal">
              <DesktopProfile />
              <div className="showcase__phone"><Phone label="Illustration of a Onxcard profile on a smartphone"><ProfileScreen /></Phone></div>
            </div>
            <div className="split__copy">
              <StatusLegend />
              <FeatureList features={profileFeatures} />
            </div>
          </div>
        </div>
      </section>

      {/* Smart networking */}
      <section className="section section--dark" aria-labelledby="network-title">
        <div className="container split">
          <div className="split__copy reveal">
            <p className="eyebrow">Smart networking {!networkingLive && <StatusBadge status="in-development" />}</p>
            <h2 className="h2" id="network-title">Don&rsquo;t Just Share Your Details. Build Your Network.</h2>
            <p className="lede">
              Introductions should work both ways. With consent-based contact exchange, the people you meet can choose to share their details with you, so every conversation has a way to continue.
            </p>
            {!networkingLive && <p className="small muted">Contact exchange is being built and is not yet available. The features below show what is planned.</p>}
            <FeatureList features={networkingFeatures} />
          </div>
          <figure className="reveal" style={{ margin: 0, display: "grid", gap: "1rem" }}>
            <div className="consent-mock" aria-hidden="true">
              <p className="h4">Share your details with Amara</p>
              <div className="consent-mock__field">Your name</div>
              <div className="consent-mock__field">Email or phone</div>
              <div className="consent-mock__check"><i /> <span>I agree to share these details with Amara Perera.</span></div>
              <div className="consent-mock__btn">Share my details</div>
            </div>
            <figcaption className="small muted" style={{ textAlign: "center" }}>Design concept of the consent-based exchange form.</figcaption>
          </figure>
        </div>
      </section>

      {/* Analytics */}
      <section className="section" aria-labelledby="analytics-title">
        <div className="container split split--reverse">
          <div className="split__copy reveal">
            <p className="eyebrow">Insights {!analyticsLive && <StatusBadge status="in-development" />}</p>
            <h2 className="h2" id="analytics-title">Understand Your Connections.</h2>
            <p className="lede">See how people engage with your profile, so you can refine how you present yourself.</p>
            {!analyticsLive && <p className="small muted">Profile insights are in development and not yet available.</p>}
            <FeatureList features={analyticsFeatures} />
          </div>
          <div className="section--dark reveal" style={{ borderRadius: "var(--radius-lg)", padding: "clamp(1rem, 3vw, 2.5rem)" }}>
            <DashboardMockup />
          </div>
        </div>
      </section>

      {/* Business */}
      <section className="section section--surface" aria-labelledby="biz-title">
        <div className="container split">
          <div className="split__copy reveal">
            <p className="eyebrow">For business</p>
            <h2 className="h2" id="biz-title">One Brand. One Platform. Every Connection.</h2>
            <p className="lede">Give your team a consistent, considered way to introduce themselves, and your company, wherever they meet people.</p>
            <FeatureList features={businessFeatures} />
            <div className="btn-row" style={{ marginTop: "1rem" }}>
              <ButtonLink href="/business" arrow>Explore Business Solutions</ButtonLink>
              <ButtonLink href="/business#quote" variant="ghost">Request a Custom Quote</ButtonLink>
            </div>
          </div>
          <div className="biz-visual reveal" role="img" aria-label="Illustrative render of company-branded Onxcard cards">
            <CardVisual image={cardDesigns.businessBlack.front} sizes="(min-width: 900px) 30vw, 58vw" />
            <CardVisual image={cardDesigns.businessWhite.front} sizes="(min-width: 900px) 30vw, 58vw" />
            <CardVisual image={cardDesigns.businessBlue.front} sizes="(min-width: 900px) 30vw, 58vw" />
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section" aria-labelledby="story-title">
        <div className="container">
          <div className="statement reveal">
            <p className="eyebrow">Our story</p>
            <h2 className="h2" id="story-title">The Future of <span className="accent">First Impressions.</span></h2>
            <p className="lede" style={{ fontSize: "var(--fs-lg)", maxWidth: "48ch" }}>
              We believe the way we connect should evolve with the way we live and work. Onxcard brings physical simplicity and digital possibilities together, helping people make every introduction more meaningful.
            </p>
            <div><TextLink href="/our-story">Discover Our Story</TextLink></div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section--dark" aria-labelledby="cta-title">
        <div className="container cta-final">
          <p className="eyebrow">{site.secondaryTagline}</p>
          <h2 className="display" id="cta-title">Make Your Next Introduction Count.</h2>
          <p className="lede">Your identity deserves more than a business card.</p>
          <ButtonLink href="/how-it-works" variant="light" arrow>Discover Onxcard</ButtonLink>
        </div>
      </section>
    </>
  );
}

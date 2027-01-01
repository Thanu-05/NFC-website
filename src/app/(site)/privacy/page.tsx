import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { Notice, PageHero, Tbc } from "@/components/ui/primitives";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Onxcard collects, uses and protects personal information in Canada and Sri Lanka.",
  path: "/privacy",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy" }];

export default function PrivacyPage() {
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow="Legal" title="Privacy Policy" lede={<>Last updated: <Tbc>Date to be confirmed</Tbc></>} />
      <section className="section" style={{ paddingTop: 0 }} aria-label="Privacy policy">
        <div className="container prose">
          <Notice><strong>Draft for legal review.</strong> This policy is a structured starting point, not legal advice. Have it reviewed against Canada&rsquo;s PIPEDA (and applicable provincial law) and Sri Lanka&rsquo;s Personal Data Protection Act, No. 9 of 2022, before launch.</Notice>

          <h2>Who we are</h2>
          <p>{site.legalName ?? <Tbc>Legal entity name</Tbc>} (&ldquo;Onxcard&rdquo;, &ldquo;we&rdquo;) operates this website and the Onxcard digital identity platform in Canada and Sri Lanka.</p>

          <h2>Information we collect</h2>
          <ul>
            <li><strong>Information you give us</strong>, such as your name, email and message when you contact us, request a quote or subscribe to our newsletter.</li>
            <li><strong>Profile information</strong> you choose to publish on your Onxcard profile.</li>
            <li><strong>Order information</strong> needed to fulfil and deliver purchases, processed by our payment and delivery partners. Orders placed through WhatsApp are also handled under WhatsApp&rsquo;s own privacy policy.</li>
            <li><strong>Approximate location</strong>: our hosting provider works out your country from your IP address so we can suggest a delivery country and currency. You can change it, and we do not store your IP address for this purpose.</li>
            <li><strong>Technical information</strong>, such as device and browser data, needed to operate and secure the website.</li>
          </ul>

          <h2>How we use information</h2>
          <ul>
            <li>To respond to enquiries and provide the services you request.</li>
            <li>To process and deliver orders.</li>
            <li>To send newsletters, only where you have given consent. You can unsubscribe at any time.</li>
            <li>To maintain the security and performance of our services.</li>
          </ul>

          <h2>Contact exchange and visitor information</h2>
          <p>Where Onxcard features allow visitors to share their details with a profile owner, this happens only with the visitor&rsquo;s explicit consent. Details: <Tbc>To be confirmed when the feature launches</Tbc></p>

          <h2>Information stored on your device</h2>
          <p>This website stores your selected country and shopping bag in your browser&rsquo;s local storage so they persist between visits. Analytics or advertising cookies: <Tbc>To be confirmed</Tbc></p>

          <h2>Sharing and international transfers</h2>
          <p>We share information only with service providers who help us operate (for example payment, delivery, hosting and email providers). Because we operate in Canada and Sri Lanka, information may be processed in either country or by providers elsewhere. List of providers and safeguards: <Tbc /></p>

          <h2>Retention</h2>
          <p>We keep personal information only as long as needed for the purposes above or as required by law. Retention periods: <Tbc /></p>

          <h2>Your rights</h2>
          <p>Depending on where you live, you may have the right to access, correct or delete your personal information, and to withdraw consent. To make a request, please <Link href="/contact">contact us</Link>.</p>

          <h2>Contact</h2>
          <p>Privacy officer and contact details: <Tbc /></p>
        </div>
      </section>
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}

import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { OfficeClocks } from "@/components/sections/OfficeClocks";
import { PageHero } from "@/components/ui/primitives";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with Onxcard in Canada or Sri Lanka about orders, business solutions or custom designs.",
  path: "/contact",
});

const crumbs = [{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }];

export default function ContactPage() {
  return (
    <>
      <PageHero crumbs={crumbs} eyebrow="Contact" title="Let's talk." lede="Questions about an order, your profile or a business project? We respond during business hours in your region." />
      <section className="section" style={{ paddingTop: 0 }} aria-label="Contact details and form">
        <div className="container contact">
          <OfficeClocks />
          <ContactForm />
        </div>
      </section>
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}

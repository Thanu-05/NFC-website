import Link from "next/link";
import { footerNav, site } from "@/config/site";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Logo } from "@/components/ui/Logo";
import { RegionSelect } from "./RegionSelect";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo tone="light" />
            <p>
              A digital identity platform for professionals and businesses. Thoughtfully connecting people in Canada and Sri Lanka.
            </p>
            <p><a href={`mailto:${site.supportEmail}`} className="text-link">{site.supportEmail}</a></p>
          </div>
          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.items.map((item) => (
                  <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer__newsletter">
          <div>
            <h2 style={{ marginBottom: "0.5rem" }}>Stay in touch</h2>
            <p className="small" style={{ color: "var(--text-inverse-soft)" }}>Occasional news on new collections and platform updates.</p>
          </div>
          <NewsletterForm dark />
        </div>

        <div className="footer__bottom">
          <p>© {year} {site.legalName ?? site.name}. All rights reserved.</p>
          <div className="footer__social">
            <SocialLink href={site.social.instagram} label="Instagram" />
            <SocialLink href={site.social.linkedin} label="LinkedIn" />
            <RegionSelect dark />
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label }: { href: string | null; label: string }) {
  if (!href) return <span title={`${label} link to be confirmed`}>{label}</span>;
  return <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>;
}

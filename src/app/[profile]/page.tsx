import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { site } from "@/config/site";
import { fullName, getProfile, mapsUrl, profiles, telUrl } from "@/data/profiles";
import { ProfileActions } from "@/components/profile/ProfileActions";
import { Icon, type IconName } from "@/components/ui/Icon";

type Props = { params: Promise<{ profile: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return profiles.map((p) => ({ profile: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProfile((await params).profile);
  if (!p) return {};
  const title = `${fullName(p)} | ${p.company}`;
  const description = `${p.person.title} at ${p.company} Call, email or save the contact.`;
  const url = `${site.url}/${p.slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    // Profiles hold personal contact details, so they stay out of search results.
    robots: { index: false, follow: false },
    openGraph: { type: "profile", title, description, url, siteName: p.company },
    twitter: { card: "summary_large_image", title, description },
  };
}

export async function generateViewport({ params }: Props): Promise<Viewport> {
  return { themeColor: getProfile((await params).profile)?.theme.strong, width: "device-width", initialScale: 1 };
}

const external = { target: "_blank", rel: "noopener noreferrer" };

export default async function ProfilePage({ params }: Props) {
  const p = getProfile((await params).profile);
  if (!p) notFound();

  const a = p.address;
  const contacts: { icon: IconName; label: string; value: string; url: string; newTab?: boolean }[] = [
    { icon: "phone", label: "Mobile", value: p.mobile.label, url: telUrl(p.mobile) },
    { icon: "office", label: "Office", value: p.office.label, url: telUrl(p.office) },
    { icon: "mail", label: "Email", value: p.email, url: `mailto:${p.email}` },
    { icon: "globe", label: "Website", value: p.website.label, url: p.website.url, newTab: true },
    { icon: "pin", label: "Location", value: `${a.street}, ${a.city}, ${a.region} ${a.postalCode}`, url: mapsUrl(p), newTab: true },
  ];
  const theme = { "--p-strong": p.theme.strong, "--p-soft": p.theme.soft, "--p-bg": p.theme.background, "--p-text": p.theme.text } as CSSProperties;

  return (
    <div className="pcard" style={theme}>
      <main className="pcard__panel">
        <div className="pcard__cover"><Image src={p.cover} alt="" fill sizes="(min-width: 560px) 520px, 100vw" preload /></div>
        <div className="pcard__body">
          <header className="pcard__head">
            <div className="pcard__logo"><Image src={p.logo.src} alt={p.company} width={p.logo.width} height={p.logo.height} sizes="200px" loading="eager" /></div>
            <h1>{fullName(p)}</h1>
            <p className="pcard__role">{p.person.title} · {p.company}</p>
            <p className="pcard__tagline">{p.tagline}</p>
            <ul className="pcard__badges">{p.badges.map((b) => <li key={b}><Icon name="check" />{b}</li>)}</ul>
          </header>

          <div className="pcard__actions">
            <a href={telUrl(p.mobile)} className="pcard__btn pcard__btn--strong"><Icon name="call" />Call {p.mobile.label}</a>
            <a href={telUrl(p.office)} className="pcard__btn"><Icon name="office" />Office</a>
            <a href={`mailto:${p.email}`} className="pcard__btn"><Icon name="mail" />Email</a>
            <a href={p.action.url} {...external} className="pcard__btn pcard__btn--soft">{p.action.label}<Icon name="external" /></a>
          </div>
          <ProfileActions vcardUrl={`/${p.slug}/contact.vcf`} title={`${fullName(p)}, ${p.company}`} />

          <section aria-labelledby="about">
            <h2 id="about">About</h2>
            <div className="pcard__about">{p.about.map((t) => <p key={t}>{t}</p>)}</div>
          </section>

          <section aria-labelledby="contact">
            <h2 id="contact">Contact</h2>
            <ul className="pcard__contacts">
              {contacts.map((c) => (
                <li key={c.label}>
                  <a href={c.url} {...(c.newTab ? external : {})}>
                    <span className="pcard__icon"><Icon name={c.icon} /></span>
                    <span className="pcard__contact"><small>{c.label}</small>{c.value}</span>
                    <Icon name="external" className="pcard__go" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="social">
            <h2 id="social">Social</h2>
            <div className="pcard__social">{p.social.map((s) => <a key={s.label} href={s.url} {...external} className="pcard__btn"><Icon name={s.icon} />{s.label}</a>)}</div>
          </section>

          <footer className="pcard__foot">
            <a href={p.website.url} {...external}>Visit {p.website.label}</a>
            <p><Link href="/">Digital card by Onxcard</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></p>
          </footer>
        </div>
      </main>
    </div>
  );
}

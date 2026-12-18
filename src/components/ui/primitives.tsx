import Link from "next/link";
import type { Feature, FeatureStatus } from "@/config/features";
import { Icon } from "./Icon";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "light" | "ghost-light";
  arrow?: boolean;
};

export function ButtonLink({ href, children, variant = "primary", arrow = false }: ButtonProps) {
  return (
    <Link href={href} className={`btn btn--${variant}`}>
      {children}
      {arrow && <Icon name="arrow" />}
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-link">
      {children}
      <Icon name="arrow" />
    </Link>
  );
}

const statusLabel: Record<FeatureStatus, string> = { available: "Available", "in-development": "In development" };

export function StatusBadge({ status }: { status: FeatureStatus }) {
  return <span className={`status status--${status}`}>{statusLabel[status]}</span>;
}

/** Visible marker for content awaiting confirmation. Never ships an invented fact. */
export function Tbc({ children = "To be confirmed" }: { children?: React.ReactNode }) {
  return <span className="tbc">{children}</span>;
}

export function Notice({ children }: { children: React.ReactNode }) {
  return (
    <div className="notice" role="note">
      <Icon name="info" />
      <div>{children}</div>
    </div>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lede,
  center,
  id,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  center?: boolean;
  id?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`section__head reveal${center ? " section__head--center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="h2" id={id}>{title}</h2>
      {lede && <p className="lede">{lede}</p>}
      {children}
    </div>
  );
}

export function FeatureList({ features, grid = false }: { features: Feature[]; grid?: boolean }) {
  return (
    <ul className={`features${grid ? " features--grid" : ""}`}>
      {features.map((f) => (
        <li key={f.id}>
          <h3>{f.title}</h3>
          <StatusBadge status={f.status} />
          <p>{f.description}</p>
        </li>
      ))}
    </ul>
  );
}

export function StatusLegend() {
  return (
    <div className="legend" aria-label="Feature status legend">
      <StatusBadge status="available" /> <span>Live today</span>
      <StatusBadge status="in-development" /> <span>Being built, not yet available</span>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  lede,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  crumbs?: { name: string; path: string }[];
  children?: React.ReactNode;
}) {
  return (
    <header className="page-hero">
      <div className="container page-hero__inner">
        {crumbs && (
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              {crumbs.map((c, i) =>
                i === crumbs.length - 1 ? (
                  <li key={c.path} aria-current="page">{c.name}</li>
                ) : (
                  <li key={c.path}><Link href={c.path}>{c.name}</Link></li>
                ),
              )}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="display">{title}</h1>
        {lede && <p className="lede">{lede}</p>}
        {children}
      </div>
    </header>
  );
}

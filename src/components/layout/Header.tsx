"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { primaryNav } from "@/config/site";
import { useCart } from "@/lib/cart-context";
import { Icon } from "@/components/ui/Icon";
import { RegionSelect } from "./RegionSelect";

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={`header${scrolled || open ? " is-scrolled" : ""}`}>
      <div className="container header__inner">
        <Link href="/" className="logo" aria-label="Onxcard home">ONXCARD</Link>

        <nav className="nav" aria-label="Primary">
          <ul>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="nav__link" aria-current={isActive(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <div className="header__region"><RegionSelect /></div>
          <Link href="/account" className="icon-btn" aria-label="Account"><Icon name="user" /></Link>
          <Link href="/cart" className="icon-btn" aria-label={`Shopping bag, ${count} ${count === 1 ? "item" : "items"}`}>
            <Icon name="bag" />
            {count > 0 && <span className="icon-btn__count" aria-hidden="true">{count}</span>}
          </Link>
          <button
            type="button"
            className="icon-btn menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="mobile-menu">
          <nav aria-label="Mobile">
            <ul>
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
                    {item.label}
                    <Icon name="arrow" />
                  </Link>
                </li>
              ))}
              <li><Link href="/contact">Contact <Icon name="arrow" /></Link></li>
            </ul>
          </nav>
          <div className="mobile-menu__foot">
            <RegionSelect />
            <p className="small muted">Your Identity. Beyond the Card.</p>
          </div>
        </div>
      )}
    </header>
  );
}

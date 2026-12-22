"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { SelectionTrigger } from "@/components/selection/selection-provider";

const jewelleryLinks = [
  { label: "All Jewellery", href: "/collections/jewellery" },
  { label: "All Collections", href: "/collections" },
  { label: "Rings", href: "/collections/jewellery?type=ring" },
  { label: "Necklaces", href: "/collections/jewellery?type=necklace" },
  { label: "Pendants", href: "/collections/jewellery?type=pendant" },
  { label: "Earrings", href: "/collections/jewellery?type=earrings" },
  { label: "Bracelets and Bangles", href: "/collections/jewellery?type=bracelet" },
];

const collectionLinks = [
  { label: "Women", href: "/collections/women" },
  { label: "Men", href: "/collections/men" },
  { label: "Kids", href: "/collections/kids" },
  { label: "Yellow Gold", href: "/collections/precious-metals?metal=yellow-gold" },
  { label: "Rose Gold", href: "/collections/precious-metals?metal=rose-gold" },
  { label: "White Gold", href: "/collections/precious-metals?metal=white-gold" },
  { label: "Silver", href: "/collections/silver" },
  { label: "Platinum", href: "/collections/platinum" },
  { label: "Diamond", href: "/collections/diamond" },
  { label: "Emerald", href: "/collections/emerald" },
  { label: "Ruby", href: "/collections/ruby" },
  { label: "Sapphire", href: "/collections/sapphire" },
  { label: "Pearls", href: "/collections/pearls" },
];

const homepageLeftLinks = [
  { label: "By Wearer", href: "/collections#discover-by-wearer" },
  { label: "By Occasion", href: "/collections#discover-by-occasion" },
];

const homepageRightLinks = [
  { label: "By Expression", href: "/collections#discover-by-expression" },
  { label: "The Current Edit", href: "/collections#the-current-edit" },
];

function ChevronDown() {
  return (
    <svg aria-hidden="true" className="nav-chevron" fill="none" viewBox="0 0 12 12">
      <path d="M2.5 4.25 6 7.75l3.5-3.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.35" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <circle cx="10.8" cy="10.8" r="6.2" stroke="currentColor" strokeWidth="1.45" />
      <path d="m15.6 15.6 4.1 4.1" stroke="currentColor" strokeLinecap="round" strokeWidth="1.45" />
    </svg>
  );
}

function closeMenus(refs: { current: (HTMLDetailsElement | null)[] }, focus = false) {
  refs.current.forEach((menu) => {
    if (!menu) return;
    const wasOpen = menu.open;
    menu.open = false;
    if (focus && wasOpen) menu.querySelector("summary")?.focus();
  });
}

export function DesktopNavigation({ variant = "default" }: { variant?: "default" | "homepage" }) {
  const menus = useRef<(HTMLDetailsElement | null)[]>([]);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) closeMenus(menus);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenus(menus, true);
    };
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (variant === "homepage") {
    return (
      <nav
        aria-label="Primary navigation"
        className="desktop-navigation"
        onBlur={(event) => {
          const menu = (event.target as HTMLElement).closest("details");
          if (menu && !menu.contains(event.relatedTarget as Node | null)) menu.open = false;
        }}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) closeMenus(menus);
        }}
        ref={navRef}
      >
        <div className="desktop-nav desktop-nav--audiences">
          <details
            className="desktop-menu"
            onMouseEnter={(event) => { event.currentTarget.open = true; }}
            onMouseLeave={(event) => { if (!event.currentTarget.contains(document.activeElement)) event.currentTarget.open = false; }}
            ref={(element) => { menus.current[0] = element; }}
          >
            <summary className="nav-link">Collections <ChevronDown /></summary>
            <div className="mega-panel mega-panel--collections">
              <div>
                <p className="eyebrow">An invitation to explore</p>
                <h2>Collections of <em>light.</em></h2>
                <div className="mega-link-grid">
                  {[{ label: "All Collections", href: "/collections" }, ...collectionLinks].map((item) => (
                    <Link href={item.href} key={item.href}>{item.label}<span aria-hidden="true">→</span></Link>
                  ))}
                </div>
              </div>
              <div className="mega-image"><Image alt="" fill sizes="22rem" src="/media/open-editorial/optimized/oei-0155.webp" style={{ objectPosition: "50% 50%" }} /><p>Editorial image · gemstone identity unverified</p></div>
            </div>
          </details>
          {homepageLeftLinks.map((item) => <Link className="nav-link" href={item.href} key={item.href}>{item.label}</Link>)}
        </div>
        <div className="desktop-nav desktop-nav--right">
          {homepageRightLinks.map((item) => <Link className="nav-link" href={item.href} key={item.href}>{item.label}</Link>)}
          <span aria-hidden="true" className="nav-divider" />
          <SelectionTrigger className="nav-link" />
          <Link aria-label="Search" className="nav-link search-nav-link" href="/search">
            <SearchIcon />
          </Link>
        </div>
      </nav>
    );
  }

  return (
    <nav aria-label="Primary navigation" className="desktop-navigation" onBlur={(event) => {
      const menu = (event.target as HTMLElement).closest("details");
      if (menu && !menu.contains(event.relatedTarget as Node | null)) menu.open = false;
    }} onClick={(event) => {
      if ((event.target as HTMLElement).closest("a")) closeMenus(menus);
    }} ref={navRef}>
      <div className="desktop-nav desktop-nav--audiences">
        {[{ label: "Women", href: "/collections/women" }, { label: "Men", href: "/collections/men" }, { label: "Kids", href: "/collections/kids" }].map((item) => <Link className="nav-link" href={item.href} key={item.href}>{item.label}</Link>)}
        <details className="desktop-menu" onMouseEnter={(event) => { event.currentTarget.open = true; }} onMouseLeave={(event) => { if (!event.currentTarget.contains(document.activeElement)) event.currentTarget.open = false; }} ref={(element) => { menus.current[0] = element; }}>
          <summary className="nav-link">Jewellery <ChevronDown /></summary>
          <div className="mega-panel mega-panel--jewellery">
            <div><p className="eyebrow">Find your form</p><h2>Jewellery, <em>considered.</em></h2><div className="mega-link-grid">{jewelleryLinks.map((item) => <Link href={item.href} key={item.href}>{item.label}<span aria-hidden="true">→</span></Link>)}</div></div>
            <div className="mega-image"><Image alt="" fill sizes="22rem" src="/media/open-editorial/optimized/oei-0156.webp" style={{ objectPosition: "50% 50%" }} /><p>Editorial image · visual reference only</p></div>
          </div>
        </details>
        <details className="desktop-menu" onMouseEnter={(event) => { event.currentTarget.open = true; }} onMouseLeave={(event) => { if (!event.currentTarget.contains(document.activeElement)) event.currentTarget.open = false; }} ref={(element) => { menus.current[1] = element; }}>
          <summary className="nav-link">Collections <ChevronDown /></summary>
          <div className="mega-panel mega-panel--collections">
            <div><p className="eyebrow">An invitation to explore</p><h2>Collections of <em>light.</em></h2><div className="mega-link-grid">{collectionLinks.map((item) => <Link href={item.href} key={item.href}>{item.label}<span aria-hidden="true">→</span></Link>)}</div></div>
            <div className="mega-image"><Image alt="" fill sizes="22rem" src="/media/open-editorial/optimized/oei-0155.webp" style={{ objectPosition: "50% 50%" }} /><p>Editorial image · gemstone identity unverified</p></div>
          </div>
        </details>
      </div>
      <div className="desktop-nav desktop-nav--right">
        <Link className="nav-link" href="/collections/gifts">Gifting</Link>
        <Link className="nav-link" href="/collections/high-jewellery">High Jewellery</Link>
        <Link className="nav-link" href="/collections/maison">Heritage</Link>
        <Link className="nav-link" href="/#private-salon">Fine Jewellery</Link>
        <span aria-hidden="true" className="nav-divider" />
        <SelectionTrigger className="nav-link" />
        <Link aria-label="Search" className="nav-link search-nav-link" href="/search">
          <SearchIcon />
        </Link>
      </div>
    </nav>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { SelectionTrigger } from "@/components/selection/selection-provider";
import { useEffect, useRef } from "react";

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

function closeMenus(refs: { current: (HTMLDetailsElement | null)[] }, focus = false) {
  refs.current.forEach((menu) => {
    if (!menu) return;
    const wasOpen = menu.open;
    menu.open = false;
    if (focus && wasOpen) menu.querySelector("summary")?.focus();
  });
}

export function DesktopNavigation() {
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
  return (
    <nav aria-label="Primary navigation" className="desktop-navigation" onBlur={(event) => {
      const menu = (event.target as HTMLElement).closest("details");
      if (menu && !menu.contains(event.relatedTarget as Node | null)) menu.open = false;
    }} onClick={(event) => {
      if ((event.target as HTMLElement).closest("a")) closeMenus(menus);
    }} ref={navRef}>
      <div className="desktop-nav desktop-nav--audiences">
        {[
          { label: "Women", href: "/collections/women" },
          { label: "Men", href: "/collections/men" },
          { label: "Kids", href: "/collections/kids" },
        ].map((item) => <Link className="nav-link" href={item.href} key={item.href}>{item.label}</Link>)}
        <details className="desktop-menu" onMouseEnter={(event) => { event.currentTarget.open = true; }} onMouseLeave={(event) => { if (!event.currentTarget.contains(document.activeElement)) event.currentTarget.open = false; }} ref={(element) => { menus.current[0] = element; }}>
          <summary className="nav-link">Jewellery <span aria-hidden="true">⌄</span></summary>
          <div className="mega-panel mega-panel--jewellery">
            <div><p className="eyebrow">Find your form</p><h2>Jewellery, <em>considered.</em></h2><div className="mega-link-grid">{jewelleryLinks.map((item) => <Link href={item.href} key={item.href}>{item.label}<span aria-hidden="true">→</span></Link>)}</div></div>
            <div className="mega-image"><Image alt="" fill sizes="22rem" src="/media/phase1/expression-one.jpg" /><p>Editorial image · visual reference only</p></div>
          </div>
        </details>
        <details className="desktop-menu" onMouseEnter={(event) => { event.currentTarget.open = true; }} onMouseLeave={(event) => { if (!event.currentTarget.contains(document.activeElement)) event.currentTarget.open = false; }} ref={(element) => { menus.current[1] = element; }}>
          <summary className="nav-link">Collections <span aria-hidden="true">⌄</span></summary>
          <div className="mega-panel mega-panel--collections">
            <div><p className="eyebrow">An invitation to explore</p><h2>Collections of <em>light.</em></h2><div className="mega-link-grid">{collectionLinks.map((item) => <Link href={item.href} key={item.href}>{item.label}<span aria-hidden="true">→</span></Link>)}</div></div>
            <div className="mega-image"><Image alt="" fill sizes="22rem" src="/media/phase2/aa-0037.jpg" /><p>Editorial image · gemstone identity unverified</p></div>
          </div>
        </details>
      </div>
      <div className="desktop-nav desktop-nav--right">
        <Link className="nav-link" href="/collections/gifts">Gifting</Link>
        <Link className="nav-link" href="/collections/high-jewellery">High Jewellery</Link>
        <Link className="nav-link" href="/collections/maison">The Maison</Link>
        <Link className="nav-link" href="/#private-salon">Private Salon</Link>
        <SelectionTrigger className="nav-link" />
        <Link aria-label="Search" className="nav-link search-nav-link" href="/search">⌕</Link>
      </div>
    </nav>
  );
}

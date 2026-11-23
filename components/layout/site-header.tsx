import Link from "next/link";
import { navLinks } from "@/lib/site-config";
import { MobileNavigation } from "./mobile-navigation";

function BrandLockup() {
  return (
    <Link aria-label="Atelier Aurelia home" className="brand-lockup" href="/">
      <span aria-hidden="true" className="brand-mark">A</span>
      <span className="brand-wordmark">
        ATELIER AURELIA
        <small>THE HOUSE OF LIGHT</small>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <>
      <div className="announcement">
        A considered expression of light, form, and fine jewellery
      </div>
      <header className="site-header" id="top">
        <div className="header-inner">
          <nav aria-label="Primary navigation" className="desktop-nav">
            {navLinks.slice(0, 3).map((link) => (
              <Link className="nav-link" href={link.href} key={link.href}>{link.label}</Link>
            ))}
          </nav>
          <MobileNavigation />
          <BrandLockup />
          <nav aria-label="Maison navigation" className="desktop-nav desktop-nav--right">
            {navLinks.slice(3).map((link) => (
              <Link className="nav-link" href={link.href} key={link.href}>{link.label}</Link>
            ))}
          </nav>
          <span aria-hidden="true" className="header-spacer" />
        </div>
      </header>
    </>
  );
}

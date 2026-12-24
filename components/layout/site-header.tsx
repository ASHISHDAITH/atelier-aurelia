import Link from "next/link";
import { BrandEmblem } from "./brand-emblem";
import { DesktopNavigation } from "./desktop-navigation";
import { MobileNavigation } from "./mobile-navigation";

function BrandLockup() {
  return (
    <Link className="brand-lockup" href="/">
      <span aria-hidden="true" className="brand-mark">
        <BrandEmblem />
      </span>
      <span className="brand-wordmark">
        ATELIER AURELIA
        <small>THE HOUSE OF LIGHT</small>
      </span>
      <span className="sr-only"> — Home</span>
    </Link>
  );
}

export function SiteHeader({ variant = "default" }: { variant?: "default" | "homepage" }) {
  const homepage = variant === "homepage";
  return (
    <>
      <div aria-label="House announcement" className={`announcement${homepage ? " announcement--homepage" : ""}`} role="region">
        A considered expression of light, form, and fine jewellery
      </div>
      <header className={`site-header${homepage ? " site-header--homepage" : ""}`} id="top">
        <div className="header-inner">
          <DesktopNavigation variant={variant} />
          <MobileNavigation />
          <BrandLockup />
          <span aria-hidden="true" className="header-spacer" />
        </div>
        <div aria-hidden="true" className="scroll-horizon" />
      </header>
    </>
  );
}

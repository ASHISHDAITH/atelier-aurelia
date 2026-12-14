import Link from "next/link";
import { DesktopNavigation } from "./desktop-navigation";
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

export function SiteHeader({ variant = "default" }: { variant?: "default" | "homepage" }) {
  const homepage = variant === "homepage";
  return (
    <>
      <div className={`announcement${homepage ? " announcement--homepage" : ""}`}>
        A considered expression of light, form, and fine jewellery
      </div>
      <header className={`site-header${homepage ? " site-header--homepage" : ""}`} id="top">
        <div className="header-inner">
          <DesktopNavigation variant={variant} />
          <MobileNavigation />
          <BrandLockup />
          <span aria-hidden="true" className="header-spacer" />
        </div>
      </header>
    </>
  );
}

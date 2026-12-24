import { BrandLockup } from "./brand-lockup";
import { DesktopNavigation } from "./desktop-navigation";
import { MobileNavigation } from "./mobile-navigation";

export function SiteHeader({ variant = "default" }: { variant?: "default" | "homepage" }) {
  const homepage = variant === "homepage";
  return (
    <>
      <div aria-label="House announcement" className={`announcement${homepage ? " announcement--homepage" : ""}`} role="region">
        A study in rarity, radiance and enduring form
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

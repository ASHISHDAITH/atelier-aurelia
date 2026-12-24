import Link from "next/link";
import { BrandEmblem } from "./brand-emblem";
import { copyrightYear, footerLinks } from "@/lib/site-config";

export function SiteFooter({ variant = "default" }: { variant?: "default" | "homepage" }) {
  const footerGroups = [
    { label: "Jewellery Collections", links: footerLinks.slice(0, 8), twoCol: true },
    { label: "Discover", links: footerLinks.slice(8, 10), twoCol: false },
    { label: "Precious Materials", links: footerLinks.slice(10), twoCol: true },
  ];

  return (
    <footer className={`site-footer${variant === "homepage" ? " site-footer--homepage" : ""}`}>
      <div className="section-wrap footer-inner">
        <div className="footer-brand">
          <Link className="brand-lockup" href="/">
            <span aria-hidden="true" className="brand-mark">
              <BrandEmblem />
            </span>
            <span className="brand-wordmark">ATELIER AURELIA<small>THE HOUSE OF LIGHT</small></span>
            <span className="sr-only"> — Home</span>
          </Link>
          <p className="footer-brand-note">
            A considered expression of light, form, and fine jewellery.
          </p>
        </div>
        <nav aria-label="Footer navigation" className="footer-nav">
          {footerGroups.map((group) => (
            <div className={`footer-nav-group${group.twoCol ? " footer-nav-group--two-col" : ""}`} key={group.label}>
              <h2>{group.label}</h2>
              <ul className="footer-link-list">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link className="footer-link" href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="section-wrap footer-bottom">
        <p>© {copyrightYear} Atelier Aurelia</p>
        <p>Editorial expression · The House of Light</p>
        <a className="back-to-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}

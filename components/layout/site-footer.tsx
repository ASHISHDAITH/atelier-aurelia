import Link from "next/link";
import { copyrightYear, navLinks } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-inner">
        <Link aria-label="Atelier Aurelia home" className="brand-lockup" href="/">
          <span aria-hidden="true" className="brand-mark">A</span>
          <span className="brand-wordmark">ATELIER AURELIA<small>THE HOUSE OF LIGHT</small></span>
        </Link>
        <nav aria-label="Footer navigation" className="footer-nav">
          {navLinks.map((link) => <a className="footer-link" href={link.href} key={link.href}>{link.label}</a>)}
        </nav>
      </div>
      <div className="section-wrap footer-bottom">
        <p>© {copyrightYear} Atelier Aurelia</p>
        <p>Editorial expression · The House of Light</p>
        <a className="back-to-top" href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { BrandEmblem } from "./brand-emblem";

export function BrandLockup({ variant = "header" }: { variant?: "header" | "footer" }) {
  return (
    <Link aria-label="AELORAN — The House of Light, home" className={`brand-lockup brand-lockup--${variant}`} href="/">
      <span aria-hidden="true" className="brand-mark"><BrandEmblem /></span>
      <span className="brand-wordmark">AELORAN<small>THE HOUSE OF LIGHT</small></span>
    </Link>
  );
}

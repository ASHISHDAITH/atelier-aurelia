import Image from "next/image";
import Link from "next/link";

export function BrandLockup({ variant = "header" }: { variant?: "header" | "footer" }) {
  return (
    <Link
      aria-label="AELORAN — The House of Light, home"
      className={`brand-lockup brand-lockup--${variant}`}
      href="/"
    >
      <span aria-hidden="true" className="brand-mark">
        <Image
          alt=""
          className="brand-emblem"
          height={240}
          src="/brand/aeloran/revision-02/aeloran-symbol.svg"
          width={240}
        />
      </span>
      <span className="brand-wordmark">
        AELORAN
        <small>THE HOUSE OF LIGHT</small>
      </span>
    </Link>
  );
}

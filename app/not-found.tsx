import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">Atelier Aurelia</p>
      <h1>This page is not here.</h1>
      <p>Return to the House of Light.</p>
      <Link className="text-link text-link--dark" href="/">Return home <span aria-hidden="true">→</span></Link>
    </main>
  );
}

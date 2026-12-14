"use client";

import Link from "next/link";

export default function GlobalSegmentError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="not-found" id="main-content" tabIndex={-1}>
      <p className="eyebrow">Atelier Aurelia</p>
      <h1>Something interrupted this view.</h1>
      <p>Please try loading this page again or return to the homepage collections.</p>
      <div className="error-recovery-actions">
        <button className="button button--light" onClick={reset} type="button">
          Try again
        </button>
        <Link className="text-link text-link--light" href="/">
          Return home <span aria-hidden="true">→</span>
        </Link>
      </div>
    </main>
  );
}

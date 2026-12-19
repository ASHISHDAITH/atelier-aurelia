"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          backgroundColor: "#090A0C",
          color: "#F3F0E9",
          fontFamily: "system-ui, -apple-system, sans-serif",
          display: "grid",
          placeItems: "center",
          padding: "2rem",
        }}
      >
        <main style={{ maxWidth: "34rem", textAlign: "center" }}>
          <p style={{ color: "#B49A70", letterSpacing: "0.18em", fontSize: "0.75rem", textTransform: "uppercase" }}>
            Atelier Aurelia
          </p>
          <h1 style={{ fontWeight: 400, fontSize: "2rem", margin: "0.75rem 0" }}>
            An unexpected interruption occurred.
          </h1>
          <p style={{ color: "#B7BDC5", lineHeight: 1.6, marginBottom: "1.5rem" }}>
            Please retry loading this page or return to the Atelier Aurelia collections.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={reset}
              style={{
                backgroundColor: "#F3F0E9",
                color: "#090A0C",
                border: "none",
                padding: "0.85rem 1.5rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontSize: "0.75rem",
                cursor: "pointer",
              }}
              type="button"
            >
              Try again
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              style={{
                color: "#B49A70",
                border: "1px solid #B49A70",
                padding: "0.85rem 1.5rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontSize: "0.75rem",
                textDecoration: "none",
              }}
            >
              Return home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}

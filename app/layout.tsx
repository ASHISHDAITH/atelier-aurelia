import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const editorialFont = Cormorant_Garamond({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const interfaceFont = Manrope({
  variable: "--font-interface",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://atelier-aurelia.example"),
  title: {
    default: "Atelier Aurelia — The House of Light",
    template: "%s | Atelier Aurelia",
  },
  description:
    "An editorial expression of light, form, and the quiet presence of fine jewellery.",
  applicationName: "Atelier Aurelia",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Atelier Aurelia",
    title: "Atelier Aurelia — The House of Light",
    description:
      "An editorial expression of light, form, and the quiet presence of fine jewellery.",
    images: [
      {
        url: "/media/phase1/hero-editorial-portrait.jpg",
        width: 2752,
        height: 1536,
        alt: "Editorial portrait for Atelier Aurelia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atelier Aurelia — The House of Light",
    description:
      "An editorial expression of light, form, and the quiet presence of fine jewellery.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${editorialFont.variable} ${interfaceFont.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

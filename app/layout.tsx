import type { Metadata } from "next";
import localFont from "next/font/local";
import { SelectionProvider } from "@/components/selection/selection-provider";
import { editorialAssets, verifiedProducts } from "@/lib/catalogue";
import { getApprovedProductImages, getPublishedProducts } from "@/lib/discovery";
import { getCanonicalOrigin } from "@/lib/env-contract";
import "./globals.css";
import "./phase18a.css";
import "./phase18d.css";
import "./phase18f-homepage.css";

const editorialFont = localFont({
  src: "./fonts/cormorant-garamond-latin-variable.woff2",
  variable: "--font-editorial",
  weight: "300 700",
  style: "normal",
  display: "swap",
});

const interfaceFont = localFont({
  src: "./fonts/manrope-latin-variable.woff2",
  variable: "--font-interface",
  weight: "200 800",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getCanonicalOrigin()),
  title: {
    default: "Atelier Aurelia — The House of Light",
    template: "%s | Atelier Aurelia",
  },
  description:
    "A concept jewellery brand and premium website demonstration by AESTHENIXtech. Editorial content and product references are illustrative; no orders or payments are accepted.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      nosnippet: true,
    },
  },
  applicationName: "Atelier Aurelia",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Atelier Aurelia",
    title: "Atelier Aurelia — The House of Light",
    description:
      "A concept jewellery brand and premium website demonstration by AESTHENIXtech. Editorial content and product references are illustrative; no orders or payments are accepted.",
    images: [
      {
        url: "/media/open-editorial/optimized/oei-0004.webp",
        width: 2200,
        height: 1463,
        alt: "Wrapped iridescent stone pendant still life for Atelier Aurelia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atelier Aurelia — The House of Light",
    description:
      "A concept jewellery brand and premium website demonstration by AESTHENIXtech. Editorial content and product references are illustrative; no orders or payments are accepted.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const selectionProducts = getPublishedProducts(verifiedProducts).flatMap((product) => {
    const image = getApprovedProductImages(product, editorialAssets)[0];
    return image ? [{ product, image }] : [];
  });
  return (
    <html lang="en" className={`${editorialFont.variable} ${interfaceFont.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SelectionProvider products={selectionProducts}>{children}</SelectionProvider>
      </body>
    </html>
  );
}

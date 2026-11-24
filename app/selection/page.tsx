import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SelectionPageContent } from "@/components/selection/selection-pages";

export const metadata: Metadata = { title: "Your Private Selection", description: "A private, browser-local selection of verified Atelier Aurelia pieces.", robots: { index: false, follow: false } };

export default function SelectionPage() {
  return <><SiteHeader /><main id="main-content" tabIndex={-1}><SelectionPageContent /></main><SiteFooter /></>;
}

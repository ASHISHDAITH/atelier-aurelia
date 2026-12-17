import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SelectionComparisonContent } from "@/components/selection/selection-pages";

export const metadata: Metadata = { title: "Compare Your Selection", description: "Compare available concept details in this demo. Nothing is reserved or sent to a retailer.", robots: { index: false, follow: false } };

export default function SelectionComparePage() {
  return <><SiteHeader /><main id="main-content" tabIndex={-1}><SelectionComparisonContent /></main><SiteFooter /></>;
}

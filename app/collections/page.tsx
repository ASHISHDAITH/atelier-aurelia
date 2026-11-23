import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { collections } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore the editorial collection paths at Atelier Aurelia.",
};

export default function CollectionsIndexPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="collection-index-hero section-wrap">
          <p className="eyebrow">The House of Light</p>
          <h1 className="section-title">Explore the <em>collections.</em></h1>
          <p>Find an editorial point of view by audience, colour, material or occasion. Product listings will appear as verified catalogue records are approved.</p>
        </section>
        <nav aria-label="All collections" className="collection-index-grid section-wrap">
          {collections.filter((item) => item.slug !== "jewellery").map((item, index) => (
            <Link className="collection-index-card" href={"/collections/" + item.slug} key={item.slug}>
              <span className="collection-index-number">{String(index + 1).padStart(2, "0")}</span>
              <span><strong>{item.label}</strong><small>{item.eyebrow}</small></span>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}

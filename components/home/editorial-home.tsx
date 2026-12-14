import Image from "next/image";
import Link from "next/link";
import { CinematicHeroMedia } from "@/components/home/cinematic-hero-media";
import { EditorialPointer } from "@/components/home/editorial-pointer";
import { GenerationEdit } from "@/components/home/generation-edit";
import { SectionHeading } from "@/components/home/section-heading";
import { collections, editorialAssets } from "@/lib/catalogue";
import { getFreeEditorialAsset } from "@/lib/free-editorial-media";

const movementStudyAsset = editorialAssets.find((asset) => asset.id === "AA-0019");
const featuredFreeStudy = getFreeEditorialAsset("FEI-0001");
const salonStillLife = getFreeEditorialAsset("FEI-0015");

const expressions = [
  { image: "/media/phase1/expression-one.jpg", alt: "A luminous necklace arranged against a dark, sculptural backdrop", title: "A quiet kind of brilliance", note: "Light / Form", sizes: "(max-width: 767px) 90vw, (max-width: 1200px) 34vw, 29vw", position: "68% center" },
  { image: movementStudyAsset?.image ?? "/media/phase1/expression-two.jpg", alt: "A pendant and chain arranged on a dark surface", title: "Line in movement", note: "Gesture / Detail", sizes: "(max-width: 767px) 90vw, (max-width: 1200px) 31vw, 27vw", position: "58% center" },
  { image: featuredFreeStudy?.image ?? "/media/free-editorial/optimized/fei-0001.webp", alt: featuredFreeStudy?.alt ?? "A gold-tone ring with a large clear faceted stone against a dark surface", title: "A study in light", note: "Form / Reflection", sizes: "(max-width: 767px) 90vw, (max-width: 1200px) 34vw, 29vw", position: featuredFreeStudy?.focalPoint.desktop ?? "50% 48%" },
];

const destinationImageFallbacks: Record<string, string> = {
  jewellery: "AA-0025",
  silver: "AA-0019",
  platinum: "AA-0029",
};

function ArrowMark() {
  return <svg aria-hidden="true" fill="none" viewBox="0 0 16 16"><path d="M2.5 8h10M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" /></svg>;
}

export function EditorialHome() {
  return (
    <main className="homepage-editorial" id="main-content" tabIndex={-1}>
      <EditorialPointer />
      <section aria-labelledby="hero-title" className="hero">
        <CinematicHeroMedia />
        <div aria-hidden="true" className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">Atelier Aurelia · The House of Light</p>
          <h1 id="hero-title">Light, held<br /><em>in form.</em></h1>
          <p className="hero-description">An exploration of form, radiance, and the quiet presence of fine jewellery.</p>
          <div className="hero-actions">
            <a className="text-link text-link--light" href="#expressions">Discover selected expressions <ArrowMark /></a>
            <a className="text-link text-link--light" href="#maison">The House of Light</a>
          </div>
        </div>
        <p className="hero-index" aria-hidden="true">An editorial study · 01</p>
      </section>

      <section aria-labelledby="house-title" className="house-introduction">
        <div className="section-wrap intro-grid">
          <div className="intro-aside"><span aria-hidden="true" className="section-number">01</span><p>The House of Light</p></div>
          <div className="intro-main">
            <SectionHeading eyebrow="A point of view" titleId="house-title" title={<>A study in<br />quiet <em>radiance.</em></>} />
          </div>
          <div className="intro-copy-group">
            <p className="intro-copy">Light is never still. It gathers on a surface, follows a line, and changes the way a form is seen. Atelier Aurelia considers these small shifts as an invitation to look more closely.</p>
            <p className="intro-signature">The House of Light</p>
          </div>
        </div>
      </section>

      <GenerationEdit />

      <section aria-labelledby="expressions-title" className="expressions" id="expressions">
        <div className="section-wrap">
          <div className="expressions-heading">
            <div><SectionHeading eyebrow="Selected expressions" titleId="expressions-title" title={<>Form in <em>focus.</em></>} /></div>
            <p className="expressions-note">A visual study of line, surface, and the many ways light can be held.</p>
          </div>
          <div className="expression-grid">
            {expressions.map((expression, index) => (
              <article className="expression-card" key={expression.image}>
                <div className="expression-image"><Image alt={expression.alt} fill sizes={expression.sizes} src={expression.image} style={{ objectPosition: expression.position }} /></div>
                <div className="expression-caption"><h3>{expression.title}</h3><span>0{index + 1} · {expression.note}</span></div>
              </article>
            ))}
          </div>
          <p className="editorial-note">Editorial imagery only. No product specifications or availability are represented here.</p>
        </div>
      </section>

      <section aria-labelledby="collection-paths-title" className="collection-paths">
        <div className="section-wrap">
          <div className="expressions-heading">
            <div><SectionHeading eyebrow="Explore the edit" titleId="collection-paths-title" title={<>Find a point<br />of <em>view.</em></>} /></div>
            <p className="expressions-note">Audience, colour, surface and occasion are kept as separate editorial paths.</p>
          </div>
          <div className="collection-path-grid">
            {collections.map((collection) => {
              const assetId = collection.featuredAssetIds?.[0] ?? destinationImageFallbacks[collection.slug];
              const asset = assetId ? editorialAssets.find((candidate) => candidate.id === assetId) : undefined;
              return (
              <Link className="collection-path-link" data-editorial-cursor="EXPLORE" href={`/collections/${collection.slug}`} key={collection.slug}>
                <span className={`collection-path-image collection-path-image--${collection.slug}`}>
                  {asset ? <Image alt="" fill sizes="(max-width: 767px) 44vw, (max-width: 1100px) 30vw, 22vw" src={asset.image} /> : <span aria-hidden="true" className={`collection-artwork-placeholder collection-artwork-placeholder--${collection.slug}`}><i /><i /><small>{collection.label}</small></span>}
                  {asset && <span className="collection-path-image-note">Editorial reference · rights review pending</span>}
                </span>
                <span className="collection-path-copy"><strong>{collection.label}</strong><small>{collection.eyebrow}</small></span>
                <span className="collection-path-arrow" aria-hidden="true">↗</span>
              </Link>
              );
            })}
          </div>
          <p className="editorial-note">Editorial paths only. Images are visual references; no product, material, price, stock or specification is verified.</p>
        </div>
      </section>

      <section aria-labelledby="maison-title" className="maison-section" id="maison">
        <div className="section-wrap maison-grid">
          <div className="maison-image"><Image alt="A light-filled jewellery boutique interior viewed through glass doors" fill sizes="(max-width: 767px) 100vw, 54vw" src="/media/phase1/maison-interior.jpg" /></div>
          <div className="maison-copy">
            <p className="eyebrow">Craft &amp; Form</p>
            <h2 id="maison-title">A setting for<br /><em>close looking.</em></h2>
            <p>The language of fine jewellery begins with the smallest decisions: the fall of light, the proportion of a line, the pause between one detail and the next. Here, each composition is an invitation to notice more.</p>
            <a className="text-link text-link--dark" href="#private-salon">Continue to Fine Jewellery <ArrowMark /></a>
          </div>
        </div>
      </section>

      <section aria-labelledby="salon-title" className="salon-section" id="private-salon">
        <div className="section-wrap salon-inner">
          <div className="salon-media">
            {salonStillLife ? (
              <div className="salon-image-frame">
                <Image
                  alt={salonStillLife.alt}
                  fill
                  sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 48vw"
                  src={salonStillLife.image}
                  style={{ objectPosition: "50% 54%" }}
                />
              </div>
            ) : (
              <div aria-hidden="true" className="salon-architectural-study" />
            )}
          </div>
          <div className="salon-copy">
            <p className="eyebrow">Fine Jewellery</p>
            <h2 id="salon-title">
              Every detail,
              <br />
              <em>considered.</em>
            </h2>
            <p className="salon-lead">
              An expression of fine jewellery, thoughtful design and enduring elegance.
            </p>
            <div className="salon-actions">
              <Link className="salon-primary-action" href="/collections">
                Explore the Collections <ArrowMark />
              </Link>
              <Link className="salon-secondary-link" href="/collections/jewellery">
                Discover more jewellery
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

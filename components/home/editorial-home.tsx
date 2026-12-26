import Image from "next/image";
import Link from "next/link";
import { CinematicHeroMedia } from "@/components/home/cinematic-hero-media";
import { EditorialPointer } from "@/components/home/editorial-pointer";
import { GenerationEdit } from "@/components/home/generation-edit";
import { LightIndex } from "@/components/home/light-index";
import { HomeCollectionGateway } from "@/components/home/home-collection-gateway";
import { SectionHeading } from "@/components/home/section-heading";
import { getFreeEditorialAsset } from "@/lib/free-editorial-media";

const introCameo = getFreeEditorialAsset("OEI-0157");
const maisonStudy = getFreeEditorialAsset("OEI-0146");
const salonStillLife = getFreeEditorialAsset("FEI-0015");

const lightIndexStudies = [
  {
    id: "brilliance",
    number: "01",
    discipline: "Brilliance",
    title: "A quiet kind of brilliance.",
    description: "Light meets a faceted surface, breaks into smaller moments and returns as a line of contrast. The eye follows the edge before it settles on the whole.",
    asset: getFreeEditorialAsset("OEI-0143"),
    href: "/collections/diamond",
    linkLabel: "Explore the diamond edit",
  },
  {
    id: "contour",
    number: "02",
    discipline: "Contour",
    title: "The measured line.",
    description: "A curve is felt as much as it is seen. Its proportion, rhythm and open space give a simple silhouette its own quiet character.",
    asset: getFreeEditorialAsset("OEI-0147"),
    href: "/collections/precious-metals",
    linkLabel: "Explore precious metals",
  },
  {
    id: "sculpture",
    number: "03",
    discipline: "Sculpture",
    title: "Presence in the shadow.",
    description: "An open form lets the surrounding space become part of the composition. Light defines the outline; shadow gives it depth.",
    asset: getFreeEditorialAsset("OEI-0157"),
    href: "/discover/expression/sculptural-architectural",
    linkLabel: "Explore sculptural forms",
  },
  {
    id: "memory",
    number: "04",
    discipline: "Memory",
    title: "The detail that stays.",
    description: "Ornament can carry a sense of place and time. Repeated lines, small gestures and careful detail invite a slower kind of looking.",
    asset: getFreeEditorialAsset("OEI-0146"),
    href: "/collections/maison",
    linkLabel: "Enter the heritage archive",
  },
].filter((study) => study.asset).map((study) => ({
  id: study.id,
  number: study.number,
  discipline: study.discipline,
  title: study.title,
  description: study.description,
  image: study.asset!.image,
  alt: study.asset!.alt,
  focalPoint: study.asset!.focalPoint.desktop,
  href: study.href,
  linkLabel: study.linkLabel,
}));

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
          <p className="eyebrow">AELORAN · The House of Light</p>
          <h1 id="hero-title">Light, held<br /><em>in form.</em></h1>
          <p className="hero-description">An exploration of form, radiance, and the quiet presence of fine jewellery.</p>
          <div className="hero-actions">
            <Link className="text-link text-link--light" href="/collections">Explore all 15 collections <ArrowMark /></Link>
            <a className="text-link text-link--light" href="#expressions">Read the Light Index</a>
          </div>
        </div>
        <p className="hero-index" aria-hidden="true">An editorial study · 01</p>
      </section>

      <section aria-labelledby="house-title" className="house-introduction">
        <div className="section-wrap intro-grid">
          <div className="intro-aside">
            <div className="intro-aside-header">
              <span aria-hidden="true" className="section-number">01</span>
              <p>The House of Light</p>
            </div>
            {introCameo ? (
              <div className="intro-cameo">
                <Image
                  alt={introCameo.alt}
                  fill
                  sizes="(max-width: 767px) 84vw, 20vw"
                  src={introCameo.image}
                  style={{ objectPosition: introCameo.focalPoint.desktop }}
                />
              </div>
            ) : null}
          </div>
          <div className="intro-main">
            <SectionHeading eyebrow="A point of view" titleId="house-title" title={<>A study in<br />quiet <em>radiance.</em></>} />
          </div>
          <div className="intro-copy-group">
            <p className="intro-copy">Light is never still. It gathers on a surface, follows a line, and changes the way a form is seen. AELORAN considers these small shifts as an invitation to look more closely.</p>
            <p className="intro-signature">The House of Light</p>
          </div>
        </div>
      </section>

      <GenerationEdit />

      <LightIndex studies={lightIndexStudies} />

      <HomeCollectionGateway />

      <section aria-labelledby="maison-title" className="maison-section" id="maison">
        <div className="section-wrap maison-grid">
          <div className="maison-image">
            {maisonStudy ? (
              <Image alt={maisonStudy.alt} fill sizes="(max-width: 767px) 100vw, 54vw" src={maisonStudy.image} style={{ objectPosition: maisonStudy.focalPoint.desktop }} />
            ) : (
              <span aria-hidden="true" className="collection-artwork-placeholder"><small>Craft &amp; Form</small></span>
            )}
          </div>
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

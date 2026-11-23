import Image from "next/image";
import Link from "next/link";
import { CinematicHeroMedia } from "@/components/home/cinematic-hero-media";
import { SectionHeading } from "@/components/home/section-heading";
import { collections } from "@/lib/catalogue";

const expressions = [
  { image: "/media/phase1/expression-one.jpg", alt: "A luminous necklace arranged against a dark, sculptural backdrop", title: "A quiet kind of brilliance", note: "Light / Form", sizes: "(max-width: 767px) 46vw, 32vw" },
  { image: "/media/phase1/expression-two.jpg", alt: "A chain composition resting on a warm-toned surface", title: "Line in movement", note: "Gesture / Detail", sizes: "(max-width: 767px) 46vw, 30vw" },
  { image: "/media/phase1/expression-three.jpg", alt: "A necklace presented on a slate surface in soft light", title: "Colour, held with restraint", note: "Tone / Balance", sizes: "(max-width: 767px) 78vw, 32vw" },
];

function ArrowMark() {
  return <svg aria-hidden="true" fill="none" viewBox="0 0 16 16"><path d="M2.5 8h10M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" /></svg>;
}

export function EditorialHome() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section aria-labelledby="hero-title" className="hero">
        <CinematicHeroMedia />
        <div aria-hidden="true" className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">Atelier Aurelia · The House of Light</p>
          <h1 id="hero-title">Light, held<br /><em>in form.</em></h1>
          <p className="hero-description">An exploration of form, radiance, and the quiet presence of fine jewellery.</p>
          <div className="hero-actions">
            <a className="text-link text-link--light" href="#expressions">Discover selected expressions <ArrowMark /></a>
            <a className="text-link text-link--light" href="#maison">The Maison</a>
          </div>
        </div>
        <p className="hero-index" aria-hidden="true">An editorial study · 01</p>
      </section>

      <section aria-labelledby="house-title" className="house-introduction">
        <div className="section-wrap intro-grid">
          <div className="intro-aside"><span aria-hidden="true" className="section-number">01</span><p>The House of Light</p></div>
          <div>
            <SectionHeading eyebrow="A point of view" titleId="house-title" title={<>A study in<br />quiet <em>radiance.</em></>} />
            <p className="intro-copy">Light is never still. It gathers on a surface, follows a line, and changes the way a form is seen. Atelier Aurelia considers these small shifts as an invitation to look more closely.</p>
            <p className="intro-signature">The House of Light</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="expressions-title" className="expressions" id="expressions">
        <div className="section-wrap">
          <div className="expressions-heading">
            <div><SectionHeading eyebrow="Selected expressions" titleId="expressions-title" title={<>Form in <em>focus.</em></>} /></div>
            <p className="expressions-note">A visual study of line, surface, and the many ways light can be held.</p>
          </div>
          <div className="expression-grid">
            {expressions.map((expression, index) => (
              <article className="expression-card" key={expression.image}>
                <div className="expression-image"><Image alt={expression.alt} fill sizes={expression.sizes} src={expression.image} /></div>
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
            {collections.map((collection, index) => (
              <Link className="collection-path-link" href={`/collections/${collection.slug}`} key={collection.slug}>
                <span>0{index + 1}</span><strong>{collection.label}</strong><span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
          <p className="editorial-note">Editorial paths only. No product listings, prices, stock or specifications are represented.</p>
        </div>
      </section>

      <section aria-labelledby="maison-title" className="maison-section" id="maison">
        <div className="section-wrap maison-grid">
          <div className="maison-image"><Image alt="A light-filled jewellery salon viewed through glass doors" fill sizes="(max-width: 767px) 100vw, 54vw" src="/media/phase1/maison-interior.jpg" /></div>
          <div className="maison-copy">
            <p className="eyebrow">The Maison</p>
            <h2 id="maison-title">A setting for<br /><em>close looking.</em></h2>
            <p>The language of a maison can begin with the smallest decisions: the fall of light, the proportion of a line, the pause between one detail and the next. Here, each composition is an invitation to notice more.</p>
            <a className="text-link text-link--dark" href="#private-salon">Enter the Private Salon <ArrowMark /></a>
          </div>
        </div>
      </section>

      <section aria-labelledby="salon-title" className="salon-section" id="private-salon">
        <div className="section-wrap salon-inner">
          <div aria-hidden="true" className="salon-mark">A</div>
          <div className="salon-copy">
            <p className="eyebrow">Private Salon</p>
            <h2 id="salon-title">A conversation,<br />considered <em>slowly.</em></h2>
            <p>Some pieces ask for a closer view. The Private Salon is a considered space for discovery, reflection, and a personal conversation with the Maison.</p>
            <a className="text-link text-link--light" href="#expressions">Return to selected expressions <ArrowMark /></a>
          </div>
        </div>
      </section>
    </main>
  );
}

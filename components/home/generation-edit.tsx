import Image from "next/image";
import Link from "next/link";
import { getFreeEditorialAsset } from "@/lib/free-editorial-media";

const paths = [
  {
    audience: "Men",
    imageId: "PXE-0102",
    route: "/collections/men",
    descriptor: "Form with a point of view",
    treatment: "generation-card--men",
  },
  {
    audience: "Boys",
    imageId: "PXE-0107",
    route: "/collections/kids",
    descriptor: "A quieter kind of keepsake",
    treatment: "generation-card--boys",
  },
  {
    audience: "Women",
    imageId: "PXE-0101",
    route: "/collections/women",
    descriptor: "Layer, contrast, make it yours",
    treatment: "generation-card--women",
  },
  {
    audience: "Girls",
    imageId: "PXE-0108",
    route: "/collections/kids",
    descriptor: "Small details, considered slowly",
    treatment: "generation-card--girls",
  },
] as const;

function ArrowMark() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 16 16">
      <path d="M2.5 8h10M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" />
    </svg>
  );
}

export function GenerationEdit() {
  return (
    <section aria-labelledby="generation-title" className="generation-edit" id="new-generation">
      <div className="section-wrap">
        <header className="generation-heading">
          <div>
            <p className="eyebrow"><span aria-hidden="true" /> The New Generation</p>
            <h2 id="generation-title">Fine jewellery,<br /><em>your own expression.</em></h2>
          </div>
          <p className="generation-intro">
            A considered edit of contemporary styling, personal expression and individual identity.
            Explore the line, the light and the ways a piece can feel entirely your own.
          </p>
        </header>

        <div className="generation-grid">
          {paths.map((path, index) => {
            const asset = path.imageId ? getFreeEditorialAsset(path.imageId) : undefined;

            return (
              <Link
                className={`generation-card ${path.treatment}`}
                href={path.route}
                key={path.audience}
              >
                <span className="generation-image">
                  {asset ? (
                    <Image
                      alt={asset.alt}
                      fill
                      sizes="(max-width: 767px) 44vw, (max-width: 1100px) 45vw, 23vw"
                      src={asset.image}
                      style={{ objectPosition: asset.focalPoint.desktop }}
                    />
                  ) : (
                    <span aria-hidden="true" className={`collection-artwork-placeholder collection-artwork-placeholder--${path.audience.toLowerCase()}`}>
                      <i />
                      <i />
                      <small>{path.audience}</small>
                    </span>
                  )}
                  <span aria-hidden="true" className="generation-image-index">0{index + 1}</span>
                </span>
                <span className="generation-card-copy">
                  <span className="generation-card-title">{path.audience}</span>
                  <span className="generation-card-descriptor">{path.descriptor}</span>
                  <span aria-hidden="true" className="generation-card-arrow"><ArrowMark /></span>
                </span>
              </Link>
            );
          })}
        </div>

        <div className="generation-footnote">
          <p>Editorial imagery only. These audience labels are navigation paths, not verified product ranges.</p>
          <p>Boys and Girls lead to the existing Kids collection. No child-specific products, age suitability, safety, availability or recommendations are verified; purchases and product review are for adults or guardians.</p>
        </div>
      </div>
    </section>
  );
}

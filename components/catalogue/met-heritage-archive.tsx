import Image from "next/image";
import { metHeritageObjects } from "@/lib/met-heritage";

export function MetHeritageArchive() {
  return (
    <section aria-labelledby="met-archive-title" className="met-archive">
      <div className="met-archive-inner">
        <div className="met-archive-heading">
          <div>
            <p className="met-archive-eyebrow">A historical reference archive</p>
            <h2 id="met-archive-title">Forms kept <em>in time.</em></h2>
          </div>
          <p className="met-archive-intro">
            Seventeen objects from The Metropolitan Museum of Art’s Open Access collection offer a historical study of jewellery form, surface and ornament. They are archival references, not current Atelier Aurelia creations.
          </p>
        </div>

        <div className="met-archive-grid">
          {metHeritageObjects.map((object) => (
            <article className="met-archive-card" key={object.id}>
              <a className="met-archive-image" href={object.objectURL} rel="noreferrer" target="_blank" aria-label={`Open The Met record for ${object.title}`}>
                <Image alt={object.alt} fill sizes="(max-width: 767px) 92vw, (max-width: 1199px) 45vw, 30vw" src={object.image} />
              </a>
              <div className="met-archive-caption">
                <div>
                  <h3>{object.title}</h3>
                  <p>{[object.objectDate || "Date not recorded", object.culture, object.medium].filter(Boolean).join(" · ")}</p>
                </div>
                <a className="met-archive-record" href={object.objectURL} rel="noreferrer" target="_blank">Met record<span aria-hidden="true">↗</span></a>
              </div>
            </article>
          ))}
        </div>

        <p className="met-archive-note">
          Object titles, dates, culture and material follow the museum’s catalogue records. Each image is identified as Open Access in its source record. Historical objects shown here are not product listings and do not establish modern product materials, provenance or availability.
        </p>
        <p className="met-archive-credit">Images: The Metropolitan Museum of Art Open Access · CC0 · collection records linked with each object</p>
      </div>
    </section>
  );
}

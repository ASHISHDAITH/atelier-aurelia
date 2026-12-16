import Image from "next/image";
import { getVideo } from "@/lib/media-manifest";

const posterSizes = "(max-width: 767px) 88vw, (max-width: 1199px) 46vw, 40vw";
const CLEARED_VIDEO_IDS = new Set<string>([]);

export function EditorialFilms({ ids, collectionSlug }: { ids: string[]; collectionSlug: string }) {
  const films = ids.filter((id) => CLEARED_VIDEO_IDS.has(id)).map(getVideo).filter((film) => film !== undefined);
  if (!films.length) return null;

  return (
    <section aria-labelledby="films-title" className={`film-section film-section--${collectionSlug}`}>
      <div className="section-wrap">
        <div className="catalogue-section-heading film-heading">
          <div><p className="eyebrow">In motion</p><h2 className="section-title" id="films-title">A story in <em>light.</em></h2></div>
          <p className="catalogue-section-intro">Films are user initiated and load only when requested.</p>
        </div>
        {collectionSlug === "gifts" ? <ol className="gift-sequence" aria-label="Gift presentation sequence">
          <li><span>01</span><p>Gift stills</p><small>An illustrative packaging reference</small></li>
          <li><span>02</span><p>Prepared with care</p><small>Necklace placed in an open box</small></li>
          <li><span>03</span><p>Final presentation</p><small>Ribboned packaging; no service promise</small></li>
        </ol> : null}
        <div className="film-grid">
          {films.map((film) => (
            <article className="film-card" key={film.id}>
              <div className="film-frame">
                <Image alt="" fill sizes={posterSizes} src={film.poster} />
                <video aria-label={`${film.id} editorial film`} controls playsInline preload="none">
                  <source src={film.src} type="video/mp4" />
                  Your browser does not support embedded video.
                </video>
              </div>
              <div className="film-caption"><p className="catalogue-card-id">{film.id} · {film.placement}</p><p>{film.note}</p></div>
            </article>
          ))}
        </div>
        <p className="catalogue-disclaimer">All recovered media remains under review for source, rights and product facts. Video may include an audio track.</p>
      </div>
    </section>
  );
}

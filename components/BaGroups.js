import Reveal from "@/components/Reveal";
import BeforeAfter from "@/components/BeforeAfter";

// Un chantier : titre, lieu, texte, puis les curseurs avant/après en grand et, en petit,
// « Le chantier en photos ». Données : BA_GROUPS / BA_SERVICE (tools/_realisations.mjs).
//
// Mise en page sur 12 colonnes (classes .ba12 / .ba-span-* dans globals.css) :
//  - un seul curseur      → curseur sur 8 colonnes, photos à côté sur 4 (2 par ligne) ;
//  - cols: 3              → curseurs sur 4 colonnes, photos à côté sur 4 ;
//  - nombre impair        → 2 curseurs par ligne, les photos (4 au plus) ou le texte à côté du dernier ;
//  - sinon                → 2 curseurs par ligne, photos en bande de 6 dessous.
export function BaGroup({ g, lang, aa, ui }) {
  const n = g.sliders.length;
  const photos = g.photos || [];
  const hasMedia = photos.length > 0 || !!g.video;
  const feature = n === 1;
  const three = g.cols === 3;
  const odd = !feature && !three && n % 2 === 1;
  const sideMedia = hasMedia && (feature || three || (odd && photos.length <= 4));
  const sideText = odd && !hasMedia && !!g.text;
  const span = feature ? 8 : three ? 4 : 6;
  const tags = (s) => ({ ...aa, before: s.tagB ? s.tagB[lang] : s.during ? ui.during : aa.before, after: s.tagA ? s.tagA[lang] : aa.after });
  const thumbRatio = g.thumbRatio || "4/5";

  const media = hasMedia && (
    <>
      <p className="ba-label">{g.video ? ui.photosVideo : ui.photos}</p>
      {photos.map((p) => (
        <figure key={p.img}>
          <img src={p.img} alt={`${g.title[lang]} — ${p.cap[lang]}`} loading="lazy" style={{ aspectRatio: thumbRatio }} />
          <figcaption>{p.cap[lang]}</figcaption>
        </figure>
      ))}
      {g.video && (
        <figure>
          <video src={g.video.src} poster={g.video.poster} controls preload="none" playsInline muted style={{ aspectRatio: thumbRatio }} />
          <figcaption>{g.video.cap[lang]}</figcaption>
        </figure>
      )}
    </>
  );

  return (
    <article className="ba-group">
      <Reveal as="header" className="ba-head">
        <h3>{g.title[lang]}</h3>
        {g.place && <p className="ba-place">{g.place[lang]}</p>}
        {g.text && !sideText && <p className="ba-text">{g.text[lang]}</p>}
      </Reveal>
      <div className="ba12">
        {g.sliders.map((s) => (
          <Reveal key={s.id} className={`ba-cell ba-span-${span}`}>
            <BeforeAfter before={s.before} after={s.after} labels={tags(s)} view={s.view[lang]} ratio={s.ratio || g.ratio} />
          </Reveal>
        ))}
        {sideMedia && <Reveal className={`ba-cell ba-span-${feature || three ? 4 : 6} ba-media ba-media-2`}>{media}</Reveal>}
        {hasMedia && !sideMedia && <Reveal className="ba-cell ba-span-12 ba-media ba-media-6">{media}</Reveal>}
        {sideText && <Reveal as="p" className="ba-cell ba-span-6 ba-sidetext">{g.text[lang]}</Reveal>}
      </div>
    </article>
  );
}

export default function BaGroups({ groups, lang, aa, ui }) {
  return (
    <div className="ba-wrap">
      {groups.map((g) => <BaGroup key={g.id} g={g} lang={lang} aa={aa} ui={ui} />)}
    </div>
  );
}

// Photos d'autres chantiers du même métier, sous les blocs avant/après d'une page de service.
export function BaOthers({ title, items, lang }) {
  return (
    <Reveal className="ba-others">
      <h3>{title}</h3>
      <div className="ba-others-grid">
        {items.map((o) => (
          <figure key={o.img}>
            <div className="hover-zoom">
              <img src={o.img} alt={o.cap[lang]} loading="lazy" style={o.pos ? { objectPosition: o.pos } : undefined} />
            </div>
            <figcaption>{o.cap[lang]}</figcaption>
          </figure>
        ))}
      </div>
    </Reveal>
  );
}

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
// Un « curseur » peut être une photo fixe ({ img }) ou une vidéo ({ video, poster }) au lieu de { before, after } :
// même place, sans poignée.
// `span` sur un curseur (4, 6, 8) : sa largeur en colonnes, pour mettre un curseur large à côté d'un curseur en hauteur.
// `media` : bande de 6 sous les curseurs, photos et vidéos mêlées dans l'ordre donné, toutes au format `mediaRatio`.

// Vignette : photo, ou vidéo ({ video, poster }) avec ses commandes — rien ne se lance tout seul.
function Tile({ m, title, ratio, lang }) {
  return (
    <figure>
      {m.video ? (
        <video src={m.video} poster={m.poster} controls preload="none" playsInline muted style={{ aspectRatio: ratio }} />
      ) : (
        <img src={m.img} alt={`${title} — ${m.cap[lang]}`} loading="lazy" style={{ aspectRatio: ratio }} />
      )}
      <figcaption>{m.cap[lang]}</figcaption>
    </figure>
  );
}

export function BaGroup({ g, lang, aa, ui }) {
  const n = g.sliders.length;
  const photos = g.photos || [];
  const strip = g.media || [];
  const title = g.title[lang];
  const hasMedia = photos.length > 0 || !!g.video;
  const feature = n === 1;
  const three = g.cols === 3;
  const odd = !feature && !three && n % 2 === 1;
  const sideMedia = hasMedia && (feature || three || (odd && photos.length <= 4));
  const sideText = odd && !sideMedia && !!g.text;
  const span = feature ? 8 : three ? 4 : 6;
  const tags = (s) => ({ ...aa, before: s.tagB ? s.tagB[lang] : s.during ? ui.during : aa.before, after: s.tagA ? s.tagA[lang] : aa.after });
  const thumbRatio = g.thumbRatio || "4/5";

  const media = hasMedia && (
    <>
      <p className="ba-label">{g.video ? ui.photosVideo : ui.photos}</p>
      {photos.map((p) => <Tile key={p.img} m={p} title={title} ratio={thumbRatio} lang={lang} />)}
      {g.video && <Tile m={{ video: g.video.src, poster: g.video.poster, cap: g.video.cap }} title={title} ratio={thumbRatio} lang={lang} />}
    </>
  );

  return (
    <article className="ba-group">
      <Reveal as="header" className="ba-head">
        <h3>{title}</h3>
        {g.place && <p className="ba-place">{g.place[lang]}</p>}
        {g.text && !sideText && <p className="ba-text">{g.text[lang]}</p>}
      </Reveal>
      <div className="ba12">
        {g.sliders.map((s) => (
          <Reveal key={s.id} className={`ba-cell ba-span-${s.span || span}`}>
            {s.video ? (
              <figure className="ba-still">
                <video src={s.video} poster={s.poster} controls preload="none" playsInline muted style={{ aspectRatio: s.ratio || g.ratio }} />
                <figcaption>{s.view[lang]}</figcaption>
              </figure>
            ) : s.img ? (
              <figure className="ba-still">
                <img src={s.img} alt={`${title} — ${s.view[lang]}`} loading="lazy" style={{ aspectRatio: s.ratio || g.ratio }} />
                <figcaption>{s.view[lang]}</figcaption>
              </figure>
            ) : (
              <BeforeAfter before={s.before} after={s.after} labels={tags(s)} view={s.view[lang]} ratio={s.ratio || g.ratio} />
            )}
          </Reveal>
        ))}
        {sideMedia && <Reveal className={`ba-cell ba-span-${feature || three ? 4 : 6} ba-media ba-media-2`}>{media}</Reveal>}
        {hasMedia && !sideMedia && <Reveal className="ba-cell ba-span-12 ba-media ba-media-6">{media}</Reveal>}
        {sideText && <Reveal as="p" className="ba-cell ba-span-6 ba-sidetext">{g.text[lang]}</Reveal>}
        {strip.length > 0 && (
          <Reveal className="ba-cell ba-span-12 ba-media ba-media-6">
            <p className="ba-label">{strip.some((m) => m.video) ? ui.photosVideo : ui.photos}</p>
            {strip.map((m) => <Tile key={m.video || m.img} m={m} title={title} ratio={g.mediaRatio || thumbRatio} lang={lang} />)}
          </Reveal>
        )}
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
// 5, 8, 11… photos : les deux premières passent en grand (.ba-others-lead2), pour ne pas laisser de case vide.
export function BaOthers({ title, items, lang }) {
  const lead2 = items.length > 2 && items.length % 3 === 2;
  return (
    <Reveal className="ba-others">
      <h3>{title}</h3>
      <div className={`ba-others-grid${lead2 ? " ba-others-lead2" : ""}`}>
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

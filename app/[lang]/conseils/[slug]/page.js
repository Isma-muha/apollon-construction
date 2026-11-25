import Link from "next/link";
import { notFound } from "next/navigation";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { Faq, Pic, PhoneButtons } from "@/components/Blocks";
import { T, GUIDES, GUIDES_UI, SERVICES, LANGS, SITE_URL } from "@/lib/site-data";
import { pageMetadata, faqSchema, breadcrumbSchema } from "@/lib/seo";

const SERIF = "'Libre Caslon Text',serif";
const DATE_LOCALE = { fr: "fr-BE", nl: "nl-BE", en: "en-GB" };

export function generateStaticParams() {
  return LANGS.flatMap((lang) => GUIDES.map((g) => ({ lang, slug: g.slug })));
}
export function generateMetadata({ params }) {
  const g = GUIDES.find((x) => x.slug === params.slug);
  if (!g) return {};
  const c = g[params.lang];
  const meta = pageMetadata({ lang: params.lang, path: `/conseils/${g.slug}`, title: c.seoTitle, description: c.seoDesc, image: g.img });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: g.date, modifiedTime: g.date } };
}

export default function GuidePage({ params }) {
  const { lang, slug } = params;
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) notFound();
  const t = T[lang];
  const u = GUIDES_UI[lang];
  const c = g[lang];
  const url = `${SITE_URL}/${lang}/conseils/${g.slug}`;
  const date = new Intl.DateTimeFormat(DATE_LOCALE[lang], { dateStyle: "long" }).format(new Date(g.date));
  const related = g.related.map((id) => SERVICES.find((s) => s.id === id)).filter(Boolean);
  const others = GUIDES.filter((x) => x.slug !== g.slug);

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.title,
    description: c.seoDesc,
    image: [`${SITE_URL}${g.img}`],
    datePublished: g.date,
    dateModified: g.date,
    inLanguage: lang,
    mainEntityOfPage: url,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` }
  };

  return (
    <div className="pg pg-light">
      <JsonLd data={[article, faqSchema(c.faq), breadcrumbSchema([{ name: t.nav.home, url: `${SITE_URL}/${lang}` }, { name: u.nav, url: `${SITE_URL}/${lang}/conseils` }, { name: c.card, url }])]} />
      <SiteNav lang={lang} active="guides" onDark={false} />
      <main>
        <article>
          <header style={{ padding: "170px 4vw 48px", maxWidth: 1100 }}>
            <nav aria-label="breadcrumb" style={{ fontSize: 13, color: "#6b6457", marginBottom: 22 }}>
              <Link href={`/${lang}`} style={{ color: "#6b6457" }}>{t.nav.home}</Link>
              <span aria-hidden="true"> / </span>
              <Link href={`/${lang}/conseils`} style={{ color: "#6b6457" }}>{u.nav}</Link>
            </nav>
            <span className="kicker" style={{ color: "#11642e" }}>{u.kicker}</span>
            <h1 style={{ fontFamily: SERIF, fontWeight: 400, fontSize: "clamp(36px,5vw,78px)", lineHeight: 1.02, margin: "18px 0 28px", letterSpacing: "-0.02em", maxWidth: "22ch" }}>{c.title}</h1>
            <p style={{ fontFamily: SERIF, fontSize: "clamp(19px,1.7vw,24px)", lineHeight: 1.5, color: "#3a362f", margin: "0 0 22px", maxWidth: "60ch" }}>{c.lead}</p>
            <p style={{ margin: 0, fontSize: 13, color: "#6b6457" }}>
              {u.updated} <time dateTime={g.date}>{date}</time> · Apollon Construction
            </p>
          </header>

          <figure style={{ margin: "0 4vw", aspectRatio: "16/8", overflow: "hidden", background: "#141512" }}>
            <Pic src={g.img} alt={c.title} />
          </figure>

          <div className="guide-body" style={{ padding: "72px 4vw 40px", display: "grid", gap: 48, maxWidth: 820 }}>
            {c.sections.map((s, i) => (
              <section key={i}>
                <h2 style={{ fontFamily: SERIF, fontWeight: 400, fontSize: "clamp(26px,2.6vw,38px)", lineHeight: 1.1, margin: "0 0 18px", letterSpacing: "-0.01em" }}>{s.h2}</h2>
                {(s.p || []).map((p, k) => <p key={k} style={{ margin: "0 0 16px", color: "#3a362f", fontSize: 17, lineHeight: 1.75 }}>{p}</p>)}
                {s.list && (
                  <ul style={{ margin: "4px 0 0", paddingLeft: 22, display: "grid", gap: 12 }}>
                    {s.list.map((li, k) => <li key={k} style={{ color: "#3a362f", fontSize: 17, lineHeight: 1.7 }}>{li}</li>)}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {g.gallery.length > 0 && (
            <div className="flush" style={{ display: "grid", gridTemplateColumns: `repeat(auto-fit,minmax(260px,1fr))`, gap: 2, margin: "24px 0 0" }}>
              {g.gallery.map((img, i) => (
                <figure key={i} style={{ margin: 0, aspectRatio: "4/3", overflow: "hidden", background: "#141512" }}>
                  <Pic src={img} alt={`${c.card} — ${i + 1}`} />
                </figure>
              ))}
            </div>
          )}

          <section style={{ padding: "96px 4vw" }}>
            <Faq items={c.faq} title={u.faqTitle} />
          </section>

          <section style={{ padding: "0 4vw 72px", maxWidth: 820 }}>
            <div className="kicker" style={{ color: "#11642e", fontSize: 11, marginBottom: 12 }}>{u.sources}</div>
            <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 8, fontSize: 14 }}>
              {c.sources.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noopener" style={{ color: "#11642e", textDecoration: "underline", textUnderlineOffset: 3 }}>{s.label}</a></li>
              ))}
            </ul>
          </section>
        </article>

        <section style={{ padding: "72px 4vw", borderTop: "1px solid #0e0f0d", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 48 }}>
          <div>
            <div className="kicker" style={{ color: "#11642e", marginBottom: 18 }}>{u.related}</div>
            <div style={{ display: "grid", gap: 14 }}>
              {related.map((s) => (
                <Link key={s.id} href={`/${lang}/services/${s.id}`} className="link-editorial" style={{ fontSize: "clamp(20px,1.8vw,26px)", color: "#0e0f0d", justifySelf: "start" }}>{s.name[lang]} →</Link>
              ))}
            </div>
          </div>
          <div>
            <div className="kicker" style={{ color: "#11642e", marginBottom: 18 }}>{u.others}</div>
            <div style={{ display: "grid", gap: 14 }}>
              {others.map((o) => (
                <Link key={o.slug} href={`/${lang}/conseils/${o.slug}`} className="link-editorial" style={{ fontSize: "clamp(20px,1.8vw,26px)", color: "#0e0f0d", justifySelf: "start" }}>{o[lang].card} →</Link>
              ))}
              <Link href={`/${lang}/primes`} className="link-editorial" style={{ fontSize: "clamp(20px,1.8vw,26px)", color: "#0e0f0d", justifySelf: "start" }}>{t.nav.primes} →</Link>
            </div>
          </div>
        </section>

        <section className="grid-2" style={{ background: "#11642e", color: "#fff", padding: "100px 4vw", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 40, alignItems: "center" }}>
          <Reveal>
            <h2 style={{ fontFamily: SERIF, fontWeight: 400, fontSize: "clamp(34px,4.4vw,72px)", lineHeight: 1, margin: "0 0 18px" }}>{u.ctaTitle}</h2>
            <p style={{ margin: 0, color: "#c8ead0", fontSize: 16, lineHeight: 1.7, maxWidth: "46ch" }}>{u.ctaText}</p>
          </Reveal>
          <Reveal style={{ display: "flex", justifyContent: "flex-end", gap: 12, flexWrap: "wrap" }}>
            <Link href={`/${lang}/contact?service=${g.related[0]}`} className="btn btn-dark">{t.nav.cta} →</Link>
            <PhoneButtons lang={lang} />
          </Reveal>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}

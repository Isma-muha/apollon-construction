import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { Pic, PhoneButtons } from "@/components/Blocks";
import { T, GUIDES, GUIDES_UI, LANGS, SITE_URL } from "@/lib/site-data";
import { pageMetadata, breadcrumbSchema } from "@/lib/seo";

const SERIF = "'Libre Caslon Text',serif";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}
export function generateMetadata({ params }) {
  const u = GUIDES_UI[params.lang];
  return pageMetadata({ lang: params.lang, path: "/conseils", title: u.seoTitle, description: u.seoDesc, image: GUIDES[0].img });
}

export default function GuidesIndex({ params }) {
  const { lang } = params;
  const t = T[lang];
  const u = GUIDES_UI[lang];
  const url = `${SITE_URL}/${lang}/conseils`;

  return (
    <div className="pg pg-light">
      <JsonLd
        data={[
          breadcrumbSchema([{ name: t.nav.home, url: `${SITE_URL}/${lang}` }, { name: u.nav, url }]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: u.seoTitle,
            description: u.seoDesc,
            url,
            inLanguage: lang,
            publisher: { "@id": `${SITE_URL}/#organization` },
            hasPart: GUIDES.map((g) => ({ "@type": "Article", headline: g[lang].title, url: `${url}/${g.slug}` }))
          }
        ]}
      />
      <SiteNav lang={lang} active="guides" onDark={false} />
      <main>
        <header style={{ padding: "170px 4vw 48px" }}>
          <span className="kicker" style={{ color: "#11642e" }}>{u.kicker}</span>
          <h1 style={{ fontFamily: SERIF, fontWeight: 400, fontSize: "clamp(44px,7vw,120px)", lineHeight: 0.95, margin: "20px 0 32px", letterSpacing: "-0.02em", maxWidth: "16ch" }}>{u.title}</h1>
          <div style={{ borderBottom: "1px solid #0e0f0d", paddingBottom: 28 }}>
            <p style={{ maxWidth: "60ch", fontSize: 17, lineHeight: 1.65, color: "#5a5449", margin: 0 }}>{u.intro}</p>
          </div>
        </header>

        <section className="no-pt" style={{ padding: "40px 4vw 120px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 32 }}>
            {GUIDES.map((g) => {
              const c = g[lang];
              return (
                <Reveal key={g.slug} as="article" style={{ display: "grid", gap: 16, alignContent: "start" }}>
                  <Link href={`/${lang}/conseils/${g.slug}`} style={{ display: "block", aspectRatio: "4/3", overflow: "hidden", background: "#141512" }} className="hover-zoom" aria-hidden="true" tabIndex={-1}>
                    <Pic src={g.img} alt="" />
                  </Link>
                  <h2 style={{ fontFamily: SERIF, fontWeight: 400, fontSize: "clamp(24px,2.2vw,32px)", lineHeight: 1.12, margin: 0 }}>
                    <Link href={`/${lang}/conseils/${g.slug}`} style={{ color: "#0e0f0d" }}>{c.title}</Link>
                  </h2>
                  <p style={{ margin: 0, color: "#5a5449", fontSize: 15, lineHeight: 1.7 }}>{c.seoDesc}</p>
                  <Link href={`/${lang}/conseils/${g.slug}`} style={{ color: "#11642e", fontWeight: 600, fontSize: 14 }}>{u.read}</Link>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="grid-2" style={{ background: "#11642e", color: "#fff", padding: "100px 4vw", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 40, alignItems: "center" }}>
          <Reveal>
            <h2 style={{ fontFamily: SERIF, fontWeight: 400, fontSize: "clamp(34px,4.4vw,72px)", lineHeight: 1, margin: "0 0 18px" }}>{u.ctaTitle}</h2>
            <p style={{ margin: 0, color: "#c8ead0", fontSize: 16, lineHeight: 1.7, maxWidth: "46ch" }}>{u.ctaText}</p>
          </Reveal>
          <Reveal style={{ display: "flex", justifyContent: "flex-end", gap: 12, flexWrap: "wrap" }}>
            <Link href={`/${lang}/contact`} className="btn btn-dark">{t.nav.cta} →</Link>
            <PhoneButtons lang={lang} />
          </Reveal>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}

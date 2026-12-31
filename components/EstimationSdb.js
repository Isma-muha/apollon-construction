"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PRIX, TXT, budgetsDe, estimer, euros, mesurer, prixOption, supplementGamme } from "@/lib/estimation-sdb";

const VIDE = { taille: null, long: "", larg: "", gamme: null, douche: null, wc: null, options: [], tva: 6 };

function Plan({ r, etat, lang, alt }) {
  const { l, p, e } = r.plan;
  const W = 300, H = 236, x0 = (W - l * e) / 2 + 10, y0 = (H - p * e) / 2 - 10;
  const X = (m) => x0 + m * e, Y = (m) => y0 + m * e, L = (m) => m * e;
  const trait = { fill: "#fbf8f1", stroke: "#0e0f0d", strokeWidth: 1.5 };
  const metres = (n) => (lang === "en" ? n.toFixed(2) : n.toFixed(2).replace(".", ",")) + "\u00a0m";
  const d = etat.douche || "receveur";
  const dl = r.estWC ? 0 : d === "baignoire" ? 0.75 : 0.9;
  const dh = d === "baignoire" ? Math.min(1.7, p) : p >= 2 ? 1.2 : 0.9;
  const lav = l >= 2.8 ? 0.9 : 0.6;
  const lx = dl + (l - dl - lav) / 2;
  const wc = r.estWC || etat.wc === "remplacer" || etat.wc === "creer";
  const tirets = etat.wc === "creer" && !r.estWC ? "4 3" : undefined;
  const yc = r.estWC ? p / 2 : p < 1.2 ? p - 0.3 : p - 0.45;
  const px = !r.estWC && dh > p - 0.6 ? dl + 0.15 : 0.2, pl = r.estWC ? 0.7 : 0.8;
  const cote = { fill: "none", stroke: "#6b6457" }, txt = { fontSize: 12, fill: "#6b6457", textAnchor: "middle" };
  const yb = Y(p) + 20, xg = x0 - 20;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={alt}>
      <rect x={X(0)} y={Y(0)} width={L(l)} height={L(p)} fill="#fff" />
      {r.estWC && <rect x={X(0.15)} y={Y(0)} width={L(0.36)} height={L(0.26)} rx="3" {...trait} />}
      {!r.estWC && d === "baignoire" && <><rect x={X(0)} y={Y(0)} width={L(dl)} height={L(dh)} rx="5" {...trait} /><rect x={X(0.09)} y={Y(0.09)} width={L(dl - 0.18)} height={L(dh - 0.18)} rx={L(0.2)} fill="#fff" stroke="#0e0f0d" /></>}
      {!r.estWC && d === "receveur" && <><rect x={X(0)} y={Y(0)} width={L(dl)} height={L(dh)} {...trait} /><path d={`M${X(0)} ${Y(0)}L${X(dl)} ${Y(dh)}M${X(dl)} ${Y(0)}L${X(0)} ${Y(dh)}`} stroke="#8f887a" /></>}
      {!r.estWC && d === "italienne" && <rect x={X(0)} y={Y(0)} width={L(dl)} height={L(dh)} fill="#ece5d6" stroke="#0e0f0d" strokeDasharray="5 4" />}
      {!r.estWC && <><rect x={X(lx)} y={Y(0)} width={L(lav)} height={L(0.45)} rx="3" {...trait} /><ellipse cx={X(lx + lav / 2)} cy={Y(0.25)} rx={L(0.2)} ry={L(0.13)} fill="#fff" stroke="#0e0f0d" /></>}
      {wc && <><rect x={X(l - 0.2)} y={Y(yc - 0.21)} width={L(0.2)} height={L(0.42)} rx="2" {...trait} strokeDasharray={tirets} /><ellipse cx={X(l - 0.46)} cy={Y(yc)} rx={L(0.26)} ry={L(0.19)} {...trait} strokeDasharray={tirets} /></>}
      <rect x={X(0)} y={Y(0)} width={L(l)} height={L(p)} fill="none" stroke="#0e0f0d" strokeWidth="6" />
      <line x1={X(px)} x2={X(px + pl)} y1={Y(p)} y2={Y(p)} stroke="#fbf8f1" strokeWidth="8" />
      <path d={`M${X(0)} ${yb}H${X(l)}M${X(0)} ${yb - 4}v8M${X(l)} ${yb - 4}v8M${xg} ${Y(0)}V${Y(p)}M${xg - 4} ${Y(0)}h8M${xg - 4} ${Y(p)}h8`} {...cote} />
      <text x={X(l / 2)} y={yb + 15} {...txt}>{metres(l)}</text>
      <text transform={`translate(${xg - 7} ${Y(p / 2)}) rotate(-90)`} {...txt}>{metres(p)}</text>
    </svg>
  );
}

function Choix({ on, titre, sous, prix, texte, onClick }) {
  return (
    <button type="button" className="est-opt" aria-pressed={on} onClick={onClick}>
      <span className="est-t"><b>{titre}</b>{sous && <small>{sous}</small>}</span>
      <span className={texte ? "est-p est-p-txt" : "est-p"}>{prix}</span>
    </button>
  );
}

export default function EstimationSdb({ lang }) {
  const t = TXT[lang];
  const [etat, setEtat] = useState(VIDE);
  const [vue, setVue] = useState("taille");
  const carte = useRef(null), titre = useRef(null), bouge = useRef(false);
  const eur = (n) => euros(n, lang);
  const surface = (x) => `${t.jusqua} ${lang === "en" ? x.m2 : String(x.m2).replace(".", ",")} m²`;

  const nombre = (x) => (lang === "en" ? String(x) : String(x).replace(".", ","));
  const piece = (m) => `${nombre(m.l)} × ${nombre(m.p)} m (${nombre(m.m2)} m²)`;
  const fourchette = (a, b) => `${t.res.entre} ${eur(a)} ${t.res.et} ${eur(b)}`;
  const mesure = mesurer(etat.long, etat.larg);

  const etapesDe = (taille) => (taille === "wc" ? ["taille", "gamme", "options"] : ["taille", "gamme", "douche", "wc", "options"]);
  const etapes = etapesDe(etat.taille);
  const n = etapes.indexOf(vue);
  const fini = vue === "res";
  const r = estimer(etat);

  useEffect(() => {
    if (!bouge.current) return;
    bouge.current = false;
    if (titre.current) titre.current.focus({ preventScroll: true });
    if (carte.current && carte.current.getBoundingClientRect().top < 70) carte.current.scrollIntoView({ block: "start" });
  }, [vue]);

  const aller = (v) => { bouge.current = true; setVue(v); };
  const choisir = (cle, v) => {
    const suivant = { ...etat, [cle]: v };
    if (cle === "taille" && v !== "mesure") { suivant.long = ""; suivant.larg = ""; }
    if (cle === "taille" && v === "wc") { suivant.douche = null; suivant.wc = null; suivant.options = etat.options.filter((o) => o !== "deplace"); }
    setEtat(suivant);
    const liste = etapesDe(suivant.taille);
    aller(liste[liste.indexOf(cle) + 1]);
  };
  const saisir = (cle, v) => {
    const suivant = { ...etat, [cle]: v };
    const m = mesurer(suivant.long, suivant.larg);
    suivant.taille = m && !m.erreur && !m.visite ? "mesure" : null;
    setEtat(suivant);
  };
  const basculer = (o) => setEtat({ ...etat, options: etat.options.includes(o) ? etat.options.filter((x) => x !== o) : [...etat.options, o] });

  const nomLigne = (l) => {
    if (l.type === "base") return r.mesure ? `${t.taille.mesure} ${piece(r.mesure)}, ${t.gamme.noms[0]}` : `${t.taille[etat.taille]}, ${surface(PRIX.tailles[r.i])}, ${t.gamme.noms[0]}`;
    if (l.type === "gamme") return `${t.gamme.passage} ${t.gamme.noms[r.g]}`;
    if (l.type === "douche") return t.douche[etat.douche][0];
    if (l.type === "wc") return t.wc.ligne;
    return t.options[l.id];
  };
  const resume = () => [
    t.resume,
    ...r.lignes.map((l) => `- ${nomLigne(l)} : ${eur(l.montant)}`),
    ...(!r.estWC && etat.douche === "receveur" ? [`- ${t.douche.receveur[0]}`] : []),
    ...(!r.estWC && etat.wc === "creer" ? [`- ${t.wc.creer[1]} : ${t.wc.visite}`] : []),
    `${t.res.titre} : ${fourchette(r.ht, r.htMax)} ${t.ht}`,
    `${t.res.tva} ${etat.tva} % : ${fourchette(r.ttc, r.ttcMax)} ${t.res.ttc}`
  ].join("\n").replace(/\u00a0/g, " ");
  // Repris dans le message du formulaire de contact (components/ContactForm.js).
  const garder = (texte) => { try { sessionStorage.setItem("ac_estimation", texte); } catch (e) {} };

  const compris = r && fini ? [
    ...t.inclus, r.estWC ? t.murWC : t.mur, t.peinture,
    ...(r.estWC ? [t.wcNeuf] : [t.douche[etat.douche || "receveur"][0]]),
    ...(!r.estWC && etat.wc === "remplacer" ? [t.wcNeuf] : []),
    ...r.options.map((o) => t.options[o])
  ] : [];

  return (
    <section id="prix" className="est">
      <div className="est-in">
        <div className="est-tete">
          <span className="kicker">{t.kicker}</span>
          <h2>{t.titre}</h2>
          <p>{t.chapo}</p>
        </div>
        <div className="est-grille">
          <div className="est-carte" ref={carte}>
            {!fini && (
              <>
                <div className="est-av">
                  {n > 0 && <button type="button" className="est-lien" onClick={() => aller(etapes[n - 1])}>{t.retour}</button>}
                  <div className="est-pas" aria-hidden="true">{etapes.map((x, k) => <i key={x} className={k <= n ? "on" : ""} />)}</div>
                  <span>{t.question} {n + 1} {t.sur} {etapes.length}</span>
                </div>
                <h3 ref={titre} tabIndex={-1}>{t[vue].q}</h3>
                {t[vue].aide && <p className="est-aide">{t[vue].aide}</p>}
                {vue === "taille" && (
                  <form className="est-mesure" onSubmit={(ev) => { ev.preventDefault(); if (etat.taille === "mesure") choisir("taille", "mesure"); }}>
                    {["long", "larg"].map((cle, k) => (
                      <label key={cle}>
                        <span>{t.taille[cle]}</span>
                        <span className="est-champ"><input type="text" inputMode="decimal" autoComplete="off" maxLength={7} placeholder={t.taille.ex[k]} value={etat[cle]} onChange={(ev) => saisir(cle, ev.target.value)} aria-describedby="est-mesure-info" /><i aria-hidden="true">m</i></span>
                      </label>
                    ))}
                    {!(mesure && mesure.visite) && <button type="submit" className="btn btn-green" disabled={etat.taille !== "mesure"}>{t.taille.continuer}</button>}
                    <p id="est-mesure-info" className="est-info" aria-live="polite">
                      {mesure && (mesure.erreur ? t.taille.erreur : mesure.visite ? <><b>{piece(mesure)}</b> {t.taille.grand}</> : r && r.mesure && <><b>{piece(mesure)}</b> {t.des} {eur(r.ht)} {t.ht}</>)}
                    </p>
                    {mesure && mesure.visite && <Link href={`/${lang}/contact?service=salle-de-bain`} className="btn btn-green" onClick={() => garder(`${t.resume}\n- ${t.taille.mesure} ${piece(mesure)}\n- ${t.wc.visite}`)}>{t.res.demander}</Link>}
                  </form>
                )}
                {vue === "taille" && <p className="est-aide est-ou">{t.taille.ou}</p>}
                <div className={vue === "options" ? "est-choix est-deux" : "est-choix"}>
                  {vue === "taille" && PRIX.tailles.map((x) => <Choix key={x.id} on={etat.taille === x.id} titre={t.taille[x.id]} sous={surface(x)} prix={`${t.des} ${eur(x.base)}`} onClick={() => choisir("taille", x.id)} />)}
                  {vue === "gamme" && PRIX.gammes.map((x, g) => <Choix key={x.id} on={etat.gamme === g} titre={t.gamme.noms[g]} sous={`${t.gamme.desc[g]} ${t.gamme.carrelage} ${eur(x.carrelage)}/m².`} prix={g ? `+ ${eur(supplementGamme(r.i, g))}` : t.comprise} texte={!g} onClick={() => choisir("gamme", g)} />)}
                  {vue === "douche" && Object.entries(PRIX.douche).map(([id, v]) => <Choix key={id} on={etat.douche === id} titre={t.douche[id][0]} sous={t.douche[id][1]} prix={v ? `+ ${eur(v)}` : t.comprise} texte={!v} onClick={() => choisir("douche", id)} />)}
                  {vue === "wc" && Object.entries(PRIX.wc).map(([id, v]) => <Choix key={id} on={etat.wc === id} titre={t.wc[id][0]} sous={t.wc[id][1]} prix={v ? `+ ${eur(v)}` : id === "creer" ? t.wc.visite : t.wc.rien} texte={!v} onClick={() => choisir("wc", id)} />)}
                  {vue === "options" && Object.keys(PRIX.options).filter((id) => prixOption(id, r.i) !== null).map((id) => <Choix key={id} on={etat.options.includes(id)} titre={t.options[id]} prix={`+ ${eur(prixOption(id, r.i))}`} onClick={() => basculer(id)} />)}
                </div>
                {vue === "options" && <button type="button" className="btn btn-green est-voir" onClick={() => aller("res")}>{t.options.voir}</button>}
              </>
            )}
            {fini && r && (
              <>
                <button type="button" className="est-lien" onClick={() => aller("taille")}>{t.res.modifier}</button>
                <h3 ref={titre} tabIndex={-1}>{t.res.titre}</h3>
                <p className="est-gros est-four">{fourchette(r.ht, r.htMax)} <small>{t.ht}</small></p>
                <p className="est-aide" id="est-age">{t.res.age}</p>
                <div className="est-tva" role="group" aria-labelledby="est-age">
                  {[[6, t.res.plus], [21, t.res.moins]].map(([v, nom]) => <button key={v} type="button" className="est-opt" aria-pressed={etat.tva === v} onClick={() => setEtat({ ...etat, tva: v })}><span className="est-t"><b>{nom}</b><small>{t.res.tva} {v} %</small></span></button>)}
                </div>
                <p className="est-ttc">{t.res.soit} <b>{fourchette(r.ttc, r.ttcMax)}</b> {t.res.ttc}</p>
                <h4>{t.res.detail}</h4>
                <ul className="est-lignes">
                  {r.lignes.map((l, k) => <li key={k}><span>{nomLigne(l)}</span><span>{k ? "+ " : ""}{eur(l.montant)}</span></li>)}
                  <li className="tot"><span>{t.res.total}</span><span>{eur(r.ht)}</span></li>
                  <li><span>{t.res.tva} {etat.tva} %</span><span>{eur(r.tva)}</span></li>
                  <li className="tot"><span>{t.res.totalTtc}</span><span>{eur(r.ttc)}</span></li>
                </ul>
                {!r.estWC && etat.wc === "creer" && <p className="est-aide">{t.wc.note}</p>}
                <p className="est-aide">{t.res.note}</p>
                <div className="est-btns">
                  <Link href={`/${lang}/contact?service=salle-de-bain`} className="btn btn-green" onClick={() => garder(resume())}>{t.res.demander}</Link>
                  <a className="btn btn-dark" href={`https://wa.me/32499896086?text=${encodeURIComponent(`${t.bonjour}\n\n${resume()}`)}`} target="_blank" rel="noopener noreferrer">{t.res.whatsapp}</a>
                </div>
              </>
            )}
          </div>
          {r && (
            <aside className="est-carte est-fiche">
              <Plan r={r} etat={etat} lang={lang} alt={t.schema} />
              <p className="est-aide est-centre">{t.schema}</p>
              {!fini && <p className="est-cours" aria-live="polite"><span>{t.encours}</span><strong>{eur(r.ht)}</strong><span>{t.ht}</span></p>}
              {fini && (
                <>
                  <h4>{t.res.compris}</h4>
                  <ul className="est-coche">{compris.map((c) => <li key={c}>{c}</li>)}</ul>
                  <h4>{t.res.budgets}</h4>
                  <ul className="est-lignes">
                    <li><span>{t.budget.carrelage}</span><span>{eur(PRIX.gammes[r.g].carrelage)}/m²</span></li>
                    {budgetsDe(r.i, r.g).filter((b) => b.val).map((b) => <li key={b.id}><span>{t.budget[b.id]}</span><span>{eur(b.val)}</span></li>)}
                  </ul>
                  <p className="est-aide">{t.res.budgetNote}</p>
                </>
              )}
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}

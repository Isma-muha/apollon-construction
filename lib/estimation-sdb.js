// Estimation de prix « salle de bain » (components/EstimationSdb.js).
// TOUS LES PRIX SONT ICI, hors TVA. Ordre des tailles partout : WC séparé, 3, 5, 7, 10 m².
// Gammes : budgets d'achat x coef10/10 (arrondis à 10 €) + carrelage au prix de la gamme sur la
// surface carrelée de référence ; le supplément est arrondi à 100 € et ajouté au prix Standard.
// Prix de base Standard d'une pièce mesurée : surface x PRIX_M2.
// La grille des tailles ne sert plus qu'aux budgets, à la gamme et aux options.
export const PRIX_M2 = 2600;
export const PRIX = {
  tailles: [
    { id: "wc", m2: 1.5, base: 3840, carrele: 4, plan: { l: 1.5, p: 1.0, e: 96 } },
    { id: "3", m2: 3, base: 10000, carrele: 20, plan: { l: 2.0, p: 1.5, e: 86 } },
    { id: "5", m2: 5, base: 12000, carrele: 27, plan: { l: 2.5, p: 2.0, e: 74 } },
    { id: "7", m2: 7, base: 14000, carrele: 32, plan: { l: 2.8, p: 2.5, e: 62 } },
    { id: "10", m2: 10, base: 16000, carrele: 40, plan: { l: 3.7, p: 2.7, e: 58 } }
  ],
  gammes: [
    { id: "standard", coef10: 10, carrelage: 32 },
    { id: "confort", coef10: 13, carrelage: 45 },
    { id: "premium", coef10: 22, carrelage: 70 }
  ],
  budgets: {
    sanitaires: [380, 1440, 2400, 2600, 2900],
    robinetterie: [100, 480, 480, 480, 600],
    accessoires: [20, 50, 100, 150, 200],
    eclairage: [20, 50, 50, 100, 150],
    mobilier: [0, 0, 190, 300, 450],
    radiateur: [0, 160, 200, 240, 300]
  },
  douche: { receveur: 0, italienne: 900, baignoire: 750 },
  wc: { non: 0, classique: 900, encastre: 1500, creer: 0 },
  options: {
    plafond: [1100, 1390, 1580, 1870, 2250],
    format: [1150, 1730, 2020, 2590, 3200],
    cloison: [1300, 1970, 2350, 2930, 3950],
    chauffage: [910, 910, 910, 910, 910],
    porte: [620, 620, 620, 620, 620],
    deplace: [null, 850, 850, 850, 850]
  }
};

// Position dans la grille : entière pour une taille de PRIX.tailles, décimale entre deux tailles (6 m² = 2,5).
const entre = (v, i) => { const a = Math.floor(i), b = Math.ceil(i); return a === b ? v[a] : v[a] + (v[b] - v[a]) * (i - a); };
const dizaine = (n) => Math.round(n / 10) * 10;
export const M2_MAX = 10;

// « 2,5 », « 2.5 m » ou « 250 » (cm) → mètres.
export function metresDe(texte) {
  const n = parseFloat(String(texte).replace(",", ".").replace(/[^\d.]/g, ""));
  if (!n) return null;
  return Math.round((n >= 50 ? n / 100 : n) * 100) / 100;
}
// → null (incomplet), { erreur }, ou { l, p, m2, visite } avec l = le plus grand côté.
export function mesurer(a, b) {
  const x = metresDe(a), y = metresDe(b);
  if (!x || !y) return null;
  const l = Math.max(x, y), p = Math.min(x, y), brut = Math.round(l * p * 100) / 100;
  if (p < 0.9 || l > 20 || brut < 2) return { erreur: true };
  return { l, p, m2: Math.round(brut * 10) / 10, brut, visite: brut > M2_MAX };
}
function positionDe(e) {
  if (e.taille !== "mesure") return PRIX.tailles.findIndex((t) => t.id === e.taille);
  const m = mesurer(e.long, e.larg);
  if (!m || m.erreur || m.visite) return -1;
  const t = PRIX.tailles;
  if (m.brut <= t[1].m2) return 1;
  const k = t.findIndex((x) => x.m2 >= m.brut);
  return k - 1 + (m.brut - t[k - 1].m2) / (t[k].m2 - t[k - 1].m2);
}

export function budgetsDe(i, g) {
  return Object.entries(PRIX.budgets).map(([id, v]) => { const std = dizaine(entre(v, i)); return { id, std, val: Math.round((std * PRIX.gammes[g].coef10) / 100) * 10 }; });
}
export function supplementGamme(i, g) {
  const ecart = (PRIX.gammes[g].carrelage - PRIX.gammes[0].carrelage) * entre(PRIX.tailles.map((t) => t.carrele), i);
  return Math.round(budgetsDe(i, g).reduce((s, b) => s + b.val - b.std, ecart) / 100) * 100;
}
export const prixOption = (o, i) => (i < 1 && PRIX.options[o][0] === null ? null : dizaine(entre(PRIX.options[o], i)));
// Haut de la fourchette affichée : + 10 %, arrondi aux 500 € supérieurs.
const haut = (n) => Math.ceil((n * 1.1) / 500) * 500;

// e = { taille, long, larg, gamme, douche, wc, options, tva } → lignes chiffrées et totaux, ou null sans taille.
export function estimer(e) {
  const i = positionDe(e);
  if (i < 0) return null;
  const g = e.gamme || 0;
  const estWC = e.taille === "wc";
  const mesure = e.taille === "mesure" ? mesurer(e.long, e.larg) : null;
  const lignes = [{ type: "base", montant: mesure ? dizaine(mesure.m2 * PRIX_M2) : PRIX.tailles[i].base }];
  if (g > 0) lignes.push({ type: "gamme", montant: supplementGamme(i, g) });
  if (!estWC && PRIX.douche[e.douche]) lignes.push({ type: "douche", montant: PRIX.douche[e.douche] });
  if (!estWC && PRIX.wc[e.wc]) lignes.push({ type: "wc", montant: PRIX.wc[e.wc] });
  const options = Object.keys(PRIX.options).filter((o) => e.options.includes(o) && prixOption(o, i) !== null);
  options.forEach((o) => lignes.push({ type: "option", id: o, montant: prixOption(o, i) }));
  const ht = lignes.reduce((s, l) => s + l.montant, 0);
  const avecTva = (n) => Math.round((n * (100 + e.tva)) / 100);
  const ttc = avecTva(ht), htMax = haut(ht);
  const plan = mesure ? { l: mesure.l, p: mesure.p, e: Math.min(215 / mesure.l, 156 / mesure.p, 90) } : PRIX.tailles[i].plan;
  return { i, g, estWC, lignes, options, mesure, plan, ht, htMax, ttc, ttcMax: avecTva(htMax), tva: ttc - ht };
}

export function euros(n, lang) {
  if (lang === "en") return "€" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  if (lang === "nl") return "€\u00a0" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + "\u00a0€";
}

export const TXT = {
  fr: {
    cta: "Calculer mon prix", kicker: "Prix 2026", titre: "Combien coûte votre salle de bain ?",
    chapo: "Répondez à cinq questions. Le prix se calcule au fur et à mesure : démontage, plomberie, électricité, carrelage et sanitaires compris.",
    question: "Question", sur: "sur", retour: "← Retour", des: "dès", jusqua: "jusqu'à", ht: "hors TVA", encours: "Estimation en cours, à partir de", comprise: "Compris",
    taille: { q: "Quelle est la taille de la pièce ?", aide: "Mesurez votre pièce, même approximativement. Le prix s'adapte à vos dimensions.", long: "Longueur", larg: "Largeur", ex: ["ex. 3", "ex. 2"], continuer: "Continuer", erreur: "Vérifiez les dimensions, en mètres. Exemple : 2,5 et 2.", grand: "Au-delà de 10 m², le prix est donné lors d'une visite gratuite.", mesure: "Salle de bain", wc: "Toilette séparée", 3: "Petite salle de bain", 5: "Salle de bain moyenne", 7: "Grande salle de bain", 10: "Très grande salle de bain" },
    gamme: { q: "Quelle gamme de matériel ?", aide: "La gamme change les budgets d'achat : sanitaires, robinetterie, meubles et carrelage. Le travail reste le même.", noms: ["Standard", "Confort", "Premium"], desc: ["Bon rapport qualité-prix.", "Budgets d'achat 30 % plus larges.", "Budgets d'achat plus que doublés."], carrelage: "Carrelage jusqu'à", passage: "Gamme" },
    douche: { q: "Douche ou baignoire ?", receveur: ["Douche avec receveur", "Receveur extra-plat et paroi vitrée"], italienne: ["Douche à l'italienne", "De plain-pied, sol carrelé"], baignoire: ["Baignoire", "À la place de la douche"] },
    wc: { q: "Y a-t-il un WC dans la salle de bain ?", non: ["Non", "Pas de WC dans cette pièce"], classique: ["Oui, toilette classique", "L'ancienne est remplacée par une neuve"], encastre: ["Oui, toilette encastrée", "Réservoir caché dans le mur"], creer: ["Non, mais j'en voudrais un", "Création d'un WC"], rien: "Rien à ajouter", visite: "Prix donné à la visite", ligne: { classique: "Toilette classique remplacée", encastre: "Toilette encastrée" }, note: "La création d'un WC n'est pas comptée ici : son prix est donné lors de la visite." },
    options: { q: "Des options ?", aide: "Plusieurs choix possibles. Vous pouvez aussi passer directement à l'estimation.", plafond: "Faux plafond neuf", format: "Carrelage de format spécial", cloison: "Cloison carrelée", chauffage: "Chauffage électrique au sol ou au mur (1,5 m²)", porte: "Remplacement de la porte", deplace: "Lavabo ou douche déplacé", voir: "Voir mon estimation" },
    res: { titre: "Votre estimation", modifier: "← Modifier mes réponses", age: "Âge de votre logement", plus: "Plus de 10 ans", moins: "Moins de 10 ans", tva: "TVA", soit: "Soit", ttc: "TVA comprise", detail: "Le détail", entre: "entre", et: "et", total: "À partir de, hors TVA", totalTtc: "À partir de, TVA comprise", note: "Estimation indicative, à confirmer après une visite gratuite. Elle ne remplace pas un devis. TVA à 6 % pour une habitation privée de plus de 10 ans.", compris: "Compris dans ce prix", budgets: "Budgets d'achat compris", budgetNote: "Vous choisissez vos articles dans ces budgets. Si vous prenez plus cher, vous payez la différence.", demander: "Demander une visite gratuite", whatsapp: "Envoyer par WhatsApp" },
    inclus: ["Démontage complet et évacuation", "Plomberie neuve", "Électricité neuve et conforme", "Ventilation", "Sol carrelé"], mur: "Murs carrelés dans toute la pièce, à la hauteur de votre choix", murWC: "Mur carrelé derrière le WC", peinture: "Peinture : primer et deux couches", wcNeuf: "WC neuf",
    budget: { carrelage: "Carrelage", sanitaires: "Appareils sanitaires", robinetterie: "Robinetterie", accessoires: "Accessoires", eclairage: "Éclairage", mobilier: "Mobilier", radiateur: "Radiateur" },
    schema: "Schéma indicatif, pas le plan de votre pièce.", bonjour: "Bonjour, je souhaite une visite gratuite.", resume: "Estimation salle de bain (site)"
  },
  nl: {
    cta: "Bereken mijn prijs", kicker: "Prijzen 2026", titre: "Wat kost uw badkamer?",
    chapo: "Beantwoord vijf vragen. De prijs wordt meteen berekend: afbraak, sanitair, elektriciteit, tegels en toestellen inbegrepen.",
    question: "Vraag", sur: "van", retour: "← Terug", des: "vanaf", jusqua: "tot", ht: "excl. btw", encours: "Voorlopige raming, vanaf", comprise: "Inbegrepen",
    taille: { q: "Hoe groot is de ruimte?", aide: "Meet uw ruimte, ook al is het bij benadering. De prijs past zich aan uw afmetingen aan.", long: "Lengte", larg: "Breedte", ex: ["bv. 3", "bv. 2"], continuer: "Verder", erreur: "Controleer de afmetingen, in meter. Voorbeeld: 2,5 en 2.", grand: "Boven 10 m² geven we de prijs bij een gratis bezoek.", mesure: "Badkamer", wc: "Apart toilet", 3: "Kleine badkamer", 5: "Middelgrote badkamer", 7: "Grote badkamer", 10: "Zeer grote badkamer" },
    gamme: { q: "Welk gamma materiaal?", aide: "Het gamma bepaalt de aankoopbudgetten: sanitair, kraanwerk, meubels en tegels. Het werk blijft hetzelfde.", noms: ["Standaard", "Comfort", "Premium"], desc: ["Goede prijs-kwaliteitverhouding.", "30 % ruimere aankoopbudgetten.", "Meer dan dubbele aankoopbudgetten."], carrelage: "Tegels tot", passage: "Gamma" },
    douche: { q: "Douche of bad?", receveur: ["Douche met douchebak", "Extra vlakke douchebak en glaswand"], italienne: ["Inloopdouche", "Drempelloos, betegelde vloer"], baignoire: ["Bad", "In plaats van de douche"] },
    wc: { q: "Is er een toilet in de badkamer?", non: ["Nee", "Geen toilet in deze ruimte"], classique: ["Ja, klassiek toilet", "Het oude wordt vervangen door een nieuw"], encastre: ["Ja, inbouwtoilet", "Spoelbak verborgen in de muur"], creer: ["Nee, maar ik wil er graag een", "Nieuw toilet plaatsen"], rien: "Geen meerprijs", visite: "Prijs bij het bezoek", ligne: { classique: "Klassiek toilet vervangen", encastre: "Inbouwtoilet" }, note: "Het plaatsen van een nieuw toilet is hier niet meegerekend: die prijs krijgt u bij het bezoek." },
    options: { q: "Opties?", aide: "Meerdere keuzes mogelijk. U kunt ook meteen naar de raming gaan.", plafond: "Nieuw verlaagd plafond", format: "Tegels in speciaal formaat", cloison: "Betegelde scheidingswand", chauffage: "Elektrische vloer- of wandverwarming (1,5 m²)", porte: "Vervanging van de deur", deplace: "Wastafel of douche verplaatst", voir: "Bekijk mijn raming" },
    res: { titre: "Uw raming", modifier: "← Mijn antwoorden wijzigen", age: "Leeftijd van uw woning", plus: "Ouder dan 10 jaar", moins: "Jonger dan 10 jaar", tva: "Btw", soit: "Dat is", ttc: "btw inbegrepen", detail: "Detail", entre: "tussen", et: "en", total: "Vanaf, excl. btw", totalTtc: "Vanaf, incl. btw", note: "Indicatieve raming, te bevestigen na een gratis bezoek. Ze vervangt geen offerte. 6 % btw voor een privéwoning ouder dan 10 jaar.", compris: "Inbegrepen in deze prijs", budgets: "Inbegrepen aankoopbudgetten", budgetNote: "U kiest uw artikelen binnen deze budgetten. Kiest u duurder, dan betaalt u het verschil.", demander: "Gratis bezoek aanvragen", whatsapp: "Versturen via WhatsApp" },
    inclus: ["Volledige afbraak en afvoer", "Nieuw sanitair leidingwerk", "Nieuwe elektriciteit, conform de normen", "Ventilatie", "Betegelde vloer"], mur: "Betegelde muren in de hele ruimte, op de hoogte van uw keuze", murWC: "Betegelde muur achter het toilet", peinture: "Schilderwerk: primer en twee lagen", wcNeuf: "Nieuw toilet",
    budget: { carrelage: "Tegels", sanitaires: "Sanitaire toestellen", robinetterie: "Kraanwerk", accessoires: "Accessoires", eclairage: "Verlichting", mobilier: "Meubels", radiateur: "Radiator" },
    schema: "Indicatief schema, niet het plan van uw ruimte.", bonjour: "Dag, ik wil graag een gratis bezoek.", resume: "Raming badkamer (website)"
  },
  en: {
    cta: "Calculate my price", kicker: "2026 prices", titre: "How much does your bathroom cost?",
    chapo: "Answer five questions. The price updates as you go: removal, plumbing, electrics, tiling and fixtures included.",
    question: "Question", sur: "of", retour: "← Back", des: "from", jusqua: "up to", ht: "excl. VAT", encours: "Estimate so far, from", comprise: "Included",
    taille: { q: "How big is the room?", aide: "Measure your room, even roughly. The price adapts to your dimensions.", long: "Length", larg: "Width", ex: ["e.g. 3", "e.g. 2"], continuer: "Continue", erreur: "Please check the dimensions, in metres. Example: 2.5 and 2.", grand: "Above 10 m², we give the price at a free visit.", mesure: "Bathroom", wc: "Separate toilet", 3: "Small bathroom", 5: "Medium bathroom", 7: "Large bathroom", 10: "Very large bathroom" },
    gamme: { q: "Which range of fittings?", aide: "The range changes the purchase budgets: fixtures, taps, furniture and tiles. The work stays the same.", noms: ["Standard", "Comfort", "Premium"], desc: ["Good value for money.", "Purchase budgets 30% larger.", "Purchase budgets more than doubled."], carrelage: "Tiles up to", passage: "Range" },
    douche: { q: "Shower or bath?", receveur: ["Shower with tray", "Extra-flat tray and glass screen"], italienne: ["Walk-in shower", "Level access, tiled floor"], baignoire: ["Bath", "Instead of the shower"] },
    wc: { q: "Is there a toilet in the bathroom?", non: ["No", "No toilet in this room"], classique: ["Yes, standard toilet", "The old one is replaced with a new one"], encastre: ["Yes, built-in toilet", "Cistern hidden in the wall"], creer: ["No, but I would like one", "Adding a toilet"], rien: "Nothing to add", visite: "Price given at the visit", ligne: { classique: "Standard toilet replaced", encastre: "Built-in toilet" }, note: "Adding a toilet is not counted here: its price is given at the visit." },
    options: { q: "Any options?", aide: "You can pick several, or go straight to the estimate.", plafond: "New suspended ceiling", format: "Special-format tiles", cloison: "Tiled partition wall", chauffage: "Electric floor or wall heating (1.5 m²)", porte: "Door replacement", deplace: "Basin or shower moved", voir: "See my estimate" },
    res: { titre: "Your estimate", modifier: "← Change my answers", age: "Age of your home", plus: "Over 10 years", moins: "Under 10 years", tva: "VAT", soit: "That is", ttc: "including VAT", detail: "Breakdown", entre: "between", et: "and", total: "From, excl. VAT", totalTtc: "From, incl. VAT", note: "Indicative estimate, to be confirmed after a free visit. It does not replace a quote. 6% VAT for a private home over 10 years old.", compris: "Included in this price", budgets: "Purchase budgets included", budgetNote: "You choose your items within these budgets. If you pick something more expensive, you pay the difference.", demander: "Request a free visit", whatsapp: "Send by WhatsApp" },
    inclus: ["Full removal and disposal", "New plumbing", "New, compliant electrics", "Ventilation", "Tiled floor"], mur: "Tiled walls throughout the room, at the height you choose", murWC: "Tiled wall behind the toilet", peinture: "Painting: primer and two coats", wcNeuf: "New toilet",
    budget: { carrelage: "Tiles", sanitaires: "Sanitary fixtures", robinetterie: "Taps", accessoires: "Accessories", eclairage: "Lighting", mobilier: "Furniture", radiateur: "Radiator" },
    schema: "Indicative sketch, not the plan of your room.", bonjour: "Hello, I would like a free visit.", resume: "Bathroom estimate (website)"
  }
};

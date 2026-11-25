// Page Primes & TVA — situation au 25 novembre 2026, d'après les pages officielles consultées ce jour-là :
//   TVA 6 %   : SPF Finances, « Rénover - taux de tva »
//   Bruxelles : renolution.brussels (pas de prime pour les factures de solde 2025-2026, aucune décision)
//   Wallonie  : wallonie.be, actualité du 17/07/2026 mise à jour le 25/09/2026 (Rénopack / Rénoprêt dès le 1/10/2026)
//   Flandre   : vlaanderen.be, page Mijn VerbouwPremie (réforme au 1/3/2026, changements 2027 pour bailleurs)
// Remplace l'ancienne version « valable jusqu'au 30 septembre 2026 », devenue fausse.
// Rien ici ne promet de montant de prime : on renvoie aux simulateurs officiels.

export const PRIMES_UPDATED = "2026-11-25";

const SRC = {
  tva: { fr: "https://fin.belgium.be/fr/particuliers/habitation/construire-renover/renover/renover-taux-de-tva", nl: "https://fin.belgium.be/nl/particulieren/woning/bouwen-verbouwen/verbouwen/verbouwen-btw-tarief", en: "https://fin.belgium.be/fr/particuliers/habitation/construire-renover/renover/renover-taux-de-tva" },
  bru: "https://renolution.brussels/fr/primes-et-soutiens-financiers",
  wal: "https://www.wallonie.be/fr/actualites/renovation-energetique-le-nouveau-regime-de-soutien-entre-en-vigueur-le-1er-octobre",
  fla: "https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies-voor-renovatie/mijn-verbouwpremie"
};

const WAL_ROWS = {
  fr: [["C1 — jusqu'à 28.900 €", "0 %", "50 %"], ["C2 — 28.900 à 41.100 €", "0 %", "40 %"], ["C3 — 41.100 à 67.100 €", "0 %", "15 %"], ["C4 — 67.100 à 122.800 €", "Variable", "0 %"]],
  nl: [["C1 — tot 28.900 €", "0 %", "50 %"], ["C2 — 28.900 tot 41.100 €", "0 %", "40 %"], ["C3 — 41.100 tot 67.100 €", "0 %", "15 %"], ["C4 — 67.100 tot 122.800 €", "Variabel", "0 %"]],
  en: [["C1 — up to €28,900", "0%", "50%"], ["C2 — €28,900 to €41,100", "0%", "40%"], ["C3 — €41,100 to €67,100", "0%", "15%"], ["C4 — €67,100 to €122,800", "Variable", "0%"]]
};

export const PRIMES_2026 = {
  fr: {
    seoTitle: "Primes rénovation 2026 et TVA 6 % en Belgique | Apollon",
    seoDesc: "TVA à 6 %, fin des primes RENOLUTION à Bruxelles, prêts wallons Rénopack, Mijn VerbouwPremie en Flandre : la situation à jour, sources officielles.",
    kicker: "Primes & TVA — situation au 25 novembre 2026",
    intro: "La TVA à 6 % reste l'aide la plus sûre : elle s'applique directement sur notre facture. Pour les primes, 2026 a tout changé : plus de prime RENOLUTION à Bruxelles pour les factures 2025 et 2026, des prêts à la place des primes en Wallonie depuis le 1er octobre, une prime réformée en Flandre. Voici où on en est, sources officielles à l'appui.",
    update: "Mis à jour le 25 novembre 2026",
    tva: {
      kicker: "Pour tous, dans les trois Régions",
      title: "TVA à 6 % sur la rénovation",
      text: "Si votre habitation a au moins 10 ans et reste utilisée à plus de 50 % comme logement privé, les travaux de transformation, de rénovation, de réparation et d'entretien sont facturés à 6 % au lieu de 21 %. Les matériaux suivent le même taux quand c'est nous qui les fournissons et les facturons avec les travaux. Pas de dossier à introduire : le taux figure sur notre facture, avec les mentions obligatoires.",
      note: "Restent à 21 % : les matériaux que vous achetez vous-même, la démolition qui n'est pas suivie de rénovation, les études d'architecte ou d'ingénieur, et les travaux si lourds qu'ils deviennent une nouvelle construction (par exemple un agrandissement plus grand que la partie conservée).",
      link: { label: "Source : SPF Finances — Rénover, taux de TVA", href: SRC.tva.fr },
      guide: { label: "Toutes les conditions de la TVA à 6 %, expliquées →", href: "/conseils/tva-6-renovation" }
    },
    regionsTitle: "Situation par Région.",
    regions: [
      { prog: "Bruxelles", status: "Pas de prime 2025-2026", active: false, amount: "Suspendues", desc: "Aucune demande de prime RENOLUTION n'est possible pour des travaux dont la facture de solde date de 2025 ou de 2026. Seuls les dossiers 2024 sont encore traités." },
      { prog: "Wallonie", status: "Prêts depuis le 1er octobre", active: true, amount: "Prêt à 0 %", desc: "Les primes Habitation se sont arrêtées le 30 septembre 2026. Depuis le 1er octobre, l'aide passe par deux prêts à 0 %, réservés aux logements à faible label PEB." },
      { prog: "Flandre", status: "Prime active", active: true, amount: "Selon revenus", desc: "Mijn VerbouwPremie existe toujours, mais elle a été réformée le 1er mars 2026, surtout pour les revenus les plus élevés." }
    ],
    details: [
      {
        h: "Bruxelles — primes RENOLUTION",
        p: [
          "Le portail officiel le dit clairement : à ce jour, aucune demande de prime RENOLUTION ne peut être introduite pour des travaux dont la facture de solde est datée de 2025 ou de 2026. Le gouvernement bruxellois n'a pris aucune décision sur une nouvelle forme de soutien.",
          "Ce qui reste valable à Bruxelles : la TVA à 6 %, et les aides communales, qui existent dans certaines communes et se cumulent souvent avec le reste. On regarde celles de votre commune pendant la visite.",
          "Un dossier 2024 en cours se suit sur IRISbox."
        ],
        alert: "Méfiez-vous d'un devis qui promet une prime RENOLUTION pour des travaux faits en 2025 ou 2026 : elle n'existe pas à ce jour.",
        link: { label: "Source : renolution.brussels — Primes et soutiens financiers", href: SRC.bru }
      },
      {
        h: "Wallonie — Rénopack et Rénoprêt",
        p: [
          "Les primes Habitation imposaient d'introduire toute demande, facture finale comprise, au plus tard le 30 septembre 2026. Depuis le 1er octobre 2026, la Région ne verse plus de primes : elle prête.",
          "Ces prêts visent les logements de label PEB G ou F qui atteignent au moins le label D après travaux, et ceux de label E qui atteignent au moins le label C. Un audit logement de moins d'un an est demandé. On peut emprunter jusqu'à 75.000 € pour une maison unifamiliale, et l'aide est calculée sur l'ensemble du projet (toiture, isolation, châssis, chauffage…), plus poste par poste."
        ],
        ok: "Le Rénopack (catégories C1 à C3) est un prêt à 0 % dont une partie n'est pas à rembourser. Le Rénoprêt s'adresse notamment à la catégorie C4, aux propriétaires-bailleurs et aux copropriétés.",
        th: ["Revenus du ménage", "Taux", "Réduction du montant à rembourser"],
        rows: WAL_ROWS.fr,
        note: "Revenus imposables indexés au 1er janvier 2026, diminués de 5.000 € par personne à charge. Les pourcentages incluent une majoration de 5 % pour l'utilisation d'écomatériaux. Des dérogations au label visé sont possibles pour des raisons techniques, fonctionnelles ou économiques justifiées.",
        link: { label: "Source : wallonie.be — nouveau régime en vigueur le 1er octobre 2026", href: SRC.wal }
      },
      {
        h: "Flandre — Mijn VerbouwPremie",
        p: [
          "La prime flamande existe toujours. Sa réforme du 1er mars 2026 touche surtout les propriétaires-occupants des deux catégories de revenus les plus élevées, les autres investisseurs et les bâtiments non résidentiels.",
          "Le montant dépend de votre catégorie de revenus et des travaux : le simulateur officiel Mijn VerbouwPremie 2026 donne le chiffre exact. En complément, Mijn VerbouwLening permet d'emprunter jusqu'à 60.000 € à conditions avantageuses."
        ],
        alert: "Pour 2027, la Flandre prépare des changements pour les propriétaires-bailleurs. Ils ne sont pas encore définitifs (au plus tôt le 1er février 2027).",
        steps: [
          ["Simulez votre prime", "Avec le simulateur officiel Mijn VerbouwPremie 2026, sur vlaanderen.be."],
          ["Confiez les travaux à une entreprise", "On vous remet les attestations de l'entrepreneur demandées pour la prime."],
          ["Introduisez la demande sur Mijn VerbouwLoket", "Toute la démarche se fait en ligne."]
        ],
        link: { label: "Source : vlaanderen.be — Mijn VerbouwPremie", href: SRC.fla }
      }
    ],
    note: "Ce résumé reprend les pages officielles consultées le 25 novembre 2026. Les règles changent souvent : vérifiez votre cas sur le site officiel, ou posez-nous la question pendant la visite gratuite. Nous ne promettons jamais de prime dans un devis."
  },

  nl: {
    seoTitle: "Renovatiepremies 2026 en 6 % btw in België | Apollon",
    seoDesc: "6 % btw, geen RENOLUTION-premies in Brussel, Waalse leningen Rénopack, Mijn VerbouwPremie in Vlaanderen: de actuele stand, met officiële bronnen.",
    kicker: "Premies & btw — stand op 25 november 2026",
    intro: "6 % btw blijft de zekerste steun: het staat gewoon op onze factuur. Bij de premies is in 2026 alles veranderd: geen RENOLUTION-premie meer in Brussel voor facturen uit 2025 en 2026, leningen in plaats van premies in Wallonië sinds 1 oktober, een hervormde premie in Vlaanderen. Hier staat het, met de officiële bronnen erbij.",
    update: "Bijgewerkt op 25 november 2026",
    tva: {
      kicker: "Voor iedereen, in de drie Gewesten",
      title: "6 % btw op renovatie",
      text: "Is uw woning minstens 10 jaar oud en wordt ze voor meer dan 50 % als privéwoning gebruikt, dan worden verbouwings-, renovatie-, herstel- en onderhoudswerken aan 6 % gefactureerd in plaats van 21 %. Materialen volgen hetzelfde tarief als wij ze leveren en samen met de werken factureren. Geen dossier nodig: het tarief en de verplichte vermeldingen staan op onze factuur.",
      note: "Blijven aan 21 %: materialen die u zelf koopt, afbraak die niet door renovatie wordt gevolgd, studies van architect of ingenieur, en werken die zo ingrijpend zijn dat ze als nieuwbouw gelden (bijvoorbeeld een uitbreiding die groter is dan het behouden deel).",
      link: { label: "Bron: FOD Financiën — Renoveren, btw-tarief", href: SRC.tva.nl },
      guide: { label: "Alle voorwaarden van 6 % btw uitgelegd →", href: "/conseils/tva-6-renovation" }
    },
    regionsTitle: "Situatie per Gewest.",
    regions: [
      { prog: "Brussel", status: "Geen premie 2025-2026", active: false, amount: "Opgeschort", desc: "Voor werken met een eindfactuur uit 2025 of 2026 kan geen RENOLUTION-premie worden aangevraagd. Enkel dossiers van 2024 worden nog behandeld." },
      { prog: "Wallonië", status: "Leningen sinds 1 oktober", active: true, amount: "Lening aan 0 %", desc: "De Primes Habitation zijn op 30 september 2026 gestopt. Sinds 1 oktober loopt de steun via twee leningen aan 0 %, voorbehouden aan woningen met een laag EPB-label." },
      { prog: "Vlaanderen", status: "Premie actief", active: true, amount: "Volgens inkomen", desc: "Mijn VerbouwPremie bestaat nog, maar werd op 1 maart 2026 hervormd, vooral voor de hoogste inkomens." }
    ],
    details: [
      {
        h: "Brussel — RENOLUTION-premies",
        p: [
          "Het officiële portaal is duidelijk: op dit moment kan geen RENOLUTION-premie worden aangevraagd voor werken waarvan de eindfactuur uit 2025 of 2026 dateert. De Brusselse regering heeft nog niets beslist over een nieuwe vorm van steun.",
          "Wat in Brussel wel blijft: 6 % btw, en gemeentelijke premies, die in sommige gemeenten bestaan en vaak cumuleerbaar zijn. Tijdens het plaatsbezoek bekijken we wat uw gemeente biedt.",
          "Een lopend dossier van 2024 volgt u op via IRISbox."
        ],
        alert: "Wees op uw hoede voor een offerte die een RENOLUTION-premie belooft voor werken uit 2025 of 2026: die bestaat op dit moment niet.",
        link: { label: "Bron: renolution.brussels — Financiële steun en RENOLUTION-premies", href: "https://renolution.brussels/nl/financiele-steun-en-renolution-premies" }
      },
      {
        h: "Wallonië — Rénopack en Rénoprêt",
        p: [
          "Voor de Primes Habitation moest elke aanvraag, eindfactuur inbegrepen, uiterlijk op 30 september 2026 binnen zijn. Sinds 1 oktober 2026 geeft het Gewest geen premies meer, maar leningen.",
          "Die leningen zijn bedoeld voor woningen met EPB-label G of F die na de werken minstens label D halen, en woningen met label E die minstens label C halen. Een woningaudit van minder dan een jaar oud is nodig. U kunt tot 75.000 € lenen voor een eengezinswoning, en de steun wordt berekend op het hele project (dak, isolatie, ramen, verwarming…), niet meer per post."
        ],
        ok: "De Rénopack (categorieën C1 tot C3) is een lening aan 0 % waarvan een deel niet moet worden terugbetaald. De Rénoprêt is onder meer bedoeld voor categorie C4, verhuurders en mede-eigendommen.",
        th: ["Gezinsinkomen", "Rente", "Korting op het terug te betalen bedrag"],
        rows: WAL_ROWS.nl,
        note: "Belastbaar inkomen geïndexeerd op 1 januari 2026, verminderd met 5.000 € per persoon ten laste. De percentages bevatten een verhoging van 5 % voor het gebruik van ecomaterialen. Afwijkingen van het beoogde label zijn mogelijk om gegronde technische, functionele of economische redenen.",
        link: { label: "Bron: wallonie.be — nieuwe regeling sinds 1 oktober 2026 (Frans)", href: SRC.wal }
      },
      {
        h: "Vlaanderen — Mijn VerbouwPremie",
        p: [
          "De Vlaamse premie bestaat nog. De hervorming van 1 maart 2026 treft vooral eigenaar-bewoners uit de twee hoogste inkomenscategorieën, andere investeerders en niet-woongebouwen.",
          "Het bedrag hangt af van uw inkomenscategorie en de werken: de officiële simulator Mijn VerbouwPremie 2026 geeft het exacte cijfer. Daarnaast kunt u met Mijn VerbouwLening tot 60.000 € lenen aan voordelige voorwaarden."
        ],
        alert: "Voor 2027 bereidt Vlaanderen wijzigingen voor verhuurders voor. Die zijn nog niet definitief (ten vroegste vanaf 1 februari 2027).",
        steps: [
          ["Simuleer uw premie", "Met de officiële simulator Mijn VerbouwPremie 2026 op vlaanderen.be."],
          ["Laat de werken uitvoeren door een aannemer", "Wij bezorgen u de attesten van de aannemer die voor de premie nodig zijn."],
          ["Vraag de premie aan via Mijn VerbouwLoket", "Alles gebeurt online."]
        ],
        link: { label: "Bron: vlaanderen.be — Mijn VerbouwPremie", href: SRC.fla }
      }
    ],
    note: "Deze samenvatting volgt de officiële pagina's zoals geraadpleegd op 25 november 2026. De regels veranderen vaak: controleer uw situatie op de officiële website, of vraag het ons tijdens het gratis plaatsbezoek. Wij beloven nooit een premie in een offerte."
  },

  en: {
    seoTitle: "Renovation grants 2026 and 6% VAT in Belgium | Apollon",
    seoDesc: "6% VAT, no RENOLUTION grants in Brussels, Walloon Rénopack loans, Mijn VerbouwPremie in Flanders: the current situation, with official sources.",
    kicker: "Grants & VAT — situation on 25 November 2026",
    intro: "6% VAT remains the safest support: it is applied directly on our invoice. For grants, 2026 changed everything: no more RENOLUTION grant in Brussels for 2025 and 2026 invoices, loans instead of grants in Wallonia since 1 October, a reformed grant in Flanders. Here is where things stand, with the official sources.",
    update: "Updated on 25 November 2026",
    tva: {
      kicker: "For everyone, in all three Regions",
      title: "6% VAT on renovation",
      text: "If your home is at least 10 years old and remains used for more than 50% as a private dwelling, conversion, renovation, repair and maintenance work is invoiced at 6% instead of 21%. Materials follow the same rate when we supply them and invoice them with the work. No application needed: the rate and the mandatory wording appear on our invoice.",
      note: "Still at 21%: materials you buy yourself, demolition not followed by renovation, architect or engineer studies, and works so extensive that they count as new construction (for example an extension larger than the part kept).",
      link: { label: "Source: FPS Finance — Renovating, VAT rate (French)", href: SRC.tva.en },
      guide: { label: "All the conditions for 6% VAT, explained →", href: "/conseils/tva-6-renovation" }
    },
    regionsTitle: "Situation by Region.",
    regions: [
      { prog: "Brussels", status: "No grant for 2025-2026", active: false, amount: "Suspended", desc: "No RENOLUTION grant can be requested for works whose final invoice is dated 2025 or 2026. Only 2024 files are still being processed." },
      { prog: "Wallonia", status: "Loans since 1 October", active: true, amount: "0% loan", desc: "The Primes Habitation ended on 30 September 2026. Since 1 October, support takes the form of two 0% loans, reserved for homes with a poor EPC label." },
      { prog: "Flanders", status: "Grant active", active: true, amount: "Income-based", desc: "Mijn VerbouwPremie still exists, but it was reformed on 1 March 2026, mainly for the highest incomes." }
    ],
    details: [
      {
        h: "Brussels — RENOLUTION grants",
        p: [
          "The official portal is clear: at this stage, no RENOLUTION grant can be requested for works whose final invoice is dated 2025 or 2026. The Brussels government has not decided on any new form of support.",
          "What still applies in Brussels: 6% VAT, and municipal grants, which exist in some municipalities and can often be combined. We check what your municipality offers during the visit.",
          "A 2024 file in progress can be followed on IRISbox."
        ],
        alert: "Be wary of a quote promising a RENOLUTION grant for works carried out in 2025 or 2026: it does not exist at this stage.",
        link: { label: "Source: renolution.brussels — Grants and financial support (French)", href: SRC.bru }
      },
      {
        h: "Wallonia — Rénopack and Rénoprêt",
        p: [
          "Under the Primes Habitation, every application, final invoice included, had to be filed by 30 September 2026. Since 1 October 2026, the Region no longer pays grants: it lends.",
          "These loans target homes with EPC label G or F reaching at least label D after the works, and homes with label E reaching at least label C. A home audit less than one year old is required. You can borrow up to €75,000 for a single-family house, and support is calculated on the whole project (roof, insulation, windows, heating…), no longer item by item."
        ],
        ok: "The Rénopack (categories C1 to C3) is a 0% loan part of which does not have to be repaid. The Rénoprêt is intended in particular for category C4, landlords and co-ownerships.",
        th: ["Household income", "Rate", "Reduction of the amount to repay"],
        rows: WAL_ROWS.en,
        note: "Taxable income indexed on 1 January 2026, reduced by €5,000 per dependant. The percentages include a 5% increase for the use of eco-materials. Exemptions from the target label are possible for justified technical, functional or economic reasons.",
        link: { label: "Source: wallonie.be — new scheme in force on 1 October 2026 (French)", href: SRC.wal }
      },
      {
        h: "Flanders — Mijn VerbouwPremie",
        p: [
          "The Flemish grant still exists. Its reform of 1 March 2026 mainly affects owner-occupiers in the two highest income categories, other investors and non-residential buildings.",
          "The amount depends on your income category and the works: the official Mijn VerbouwPremie 2026 simulator gives the exact figure. Mijn VerbouwLening also lets you borrow up to €60,000 on favourable terms."
        ],
        alert: "For 2027, Flanders is preparing changes for landlords. They are not final yet (1 February 2027 at the earliest).",
        steps: [
          ["Simulate your grant", "With the official Mijn VerbouwPremie 2026 simulator on vlaanderen.be."],
          ["Have the works done by a contractor", "We provide the contractor certificates required for the grant."],
          ["Apply on Mijn VerbouwLoket", "The whole procedure is online."]
        ],
        link: { label: "Source: vlaanderen.be — Mijn VerbouwPremie", href: SRC.fla }
      }
    ],
    note: "This summary follows the official pages as consulted on 25 November 2026. The rules change often: check your case on the official website, or ask us during the free site visit. We never promise a grant in a quote."
  }
};

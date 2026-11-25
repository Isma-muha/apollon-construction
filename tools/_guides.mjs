// Guides « Conseils » — contenu de fond pour le référencement naturel (requêtes d'information qui
// amènent des particuliers sur le point de rénover). Règles suivies :
//   - pas de prix (choix de l'équipe, 25/11/2026), pas de pages par commune ;
//   - uniquement des faits vérifiés : règles officielles (sources citées en bas de page) ou façons de
//     faire de l'équipe telles qu'elle les a décrites (étanchéité Schlüter-KERDI, garantie 10 ans,
//     formats de carrelage, planning, acompte) ;
//   - même slug dans les trois langues, comme les pages services.

export const GUIDES_UPDATED = "2026-11-25";

const SPF_TVA = {
  fr: "https://fin.belgium.be/fr/particuliers/habitation/construire-renover/renover/renover-taux-de-tva",
  nl: "https://fin.belgium.be/nl/particulieren/woning/bouwen-verbouwen/verbouwen/verbouwen-btw-tarief"
};

export const GUIDES_UI = {
  fr: {
    nav: "Conseils",
    kicker: "Conseils",
    title: "Avant de rénover, les bonnes questions.",
    intro: "Ce qu'on explique à nos clients pendant la visite, écrit une fois pour toutes : les étapes d'un chantier, les règles de TVA, les pièges à éviter. Sans jargon, et sources officielles à l'appui quand il s'agit de règles.",
    seoTitle: "Conseils rénovation à Bruxelles | Apollon Construction",
    seoDesc: "Salle de bain, humidité, TVA à 6 %, primes : nos guides pour préparer une rénovation à Bruxelles et en Brabant, écrits par l'équipe d'Apollon Construction.",
    read: "Lire le guide →",
    updated: "Mis à jour le",
    faqTitle: "Questions fréquentes",
    sources: "Sources",
    related: "Les services liés",
    others: "Autres conseils",
    ctaTitle: "Un projet ? On vient voir.",
    ctaText: "Visite et devis gratuits, réponse sous 48 heures. En français, en néerlandais ou en anglais.",
    sectionLabel: "Nos conseils",
    sectionTitle: "Préparer votre chantier."
  },
  nl: {
    nav: "Advies",
    kicker: "Advies",
    title: "Voor u verbouwt: de juiste vragen.",
    intro: "Wat we onze klanten tijdens het plaatsbezoek uitleggen, één keer op papier gezet: de stappen van een werf, de btw-regels, de valkuilen. Zonder vakjargon, en met officiële bronnen waar het om regels gaat.",
    seoTitle: "Renovatieadvies in Brussel | Apollon Construction",
    seoDesc: "Badkamer, vocht, 6 % btw, premies: onze gidsen om een renovatie in Brussel en Brabant voor te bereiden, geschreven door het team van Apollon Construction.",
    read: "Lees de gids →",
    updated: "Bijgewerkt op",
    faqTitle: "Veelgestelde vragen",
    sources: "Bronnen",
    related: "Verwante diensten",
    others: "Meer advies",
    ctaTitle: "Een project? We komen kijken.",
    ctaText: "Gratis plaatsbezoek en offerte, antwoord binnen 48 uur. In het Nederlands, Frans of Engels.",
    sectionLabel: "Ons advies",
    sectionTitle: "Uw werf voorbereiden."
  },
  en: {
    nav: "Advice",
    kicker: "Advice",
    title: "Before you renovate, the right questions.",
    intro: "What we explain to our clients during the site visit, written down once and for all: the steps of a project, the VAT rules, the pitfalls. No jargon, and official sources when it comes to rules.",
    seoTitle: "Renovation advice in Brussels | Apollon Construction",
    seoDesc: "Bathroom, damp, 6% VAT, grants: our guides to prepare a renovation in Brussels and Brabant, written by the Apollon Construction team.",
    read: "Read the guide →",
    updated: "Updated on",
    faqTitle: "Frequently asked questions",
    sources: "Sources",
    related: "Related services",
    others: "More advice",
    ctaTitle: "A project? We'll come and see.",
    ctaText: "Free site visit and quote, answer within 48 hours. In English, French or Dutch.",
    sectionLabel: "Our advice",
    sectionTitle: "Preparing your project."
  }
};

export const GUIDES = [
  // ------------------------------------------------------------------ salle de bain
  {
    slug: "renovation-salle-de-bain-bruxelles",
    img: "/images/chantier-sdb-2.jpg",
    gallery: ["/images/chantier-sdb-1.jpg", "/images/chantier-sdb-2.jpg"],
    related: ["salle-de-bain", "electricite-rgie", "renovation-interieure"],
    date: "2026-11-25",
    fr: {
      title: "Rénover une salle de bain à Bruxelles : les étapes, et ce qui fait la différence",
      card: "Rénover une salle de bain : les étapes",
      seoTitle: "Rénovation salle de bain Bruxelles : étapes et conseils",
      seoDesc: "Démolition, plomberie, électricité, étanchéité, carrelage : comment se passe une rénovation de salle de bain à Bruxelles, et quoi vérifier avant de signer.",
      lead: "Une salle de bain réunit presque tous les métiers du bâtiment sur quelques mètres carrés : plomberie, électricité, étanchéité, carrelage, menuiserie. C'est aussi la pièce où une erreur cachée coûte le plus cher, parce qu'on la découvre sous le carrelage neuf. Voici comment on s'y prend chez Apollon, étape par étape.",
      sections: [
        { h2: "1. La visite et le devis", p: ["Tout commence chez vous. On mesure, on regarde l'état des arrivées d'eau et des évacuations, le tableau électrique, la ventilation, et le support des murs et du sol. Ce sont ces points, plus que la surface, qui font le prix d'une salle de bain.", "Le devis arrive sous 48 heures. Il est forfaitaire et détaillé poste par poste : vous savez ce qui est compris, et ce qui ne l'est pas."] },
        { h2: "2. Démolition et préparation", p: ["On protège les sols et le passage jusqu'à la salle de bain, puis on dépose l'ancien équipement, le carrelage et, si nécessaire, les enduits.", "C'est à ce moment qu'on découvre l'état réel : tuyaux corrodés, ancienne fuite, support humide. Mieux vaut le traiter maintenant que sous un carrelage neuf."] },
        { h2: "3. Plomberie et électricité, avant de refermer", p: ["Les alimentations et les évacuations sont refaites ou adaptées au nouvel aménagement. Pour une douche de plain-pied, l'évacuation doit garder une pente suffisante : c'est souvent elle qui décide si une douche à l'italienne est possible.", "Pour le RGIE, la salle de bain est un local à part : l'emplacement des prises, des luminaires et des appareils dépend de leur distance à la douche ou à la baignoire, et les circuits sont protégés par un différentiel à haute sensibilité (30 mA). Si le tableau électrique doit évoluer, c'est le moment de le faire."] },
        { h2: "4. L'étanchéité, l'étape qu'on ne voit plus", p: ["Le carrelage et les joints ne sont pas étanches à eux seuls. Dans la zone de douche, on pose sous le carrelage une étanchéité continue (nous utilisons le système Schlüter-KERDI), avec des bandes dans les angles et des manchettes autour des tuyaux qui traversent la paroi.", "C'est l'étape qui fait durer une salle de bain. Nous garantissons nos travaux d'étanchéité dix ans."] },
        { h2: "5. Carrelage et finitions", p: ["Le format du carrelage change la pose : un grand format demande un support parfaitement plan et plus de temps. Notre prix de pose standard couvre les formats jusqu'à 60 × 120 cm ; les très grands formats (90 × 90, 120 × 120) et les très petits sont chiffrés à part.", "Vous pouvez choisir votre carrelage dans le showroom de notre fournisseur à Bruxelles, et vos sanitaires où vous le souhaitez. Bon à savoir : un matériel que vous achetez vous-même est toujours à 21 % de TVA, alors qu'il peut passer à 6 % quand c'est nous qui le fournissons avec les travaux."] },
        { h2: "6. En appartement, prévenez le syndic", p: ["En copropriété, les travaux bruyants, l'accès aux colonnes d'eau communes et l'évacuation des gravats dépendent souvent du syndic ou du règlement d'ordre intérieur. On vous dit quoi lui demander avant de fixer une date."] },
        { h2: "7. Le planning", p: ["On réserve une date de chantier une fois le devis signé et l'acompte versé, au plus tard trois semaines avant le début : c'est ce qui nous permet de commander le matériel et de bloquer l'équipe. La durée dépend de l'ampleur des travaux, elle est fixée avant le début du chantier."] }
      ],
      faq: [
        { q: "La TVA est-elle à 6 % pour une rénovation de salle de bain ?", a: "Oui, si le logement a au moins 10 ans et reste principalement une habitation privée. Le taux réduit couvre la main-d'œuvre et le matériel fourni par l'entreprise ; le matériel que vous achetez vous-même reste à 21 %." },
        { q: "Puis-je acheter mes sanitaires moi-même ?", a: "Oui. On vous donne les dimensions et les contraintes à respecter avant l'achat. La TVA sera simplement de 21 % sur ce matériel, et sa garantie passera par votre vendeur." },
        { q: "Une douche à l'italienne est-elle toujours possible ?", a: "Pas toujours de plain-pied : tout dépend de la pente possible vers l'évacuation et de l'épaisseur du plancher. On le vérifie pendant la visite. Si le plain-pied est impossible, un receveur extra-plat donne un résultat proche." },
        { q: "Quelle garantie sur l'étanchéité ?", a: "Nous garantissons nos travaux d'étanchéité de douche dix ans." },
        { q: "Parlez-vous néerlandais ?", a: "Oui. L'équipe répond en français, en néerlandais et en anglais, au téléphone comme sur chantier." }
      ],
      sources: [{ label: "SPF Finances — Rénover, taux de TVA", href: SPF_TVA.fr }]
    },
    nl: {
      title: "Een badkamer renoveren in Brussel: de stappen, en wat het verschil maakt",
      card: "Een badkamer renoveren: de stappen",
      seoTitle: "Badkamerrenovatie Brussel: stappen en tips | Apollon",
      seoDesc: "Afbraak, sanitair, elektriciteit, waterdichting, tegels: hoe een badkamerrenovatie in Brussel verloopt, en wat u nakijkt voor u tekent.",
      lead: "Een badkamer brengt bijna alle bouwvakken samen op een paar vierkante meter: sanitair, elektriciteit, waterdichting, tegels, schrijnwerk. Het is ook de ruimte waar een verborgen fout het duurst uitvalt, omdat ze pas onder de nieuwe tegels opduikt. Zo pakken we het bij Apollon aan, stap voor stap.",
      sections: [
        { h2: "1. Het plaatsbezoek en de offerte", p: ["Alles begint bij u thuis. We meten op en bekijken de wateraansluitingen en afvoeren, de elektrische kast, de ventilatie en de ondergrond van muren en vloer. Die punten, meer dan de oppervlakte, bepalen de prijs van een badkamer.", "De offerte volgt binnen 48 uur. Ze is forfaitair en per post uitgesplitst: u weet wat erin zit, en wat niet."] },
        { h2: "2. Afbraak en voorbereiding", p: ["We beschermen de vloeren en de doorgang naar de badkamer en verwijderen daarna de oude uitrusting, de tegels en zo nodig het pleisterwerk.", "Op dat moment ziet u de echte toestand: verroeste leidingen, een oud lek, een vochtige ondergrond. Dat pakt u beter nu aan dan onder nieuwe tegels."] },
        { h2: "3. Sanitair en elektriciteit, voor alles dichtgaat", p: ["Toevoer en afvoer worden vernieuwd of aangepast aan de nieuwe indeling. Voor een inloopdouche moet de afvoer voldoende afschot houden: vaak bepaalt die of een vloerdouche mogelijk is.", "Voor het AREI is een badkamer een aparte ruimte: de plaats van stopcontacten, verlichting en toestellen hangt af van hun afstand tot douche of bad, en de kringen worden beveiligd met een hooggevoelige differentieelschakelaar (30 mA). Moet de elektrische kast mee aangepast worden, dan is dit het moment."] },
        { h2: "4. Waterdichting, de stap die u daarna niet meer ziet", p: ["Tegels en voegen zijn op zich niet waterdicht. In de douchezone leggen we onder de tegels een doorlopende waterdichting (we werken met het systeem Schlüter-KERDI), met banden in de hoeken en manchetten rond de leidingen die door de wand gaan.", "Deze stap bepaalt hoe lang een badkamer meegaat. Op onze waterdichtingswerken geven we tien jaar garantie."] },
        { h2: "5. Tegels en afwerking", p: ["Het tegelformaat verandert de plaatsing: een groot formaat vraagt een perfect vlakke ondergrond en meer tijd. Onze standaardprijs voor plaatsing geldt tot 60 × 120 cm; zeer grote formaten (90 × 90, 120 × 120) en heel kleine formaten rekenen we apart.", "U kunt uw tegels kiezen in de showroom van onze leverancier in Brussel, en uw sanitair waar u wilt. Goed om weten: materiaal dat u zelf koopt, kost altijd 21 % btw, terwijl het aan 6 % kan als wij het samen met de werken leveren."] },
        { h2: "6. In een appartement: verwittig de syndicus", p: ["In een mede-eigendom hangen lawaaierige werken, de toegang tot de gemeenschappelijke waterkolommen en de afvoer van puin vaak af van de syndicus of het huishoudelijk reglement. We zeggen u wat u hem moet vragen voor we een datum vastleggen."] },
        { h2: "7. De planning", p: ["We reserveren een werfdatum zodra de offerte getekend is en het voorschot betaald, uiterlijk drie weken voor de start: zo kunnen we het materiaal bestellen en de ploeg vastleggen. De duur hangt af van de omvang van de werken en ligt vast voor de werf begint."] }
      ],
      faq: [
        { q: "Geldt 6 % btw voor een badkamerrenovatie?", a: "Ja, als de woning minstens 10 jaar oud is en hoofdzakelijk als privéwoning dient. Het verlaagde tarief geldt voor het werk en het materiaal dat de aannemer levert; materiaal dat u zelf koopt, blijft aan 21 %." },
        { q: "Mag ik mijn sanitair zelf kopen?", a: "Ja. We geven u vooraf de afmetingen en aandachtspunten. Op dat materiaal betaalt u wel 21 % btw, en de garantie loopt via uw verkoper." },
        { q: "Is een inloopdouche altijd mogelijk?", a: "Niet altijd gelijkvloers: dat hangt af van het mogelijke afschot naar de afvoer en de dikte van de vloer. We controleren het tijdens het plaatsbezoek. Lukt gelijkvloers niet, dan geeft een extra platte douchebak een vergelijkbaar resultaat." },
        { q: "Welke garantie geeft u op de waterdichting?", a: "Op onze waterdichtingswerken in de douche geven we tien jaar garantie." },
        { q: "Spreekt u Nederlands?", a: "Ja. Het team antwoordt in het Nederlands, Frans en Engels, aan de telefoon en op de werf." }
      ],
      sources: [{ label: "FOD Financiën — Verbouwen, btw-tarief", href: SPF_TVA.nl }]
    },
    en: {
      title: "Renovating a bathroom in Brussels: the steps, and what makes the difference",
      card: "Renovating a bathroom: the steps",
      seoTitle: "Bathroom renovation in Brussels: steps and tips | Apollon",
      seoDesc: "Demolition, plumbing, electrics, waterproofing, tiling: how a bathroom renovation in Brussels works, and what to check before you sign.",
      lead: "A bathroom brings almost every building trade together in a few square metres: plumbing, electrics, waterproofing, tiling, joinery. It is also the room where a hidden mistake costs the most, because you find it under brand-new tiles. Here is how we go about it at Apollon, step by step.",
      sections: [
        { h2: "1. The visit and the quote", p: ["It all starts at your home. We measure up and check the water supply and drainage, the fuse box, the ventilation and the condition of walls and floor. These points, more than the floor area, set the price of a bathroom.", "The quote follows within 48 hours. It is a fixed price, itemised line by line: you know what is included, and what is not."] },
        { h2: "2. Demolition and preparation", p: ["We protect the floors and the route to the bathroom, then remove the old fittings, the tiles and, where needed, the plaster.", "This is when the real condition shows: corroded pipes, an old leak, a damp substrate. Better to deal with it now than under new tiles."] },
        { h2: "3. Plumbing and electrics, before closing up", p: ["Supply and waste pipes are renewed or adapted to the new layout. For a level-access shower, the waste must keep enough fall: it often decides whether a walk-in shower is possible.", "Under the Belgian electrical code (RGIE), a bathroom is a special location: where sockets, lights and appliances go depends on their distance from the shower or bath, and the circuits are protected by a high-sensitivity residual current device (30 mA). If the fuse box needs upgrading, now is the time."] },
        { h2: "4. Waterproofing, the step you no longer see", p: ["Tiles and grout are not waterproof on their own. In the shower area we lay a continuous waterproofing membrane under the tiles (we use the Schlüter-KERDI system), with tapes in the corners and collars around the pipes going through the wall.", "This is the step that makes a bathroom last. We guarantee our waterproofing work for ten years."] },
        { h2: "5. Tiling and finishes", p: ["Tile size changes the laying: a large format needs a perfectly flat substrate and more time. Our standard laying price covers sizes up to 60 × 120 cm; very large formats (90 × 90, 120 × 120) and very small ones are priced separately.", "You can choose your tiles in our supplier's showroom in Brussels, and your sanitary ware wherever you like. Worth knowing: materials you buy yourself always carry 21% VAT, whereas they can drop to 6% when we supply them with the work."] },
        { h2: "6. In a flat, tell the building manager", p: ["In a co-ownership, noisy works, access to the shared water risers and rubble removal often depend on the managing agent (syndic) or the house rules. We tell you what to ask before setting a date."] },
        { h2: "7. The schedule", p: ["We book a start date once the quote is signed and the deposit paid, at the latest three weeks before the start: that lets us order the materials and reserve the team. The duration depends on the scope of the works and is set before the project starts."] }
      ],
      faq: [
        { q: "Is a bathroom renovation charged at 6% VAT?", a: "Yes, if the home is at least 10 years old and remains mainly a private dwelling. The reduced rate covers labour and materials supplied by the contractor; materials you buy yourself stay at 21%." },
        { q: "Can I buy my own sanitary ware?", a: "Yes. We give you the dimensions and constraints before you buy. VAT on those items will simply be 21%, and their warranty goes through your seller." },
        { q: "Is a walk-in shower always possible?", a: "Not always at floor level: it depends on the fall available to the waste and on the floor depth. We check during the visit. If level access is impossible, an ultra-slim shower tray gives a similar result." },
        { q: "What guarantee do you give on waterproofing?", a: "We guarantee our shower waterproofing work for ten years." },
        { q: "Do you speak English?", a: "Yes. The team answers in English, French and Dutch, on the phone and on site." }
      ],
      sources: [{ label: "FPS Finance — Renovating, VAT rate (French)", href: SPF_TVA.fr }]
    }
  },

  // ------------------------------------------------------------------ TVA 6 %
  {
    slug: "tva-6-renovation",
    img: "/uploads/apres1.jpg",
    gallery: [],
    related: ["renovation-interieure", "renovation-complete", "salle-de-bain"],
    date: "2026-11-25",
    fr: {
      title: "TVA à 6 % sur une rénovation : les conditions, sans jargon",
      card: "TVA à 6 % : les conditions",
      seoTitle: "TVA 6 % rénovation : les conditions en Belgique (2026)",
      seoDesc: "Logement de plus de 10 ans, usage privé, matériaux fournis par l'entreprise, agrandissement : les conditions de la TVA à 6 % selon le SPF Finances.",
      lead: "En rénovation, la différence entre 6 % et 21 % de TVA pèse souvent plus lourd que n'importe quelle prime. Les conditions sont simples, mais quelques détails font basculer un chantier à 21 %. Voici les règles du SPF Finances, et la façon dont nous les appliquons dans nos devis.",
      sections: [
        { h2: "Les quatre conditions", list: [
          "Le logement a au moins 10 ans. On compte entre l'année de première occupation, qui compte pour une année entière, et la date de la première facture des travaux, acompte compris.",
          "Après les travaux, il sert à plus de 50 % de logement privé. Un bureau à domicile ne pose pas de problème, tant que les travaux touchent au moins en partie la partie privée.",
          "Les travaux sont de la transformation, de la rénovation, de la réparation ou de l'entretien. Le simple nettoyage est exclu.",
          "Ils sont fournis et facturés directement à la personne qui occupe le logement : propriétaire, locataire ou usufruitier."
        ] },
        { h2: "Ce qui reste à 21 %", list: [
          "Les matériaux de construction que vous achetez vous-même, dans tous les cas.",
          "La démolition qui n'est pas suivie de travaux de rénovation, de réparation ou d'entretien.",
          "Les études et contrôles des architectes, géomètres et ingénieurs.",
          "Les travaux si importants qu'ils deviennent une nouvelle construction (voir ci-dessous)."
        ] },
        { h2: "Agrandissement : la règle de la moitié", p: ["Si vous agrandissez, la partie ancienne conservée doit représenter au moins la moitié de la surface totale après travaux, et la nouvelle partie doit former un tout avec l'ancienne. Les caves, greniers et garages intégrés entrent dans le calcul, pas une cave comblée ni une partie démolie.", "Même logique pour la structure : au moins 50 % de la longueur des éléments porteurs doit être conservée. Sinon, le chantier est considéré comme une nouvelle construction, à 21 %."] },
        { h2: "Ce que dit la facture", p: ["Depuis le 1er juillet 2022, l'entrepreneur doit indiquer sur la facture les éléments qui justifient le taux de 6 %, avec une mention légale : sans contestation écrite dans le mois, vous êtes présumé reconnaître que les conditions sont remplies. Si elles ne le sont pas, c'est vous qui devez la différence de TVA, avec les intérêts et les amendes.", "Si vous remarquez un taux incorrect, signalez-le par écrit à l'entrepreneur dans le mois qui suit la facture, de préférence par recommandé. Il doit vous remettre une facture corrigée."] },
        { h2: "Comment nous l'appliquons", p: ["Nos devis indiquent le taux applicable. Pour la TVA à 6 %, une clause reprend les conditions : en acceptant le devis, vous déclarez qu'elles sont remplies. En cas de doute (logement récent, gros agrandissement, usage mixte), on en parle avant de signer. Le SPF Finances répond aussi au 02 572 57 57."] }
      ],
      faq: [
        { q: "Un locataire peut-il bénéficier de la TVA à 6 % ?", a: "Oui. Les travaux doivent être fournis et facturés à la personne qui occupe le logement comme résidence privée : propriétaire, locataire ou usufruitier." },
        { q: "Les matériaux que j'achète moi-même sont-ils à 6 % ?", a: "Non. Les matériaux de construction que vous achetez vous-même sont toujours à 21 %. Ils peuvent passer à 6 % quand l'entreprise les fournit et les facture avec les travaux." },
        { q: "La démolition est-elle à 6 % ?", a: "Seulement si elle précède des travaux de rénovation, de réparation ou d'entretien. Une démolition seule est à 21 %." },
        { q: "Mon logement a presque 10 ans : dois-je attendre ?", a: "Le délai se calcule entre l'année de première occupation, comptée comme une année entière, et la date de la première facture, acompte compris. Selon les dates, il suffit parfois de décaler la première facture de quelques semaines. Vérifiez votre cas avec nous ou avec le SPF Finances." }
      ],
      sources: [{ label: "SPF Finances — Rénover, taux de TVA", href: SPF_TVA.fr }]
    },
    nl: {
      title: "6 % btw op een renovatie: de voorwaarden, zonder vakjargon",
      card: "6 % btw: de voorwaarden",
      seoTitle: "6 % btw renovatie: de voorwaarden in België (2026)",
      seoDesc: "Woning ouder dan 10 jaar, privégebruik, materiaal via de aannemer, uitbreiding: de voorwaarden voor 6 % btw bij renovatie, volgens de FOD Financiën.",
      lead: "Bij een renovatie weegt het verschil tussen 6 % en 21 % btw vaak zwaarder dan eender welke premie. De voorwaarden zijn eenvoudig, maar enkele details doen een werf naar 21 % kantelen. Dit zijn de regels van de FOD Financiën, en zo passen wij ze toe in onze offertes.",
      sections: [
        { h2: "De vier voorwaarden", list: [
          "De woning is minstens 10 jaar oud. U telt van het jaar van eerste ingebruikname, dat als een volledig jaar telt, tot de datum van de eerste factuur voor de werken, voorschot inbegrepen.",
          "Na de werken wordt ze voor meer dan 50 % als privéwoning gebruikt. Een thuiskantoor is geen probleem, zolang de werken minstens gedeeltelijk het privégedeelte betreffen.",
          "Het gaat om verbouwing, renovatie, herstelling of onderhoud. Gewone schoonmaak valt erbuiten.",
          "De werken worden rechtstreeks geleverd en gefactureerd aan wie de woning bewoont: eigenaar, huurder of vruchtgebruiker."
        ] },
        { h2: "Wat aan 21 % blijft", list: [
          "Bouwmaterialen die u zelf koopt, in alle gevallen.",
          "Afbraak die niet gevolgd wordt door renovatie, herstelling of onderhoud.",
          "Studies en controles door architecten, landmeters en ingenieurs.",
          "Werken die zo ingrijpend zijn dat ze als nieuwbouw gelden (zie hieronder)."
        ] },
        { h2: "Uitbreiding: de helftregel", p: ["Breidt u uit, dan moet het behouden oude deel minstens de helft van de totale oppervlakte na de werken uitmaken, en moet het nieuwe deel één geheel vormen met het oude. Ingebouwde kelders, zolders en garages tellen mee, een opgevulde kelder of een afgebroken deel niet.", "Voor de structuur geldt dezelfde logica: minstens 50 % van de lengte van de dragende elementen moet behouden blijven. Anders geldt de werf als nieuwbouw, aan 21 %."] },
        { h2: "Wat er op de factuur staat", p: ["Sinds 1 juli 2022 moet de aannemer op de factuur vermelden wat het tarief van 6 % rechtvaardigt, met een wettelijke vermelding: zonder schriftelijke betwisting binnen een maand wordt u geacht te erkennen dat aan de voorwaarden is voldaan. Is dat niet zo, dan betaalt u het btw-verschil, met intresten en boetes.", "Ziet u een fout tarief, meld het dan schriftelijk aan de aannemer binnen een maand na de factuur, liefst aangetekend. Hij moet u een verbeterde factuur bezorgen."] },
        { h2: "Hoe wij het toepassen", p: ["Onze offertes vermelden het toepasselijke tarief. Voor 6 % btw herneemt een clausule de voorwaarden: door de offerte te aanvaarden, verklaart u dat eraan voldaan is. Bij twijfel (recente woning, grote uitbreiding, gemengd gebruik) bespreken we het voor u tekent. De FOD Financiën antwoordt ook op 02 572 57 57."] }
      ],
      faq: [
        { q: "Kan een huurder 6 % btw krijgen?", a: "Ja. De werken moeten geleverd en gefactureerd worden aan wie de woning als privéwoning bewoont: eigenaar, huurder of vruchtgebruiker." },
        { q: "Zijn materialen die ik zelf koop aan 6 %?", a: "Nee. Bouwmaterialen die u zelf koopt, zijn altijd aan 21 %. Ze kunnen aan 6 % als de aannemer ze levert en samen met de werken factureert." },
        { q: "Is afbraak aan 6 %?", a: "Alleen als ze voorafgaat aan renovatie-, herstel- of onderhoudswerken. Afbraak alleen is aan 21 %." },
        { q: "Mijn woning is bijna 10 jaar oud: moet ik wachten?", a: "De termijn loopt van het jaar van eerste ingebruikname, als volledig jaar geteld, tot de datum van de eerste factuur, voorschot inbegrepen. Soms volstaat het de eerste factuur enkele weken op te schuiven. Bekijk uw geval met ons of met de FOD Financiën." }
      ],
      sources: [{ label: "FOD Financiën — Verbouwen, btw-tarief", href: SPF_TVA.nl }]
    },
    en: {
      title: "6% VAT on a renovation: the conditions, without the jargon",
      card: "6% VAT: the conditions",
      seoTitle: "6% VAT on renovation: the conditions in Belgium (2026)",
      seoDesc: "Home over 10 years old, private use, materials supplied by the contractor, extensions: the conditions for 6% VAT on renovation, per the FPS Finance.",
      lead: "In a renovation, the difference between 6% and 21% VAT often weighs more than any grant. The conditions are simple, but a few details tip a project into 21%. Here are the rules of the Belgian FPS Finance, and how we apply them in our quotes.",
      sections: [
        { h2: "The four conditions", list: [
          "The home is at least 10 years old. You count from the year of first occupation, which counts as a full year, to the date of the first invoice for the works, deposit included.",
          "After the works, it is used for more than 50% as a private dwelling. A home office is fine, as long as the works concern at least part of the private area.",
          "The works are conversion, renovation, repair or maintenance. Mere cleaning is excluded.",
          "They are supplied and invoiced directly to the person living in the home: owner, tenant or usufructuary."
        ] },
        { h2: "What stays at 21%", list: [
          "Building materials you buy yourself, in every case.",
          "Demolition not followed by renovation, repair or maintenance work.",
          "Studies and inspections by architects, surveyors and engineers.",
          "Works so extensive that they count as new construction (see below)."
        ] },
        { h2: "Extensions: the half rule", p: ["If you extend, the old part kept must make up at least half of the total floor area after the works, and the new part must form a single whole with the old one. Integrated cellars, lofts and garages count; a filled-in cellar or a demolished part does not.", "The same logic applies to the structure: at least 50% of the length of the load-bearing elements must be kept. Otherwise the project counts as new construction, at 21%."] },
        { h2: "What the invoice says", p: ["Since 1 July 2022, the contractor must state on the invoice what justifies the 6% rate, with a legal notice: without a written objection within one month, you are deemed to confirm that the conditions are met. If they are not, you owe the VAT difference, with interest and fines.", "If you spot a wrong rate, tell the contractor in writing within one month of the invoice, preferably by registered letter. They must issue a corrected invoice."] },
        { h2: "How we apply it", p: ["Our quotes state the applicable rate. For 6% VAT, a clause sets out the conditions: by accepting the quote, you declare that they are met. When in doubt (recent home, large extension, mixed use), we discuss it before you sign. The FPS Finance also answers on 02 572 57 57."] }
      ],
      faq: [
        { q: "Can a tenant benefit from 6% VAT?", a: "Yes. The works must be supplied and invoiced to the person living in the home as a private residence: owner, tenant or usufructuary." },
        { q: "Are materials I buy myself at 6%?", a: "No. Building materials you buy yourself are always at 21%. They can be at 6% when the contractor supplies them and invoices them with the work." },
        { q: "Is demolition at 6%?", a: "Only if it precedes renovation, repair or maintenance work. Demolition alone is at 21%." },
        { q: "My home is almost 10 years old: should I wait?", a: "The period runs from the year of first occupation, counted as a full year, to the date of the first invoice, deposit included. Sometimes moving the first invoice by a few weeks is enough. Check your case with us or with the FPS Finance." }
      ],
      sources: [{ label: "FPS Finance — Renovating, VAT rate (French)", href: SPF_TVA.fr }]
    }
  },

  // ------------------------------------------------------------------ humidité
  {
    slug: "humidite-mur-interieur",
    img: "/images/humidite-02-diagnostic.jpg",
    gallery: ["/images/humidite-01-avant-apres.jpg", "/images/humidite-03-sechage.jpg", "/images/humidite-04-enduit.jpg"],
    related: ["renovation-interieure", "toiture", "isolation-facade"],
    date: "2026-11-25",
    fr: {
      title: "Mur humide à l'intérieur : trouver la cause avant de refaire l'enduit",
      card: "Mur humide : trouver la cause",
      seoTitle: "Mur humide intérieur : causes et remise en état | Apollon",
      seoDesc: "Taches, salpêtre, peinture qui cloque : d'où vient l'humidité d'un mur intérieur, comment on la diagnostique et comment on remet le mur en état.",
      lead: "L'humidité dans un mur est un problème courant dans les maisons anciennes. L'erreur classique : repeindre ou réenduire sans traiter la cause. Quelques mois plus tard, la tache revient. Voici la méthode qu'on applique, avec un chantier réel en photos.",
      sections: [
        { h2: "D'où vient l'eau ?", p: ["Quatre causes reviennent le plus souvent, et elles ne se traitent pas de la même façon."], list: [
          "Une infiltration : l'eau vient de l'extérieur, par la toiture, une corniche, une façade fissurée, un joint de châssis ou un balcon. La tache grandit souvent après la pluie, près du plafond ou autour d'une fenêtre.",
          "Une fuite : une conduite d'eau ou une évacuation encastrée qui fuit. La tache s'étend même par temps sec.",
          "Des remontées capillaires : l'eau du sol monte dans le bas des murs. Elles laissent une bande humide en pied de mur, souvent avec des sels blancs (salpêtre).",
          "La condensation : l'humidité de l'air intérieur se dépose sur les parois froides. Elle se voit dans les angles, derrière les meubles et dans les pièces mal ventilées, souvent avec des moisissures."
        ] },
        { h2: "Le diagnostic décide de tout", p: ["On regarde où et quand la tache apparaît, on contrôle l'humidité du mur à différentes hauteurs, puis on vérifie l'extérieur : toiture, corniche, façade, descentes d'eau. Réenduire un mur alimenté par une fuite ou une infiltration ne sert à rien."] },
        { h2: "Traiter la cause d'abord", p: ["Une infiltration se règle à l'extérieur : toiture, corniche, façade ou joints. Une fuite, en réparant la conduite. La condensation, par une meilleure ventilation et, si le mur est froid, par l'isolation. Les remontées capillaires demandent un traitement spécifique du pied de mur.", "Comme nous faisons aussi la toiture et la façade, la même équipe peut traiter la cause et refaire la finition intérieure."] },
        { h2: "Remettre le mur en état", p: ["Sur le chantier en photo, l'enduit abîmé a été retiré jusqu'à la maçonnerie, le mur a séché, puis il a été réenduit et repeint. Le séchage est l'étape qu'on ne raccourcit pas : un enduit posé sur un mur encore humide cloque et se fissure.", "Pour la finition, on choisit un enduit et une peinture qui laissent respirer le mur."] },
        { h2: "Et les primes ?", p: ["À Bruxelles, la prime RENOLUTION pour les problèmes d'humidité n'est plus accessible pour des factures de 2025 ou de 2026. La TVA à 6 % s'applique en revanche si le logement a au moins 10 ans."] }
      ],
      faq: [
        { q: "Une peinture anti-humidité suffit-elle ?", a: "Non, pas seule : une peinture n'arrête pas l'arrivée d'eau, elle la masque quelques mois. On traite d'abord la cause, puis on finit avec des produits qui laissent respirer le mur." },
        { q: "Combien de temps faut-il laisser sécher le mur ?", a: "Ça dépend de l'épaisseur du mur, de la quantité d'eau et de la saison. On contrôle l'humidité avant de réenduire plutôt que de fixer un délai à l'avance." },
        { q: "La cause est dans les parties communes : que faire ?", a: "En copropriété, quand l'eau vient de la toiture, de la façade ou des colonnes communes, le syndic doit être associé. On peut lui transmettre notre constat et un devis." }
      ],
      sources: [{ label: "renolution.brussels — Primes et soutiens financiers", href: "https://renolution.brussels/fr/primes-et-soutiens-financiers" }, { label: "SPF Finances — Rénover, taux de TVA", href: SPF_TVA.fr }]
    },
    nl: {
      title: "Vochtige binnenmuur: eerst de oorzaak, dan pas het pleisterwerk",
      card: "Vochtige muur: de oorzaak vinden",
      seoTitle: "Vochtige binnenmuur: oorzaken en herstel | Apollon",
      seoDesc: "Vlekken, salpeter, bladderende verf: waar het vocht in een binnenmuur vandaan komt, hoe we het opsporen en hoe we de muur herstellen.",
      lead: "Vocht in een muur is een vaak voorkomend probleem in oudere woningen. De klassieke fout: overschilderen of opnieuw pleisteren zonder de oorzaak aan te pakken. Een paar maanden later is de vlek terug. Zo werken wij, met een echte werf in beeld.",
      sections: [
        { h2: "Waar komt het water vandaan?", p: ["Vier oorzaken komen het vaakst voor, en ze vragen elk een andere aanpak."], list: [
          "Insijpeling: het water komt van buiten, via het dak, een kroonlijst, een gebarsten gevel, een raamvoeg of een balkon. De vlek groeit vaak na regen, bij het plafond of rond een raam.",
          "Een lek: een ingebouwde waterleiding of afvoer die lekt. De vlek groeit ook bij droog weer.",
          "Opstijgend vocht: water uit de grond trekt in de onderkant van de muren. Het laat een vochtige strook onderaan de muur na, vaak met witte zouten (salpeter).",
          "Condensatie: vocht uit de binnenlucht slaat neer op koude wanden. U ziet het in hoeken, achter meubels en in slecht geventileerde ruimtes, vaak met schimmel."
        ] },
        { h2: "De diagnose bepaalt alles", p: ["We kijken waar en wanneer de vlek verschijnt, controleren het vocht in de muur op verschillende hoogtes, en bekijken dan de buitenkant: dak, kroonlijst, gevel, regenpijpen. Een muur opnieuw pleisteren terwijl een lek of insijpeling hem blijft voeden, heeft geen zin."] },
        { h2: "Eerst de oorzaak aanpakken", p: ["Insijpeling los je buiten op: dak, kroonlijst, gevel of voegen. Een lek door de leiding te herstellen. Condensatie met betere ventilatie en, als de muur koud is, met isolatie. Opstijgend vocht vraagt een specifieke behandeling van de muurvoet.", "Omdat we ook dak- en gevelwerken doen, kan hetzelfde team de oorzaak aanpakken en de binnenafwerking herstellen."] },
        { h2: "De muur herstellen", p: ["Op de werf in beeld werd het beschadigde pleisterwerk tot op het metselwerk verwijderd, liet men de muur drogen, en werd hij daarna opnieuw gepleisterd en geschilderd. Het drogen korten we nooit in: pleister op een nog vochtige muur gaat bladderen en scheuren.", "Voor de afwerking kiezen we pleister en verf die de muur laten ademen."] },
        { h2: "En de premies?", p: ["In Brussel is de RENOLUTION-premie voor vochtproblemen niet meer beschikbaar voor facturen uit 2025 of 2026. Het btw-tarief van 6 % geldt wel als de woning minstens 10 jaar oud is."] }
      ],
      faq: [
        { q: "Volstaat een vochtwerende verf?", a: "Nee, niet alleen: verf houdt het water niet tegen, ze verbergt het enkele maanden. We pakken eerst de oorzaak aan en werken daarna af met producten die de muur laten ademen." },
        { q: "Hoe lang moet de muur drogen?", a: "Dat hangt af van de dikte van de muur, de hoeveelheid water en het seizoen. We meten het vocht voor we opnieuw pleisteren, in plaats van vooraf een termijn vast te leggen." },
        { q: "De oorzaak zit in de gemeenschappelijke delen: wat nu?", a: "In een mede-eigendom moet de syndicus betrokken worden als het water van het dak, de gevel of de gemeenschappelijke kolommen komt. We kunnen hem onze vaststelling en een offerte bezorgen." }
      ],
      sources: [{ label: "renolution.brussels — Premies en financiële steun", href: "https://renolution.brussels/nl/financiele-steun-en-renolution-premies" }, { label: "FOD Financiën — Verbouwen, btw-tarief", href: SPF_TVA.nl }]
    },
    en: {
      title: "Damp interior wall: find the cause before replastering",
      card: "Damp wall: finding the cause",
      seoTitle: "Damp interior wall: causes and repair | Apollon",
      seoDesc: "Stains, salt deposits, blistering paint: where the damp in an interior wall comes from, how we diagnose it and how we restore the wall.",
      lead: "Damp walls are a common problem in older houses. The classic mistake: repainting or replastering without dealing with the cause. A few months later, the stain is back. Here is our method, with a real project in pictures.",
      sections: [
        { h2: "Where does the water come from?", p: ["Four causes come up most often, and each needs a different fix."], list: [
          "Penetrating damp: water comes in from outside, through the roof, a gutter, a cracked façade, a window joint or a balcony. The stain often grows after rain, near the ceiling or around a window.",
          "A leak: a concealed water or waste pipe that leaks. The stain spreads even in dry weather.",
          "Rising damp: ground water climbs into the base of the walls. It leaves a damp band at the bottom of the wall, often with white salts.",
          "Condensation: moisture from the indoor air settles on cold surfaces. It shows in corners, behind furniture and in poorly ventilated rooms, often with mould."
        ] },
        { h2: "The diagnosis decides everything", p: ["We look at where and when the stain appears, check the moisture in the wall at different heights, then inspect the outside: roof, gutter, façade, downpipes. Replastering a wall still fed by a leak or by penetrating water is pointless."] },
        { h2: "Fix the cause first", p: ["Penetrating damp is solved outside: roof, gutter, façade or joints. A leak, by repairing the pipe. Condensation, with better ventilation and, if the wall is cold, insulation. Rising damp needs a specific treatment at the base of the wall.", "Because we also do roofing and façades, the same team can deal with the cause and redo the interior finish."] },
        { h2: "Restoring the wall", p: ["On the project pictured, the damaged plaster was stripped back to the masonry, the wall was left to dry, then replastered and repainted. Drying is the step we never cut short: plaster on a wall that is still damp blisters and cracks.", "For the finish, we use plaster and paint that let the wall breathe."] },
        { h2: "What about grants?", p: ["In Brussels, the RENOLUTION grant for damp problems is no longer available for 2025 or 2026 invoices. 6% VAT does apply if the home is at least 10 years old."] }
      ],
      faq: [
        { q: "Is anti-damp paint enough?", a: "No, not on its own: paint does not stop the water, it hides it for a few months. We fix the cause first, then finish with products that let the wall breathe." },
        { q: "How long does the wall need to dry?", a: "It depends on the wall thickness, the amount of water and the season. We measure the moisture before replastering rather than setting a deadline in advance." },
        { q: "The cause is in the common parts: what now?", a: "In a co-ownership, when the water comes from the roof, the façade or the shared risers, the managing agent (syndic) must be involved. We can send them our findings and a quote." }
      ],
      sources: [{ label: "renolution.brussels — Grants and financial support (French)", href: "https://renolution.brussels/fr/primes-et-soutiens-financiers" }, { label: "FPS Finance — Renovating, VAT rate (French)", href: SPF_TVA.fr }]
    }
  }
];

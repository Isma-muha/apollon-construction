// Contenu et données du site Apollon Construction.
// GÉNÉRÉ par tools/compose-data.mjs à partir du contenu de l'ancien site (tools/_extract_*.json)
// et de textes rédigés pour les nouvelles pages. Modifier ce fichier directement est possible,
// mais relancer `node tools/compose-data.mjs` l'écrasera.

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.apollonconstruction.be";
export const LANGS = ["fr","nl","en"];
export const PHONE = "0499 89 60 86";
export const PHONE_HREF = "tel:+32499896086";
export const PHONES = [
 { num: "0499 89 60 86", href: "tel:+32499896086", wa: "https://wa.me/32499896086", codes: ["fr", "nl", "en"], langs: "Français · Nederlands · English", tag: "FR · NL · EN" }
];
export const WHATSAPP = "https://wa.me/32499896086";
export const phonesFor = (lang) => PHONES.filter((p) => p.codes.includes(lang));
export const EMAIL = "info@apollonconstruction.be";
export const ADDRESS = { street: "Oudesmidsestraat 20", zip: "1700", city: "Dilbeek" };
export const REVIEWS_URL = "https://share.google/aO4CXjZ8n3OlEY00c";
export const SOCIAL = { instagram: "https://www.instagram.com/apollon.construction", facebook: "https://www.facebook.com/profile.php?id=61570944591480", linkedin: "https://www.linkedin.com/company/apollon-construction" };
export const ZONES = ["Bruxelles-Ville","Ixelles","Uccle","Etterbeek","Auderghem","Woluwe-Saint-Lambert","Woluwe-Saint-Pierre","Forest","Molenbeek","Saint-Gilles","Anderlecht","Schaerbeek","Laeken","Jette","Dilbeek","Zaventem","Brabant wallon","Brabant flamand"];
export const ZONES_L = { fr: ZONES, nl: ["Brussel-Stad", "Elsene", "Ukkel", "Etterbeek", "Oudergem", "Sint-Lambrechts-Woluwe", "Sint-Pieters-Woluwe", "Vorst", "Molenbeek", "Sint-Gillis", "Anderlecht", "Schaarbeek", "Laken", "Jette", "Dilbeek", "Zaventem", "Waals-Brabant", "Vlaams-Brabant"], en: ["Brussels City", "Ixelles", "Uccle", "Etterbeek", "Auderghem", "Woluwe-Saint-Lambert", "Woluwe-Saint-Pierre", "Forest", "Molenbeek", "Saint-Gilles", "Anderlecht", "Schaerbeek", "Laeken", "Jette", "Dilbeek", "Zaventem", "Walloon Brabant", "Flemish Brabant"] };
export const REVIEWS = [
 {
  "name": "Mahmood Hussein",
  "badge": "Local Guide",
  "when": {
   "fr": "il y a 4 mois",
   "nl": "4 maanden geleden",
   "en": "4 months ago"
  },
  "text": {
   "fr": "Excellent service de la part d'Apollon Construction. Travail soigné, équipe ponctuelle et très professionnelle du début à la fin. Respect des délais et résultat impeccable. Je recommande vivement !",
   "nl": "Uitstekende service van Apollon Construction. Verzorgd werk, punctueel en zeer professioneel van begin tot einde. Naleving van de termijnen en onberispelijk resultaat. Ik beveel sterk aan!",
   "en": "Excellent service from Apollon Construction. Careful work, punctual and very professional team. Deadlines respected and impeccable result. Highly recommend!"
  }
 },
 {
  "name": "E.",
  "badge": "Local Guide",
  "when": {
   "fr": "il y a un an",
   "nl": "een jaar geleden",
   "en": "1 year ago"
  },
  "text": {
   "fr": "Top service ! Rapide et efficace. Panne électrique résolue en moins de 24h. Je recommande fortement !",
   "nl": "Top service! Snel en efficiënt. Elektrisch probleem opgelost binnen 24u. Ik beveel sterk aan!",
   "en": "Top service! Fast and efficient. Electrical issue solved in under 24h. Highly recommend!"
  }
 },
 {
  "name": "Leona Muhaxheri",
  "badge": "",
  "when": {
   "fr": "il y a 5 mois",
   "nl": "5 maanden geleden",
   "en": "5 months ago"
  },
  "text": {
   "fr": "Très satisfaite de leurs travaux et de leur professionnalisme. Merci pour votre travail.",
   "nl": "Zeer tevreden over hun werk en hun professionalisme. Dank u voor uw werk.",
   "en": "Very satisfied with their work and professionalism. Thank you."
  }
 }
];
export const SERVICES = [
 {
  "id": "renovation-interieure",
  "focus": "core",
  "primes": false,
  "img": "/images/chantier-renovation.jpg",
  "gallery": [
   "/images/chantier-renovation.jpg",
   "/images/humidite-04-enduit.jpg",
   "/uploads/apres1.jpg"
  ],
  "related": [
   "salle-de-bain",
   "electricite-rgie",
   "renovation-complete"
  ],
  "name": {
   "fr": "Rénovation intérieure",
   "nl": "Binnenrenovatie",
   "en": "Interior renovation"
  },
  "tag": {
   "fr": "Plafonnage, humidité, peinture, sols",
   "nl": "Pleisterwerk, vocht, schilderwerk, vloeren",
   "en": "Plastering, damp, painting, flooring"
  },
  "intro": {
   "fr": "Appartement à rafraîchir avant une location, maison à remettre à neuf, mur qui s'effrite à cause de l'humidité : Apollon Construction s'occupe du plafonnage, de la peinture, des sols et des finitions, avec une seule équipe du début à la fin.",
   "nl": "Een appartement opfrissen vóór verhuur, een woning volledig vernieuwen, een muur die afbrokkelt door vocht: Apollon Construction verzorgt het pleisterwerk, het schilderwerk, de vloeren en de afwerking, met één team van begin tot einde.",
   "en": "A flat to refresh before renting it out, a house to bring back to new, a wall crumbling because of damp: Apollon Construction takes care of plastering, painting, flooring and finishing, with one team from start to finish."
  },
  "includes": {
   "fr": [
    "Plafonnage et enduits murs et plafonds, rebouchage, lissage",
    "Traitement des murs humides : retrait de l'enduit, séchage, réenduisage",
    "Peinture intérieure murs, plafonds, boiseries",
    "Pose de sols : vinyle, stratifié, parquet, carrelage",
    "Faux plafonds et cloisons en plaques de plâtre, isolation acoustique",
    "Portes intérieures, plinthes, menuiseries",
    "Remise en état complète avant vente ou mise en location",
    "Coordination avec nos équipes salle de bain et électricité"
   ],
   "nl": [
    "Pleisterwerk muren en plafonds, opvullen, uitvlakken",
    "Behandeling van vochtige muren: pleister verwijderen, drogen, opnieuw pleisteren",
    "Binnenschilderwerk muren, plafonds, houtwerk",
    "Vloeren plaatsen: vinyl, laminaat, parket, tegels",
    "Verlaagde plafonds en gipskartonwanden, akoestische isolatie",
    "Binnendeuren, plinten, schrijnwerk",
    "Volledig opknappen vóór verkoop of verhuur",
    "Coördinatie met onze badkamer- en elektriciteitsteams"
   ],
   "en": [
    "Plastering of walls and ceilings, filling, skimming",
    "Damp wall treatment: stripping, drying, re-plastering",
    "Interior painting of walls, ceilings, woodwork",
    "Flooring: vinyl, laminate, parquet, tiles",
    "Plasterboard false ceilings and partitions, acoustic insulation",
    "Interior doors, skirting boards, joinery",
    "Full refurbishment before sale or letting",
    "Coordination with our bathroom and electrical teams"
   ]
  },
  "seoTitle": {
   "fr": "Rénovation intérieure à Bruxelles | Apollon Construction",
   "nl": "Binnenrenovatie in Brussel | Apollon Construction",
   "en": "Interior renovation in Brussels | Apollon Construction"
  },
  "seoDesc": {
   "fr": "Plafonnage, murs humides, peinture, sols, cloisons : rénovation intérieure à Bruxelles et en Brabant par une seule équipe. Devis gratuit sous 48 h.",
   "nl": "Pleisterwerk, vochtige muren, schilderwerk, vloeren, wanden: binnenrenovatie in Brussel en Brabant door één team. Gratis offerte binnen 48 u.",
   "en": "Plastering, damp walls, painting, flooring, partitions: interior renovation in Brussels and Brabant by one team. Free quote within 48 h."
  },
  "h1": {
   "fr": "Rénovation intérieure & finitions à Bruxelles",
   "nl": "Binnenrenovatie & afwerking in Brussel",
   "en": "Interior renovation & finishing in Brussels"
  },
  "badges": {
   "fr": [
    "Devis gratuit sous 48h",
    "Chantier propre, gravats évacués",
    "TVA 6 % si logement de plus de 10 ans",
    "Équipe bilingue FR/NL"
   ],
   "nl": [
    "Gratis offerte binnen 48u",
    "Propere werf, puin afgevoerd",
    "6 % btw voor woningen ouder dan 10 jaar",
    "Tweetalig team FR/NL"
   ],
   "en": [
    "Free quote within 48h",
    "Clean site, rubble removed",
    "6% VAT on homes older than 10 years",
    "Bilingual team FR/NL"
   ]
  },
  "includesTitle": {
   "fr": "Nos prestations de rénovation intérieure",
   "nl": "Onze diensten binnenrenovatie",
   "en": "Our interior renovation services"
  },
  "body": {
   "fr": [
    {
     "h2": "Humidité : on traite la cause, pas seulement la tache",
     "p": [
      "Un enduit gorgé d'humidité qui cloque ou s'effrite ne se répare pas avec une couche de peinture. Nous retirons l'enduit abîmé jusqu'à la brique, laissons le mur sécher le temps nécessaire, traitons la source (ventilation, infiltration, remontée capillaire) puis réenduisons et repeignons.",
      "Cela prend parfois plus de temps qu'un simple coup de rouleau. Mais c'est la seule façon d'obtenir un résultat qui tient."
     ]
    },
    {
     "h2": "Du petit chantier à la remise à neuf complète",
     "p": [
      "Une chambre à replâtrer, un salon à repeindre, un sol à poser avant l'arrivée d'un locataire ou un appartement entier à remettre en état : nous adaptons l'équipe à la taille du chantier. Dans les 19 communes de Bruxelles, en Brabant flamand et en Brabant wallon."
     ]
    }
   ],
   "nl": [
    {
     "h2": "Vocht: we pakken de oorzaak aan, niet alleen de vlek",
     "p": [
      "Een met vocht doordrongen pleisterlaag die blaast of afbrokkelt, herstel je niet met een laag verf. We verwijderen de beschadigde pleister tot op de baksteen, laten de muur de nodige tijd drogen, behandelen de bron (ventilatie, insijpeling, opstijgend vocht) en pleisteren en schilderen daarna opnieuw.",
      "Dat duurt soms langer dan een snelle rolbeurt. Maar het is de enige manier om een resultaat te krijgen dat blijft."
     ]
    },
    {
     "h2": "Van kleine werf tot volledige vernieuwing",
     "p": [
      "Een slaapkamer opnieuw bepleisteren, een woonkamer schilderen, een vloer leggen vóór een huurder intrekt of een volledig appartement opknappen: we passen het team aan de omvang van de werf aan. In de 19 Brusselse gemeenten, in Vlaams-Brabant en in Waals-Brabant."
     ]
    }
   ],
   "en": [
    {
     "h2": "Damp: we treat the cause, not just the stain",
     "p": [
      "Plaster soaked with moisture that blisters or crumbles cannot be fixed with a coat of paint. We strip the damaged plaster back to the brick, let the wall dry for as long as it needs, treat the source (ventilation, infiltration, rising damp), then re-plaster and repaint.",
      "It sometimes takes longer than a quick roller job. But it is the only way to get a result that lasts."
     ]
    },
    {
     "h2": "From a single room to a complete refurbishment",
     "p": [
      "A bedroom to re-plaster, a living room to repaint, a floor to lay before a tenant moves in or a whole flat to refurbish: we size the team to the job. Across the 19 municipalities of Brussels, Flemish Brabant and Walloon Brabant."
     ]
    }
   ]
  },
  "process": {
   "fr": [
    {
     "title": "Visite gratuite",
     "desc": "On regarde l'état des supports, l'humidité, la ventilation, et on écoute ce que vous voulez."
    },
    {
     "title": "Devis sous 48h",
     "desc": "Poste par poste : préparation, enduit, peinture, sols. Vous savez ce que vous payez."
    },
    {
     "title": "Travaux",
     "desc": "Sols et meubles protégés, pièce par pièce, gravats évacués chaque jour."
    },
    {
     "title": "Réception",
     "desc": "Contrôle ensemble, nettoyage de fin de chantier, garantie sur les travaux."
    }
   ],
   "nl": [
    {
     "title": "Gratis bezoek",
     "desc": "We bekijken de staat van de ondergrond, het vocht, de ventilatie, en luisteren naar wat u wilt."
    },
    {
     "title": "Offerte binnen 48u",
     "desc": "Post per post: voorbereiding, pleister, verf, vloeren. U weet wat u betaalt."
    },
    {
     "title": "Werken",
     "desc": "Vloeren en meubels beschermd, kamer per kamer, puin dagelijks afgevoerd."
    },
    {
     "title": "Oplevering",
     "desc": "Samen controleren, eindschoonmaak, garantie op de werken."
    }
   ],
   "en": [
    {
     "title": "Free site visit",
     "desc": "We look at the surfaces, the damp, the ventilation, and listen to what you want."
    },
    {
     "title": "Quote within 48h",
     "desc": "Itemised: preparation, plaster, paint, flooring. You know what you pay for."
    },
    {
     "title": "Works",
     "desc": "Floors and furniture protected, room by room, rubble removed daily."
    },
    {
     "title": "Handover",
     "desc": "Checked together, end-of-site cleaning, guarantee on the works."
    }
   ]
  },
  "faq": {
   "fr": [
    {
     "q": "Combien coûte un plafonnage ou une peinture à Bruxelles ?",
     "a": "Le prix dépend de la surface, de l'état des supports (fissures, humidité, ancien papier peint) et du niveau de finition. Nous venons voir gratuitement et remettons un devis poste par poste sous 48h."
    },
    {
     "q": "Faites-vous les petits chantiers, une seule pièce ?",
     "a": "Oui. Une chambre à replâtrer ou un salon à repeindre est un chantier comme un autre, avec le même soin."
    },
    {
     "q": "Comment savez-vous d'où vient l'humidité ?",
     "a": "Lors de la visite, nous regardons l'emplacement des traces, la ventilation, l'état des façades et des joints. Si un diagnostic plus poussé est nécessaire, nous vous le disons avant de commencer, pas après."
    },
    {
     "q": "Combien de temps faut-il laisser sécher un mur ?",
     "a": "Cela dépend de l'épaisseur du mur, de la saison et de la ventilation : de quelques semaines à plusieurs mois. Nous mesurons l'humidité avant de réenduire plutôt que de fixer une date à l'avance."
    },
    {
     "q": "Puis-je rester dans le logement pendant les travaux ?",
     "a": "Dans la plupart des cas, oui. Nous travaillons pièce par pièce, protégeons les sols et les meubles et évacuons les gravats chaque jour."
    },
    {
     "q": "Puis-je bénéficier de la TVA à 6 % ?",
     "a": "Oui si le logement a plus de 10 ans et est utilisé principalement comme habitation privée. Le taux réduit est appliqué sur la facture."
    }
   ],
   "nl": [
    {
     "q": "Wat kost pleisterwerk of schilderwerk in Brussel?",
     "a": "De prijs hangt af van de oppervlakte, de staat van de ondergrond (scheuren, vocht, oud behang) en het afwerkingsniveau. We komen gratis kijken en bezorgen binnen 48u een offerte post per post."
    },
    {
     "q": "Doen jullie ook kleine werven, één kamer?",
     "a": "Ja. Een slaapkamer opnieuw bepleisteren of een woonkamer schilderen is een werf zoals een andere, met dezelfde zorg."
    },
    {
     "q": "Hoe weten jullie waar het vocht vandaan komt?",
     "a": "Tijdens het bezoek bekijken we de plaats van de sporen, de ventilatie, de staat van de gevels en de voegen. Als een grondigere diagnose nodig is, zeggen we het u vóór we beginnen, niet erna."
    },
    {
     "q": "Hoe lang moet een muur drogen?",
     "a": "Dat hangt af van de dikte van de muur, het seizoen en de ventilatie: van enkele weken tot meerdere maanden. We meten het vochtgehalte vóór we opnieuw pleisteren in plaats van op voorhand een datum vast te leggen."
    },
    {
     "q": "Kan ik tijdens de werken in de woning blijven?",
     "a": "In de meeste gevallen wel. We werken kamer per kamer, beschermen vloeren en meubels en voeren het puin dagelijks af."
    },
    {
     "q": "Kom ik in aanmerking voor 6 % btw?",
     "a": "Ja, als de woning ouder is dan 10 jaar en hoofdzakelijk als privéwoning wordt gebruikt. Het verlaagde tarief wordt op de factuur toegepast."
    }
   ],
   "en": [
    {
     "q": "How much does plastering or painting cost in Brussels?",
     "a": "The price depends on the surface, the condition of the substrate (cracks, damp, old wallpaper) and the level of finish. We visit for free and send an itemised quote within 48h."
    },
    {
     "q": "Do you take on small jobs, a single room?",
     "a": "Yes. A bedroom to re-plaster or a living room to repaint is a job like any other, done with the same care."
    },
    {
     "q": "How do you know where the damp comes from?",
     "a": "During the visit we look at where the marks are, the ventilation, the condition of the facades and joints. If a more thorough diagnosis is needed, we tell you before starting, not after."
    },
    {
     "q": "How long does a wall need to dry?",
     "a": "It depends on the wall thickness, the season and the ventilation: from a few weeks to several months. We measure the moisture before re-plastering rather than fixing a date in advance."
    },
    {
     "q": "Can I stay in the home during the works?",
     "a": "In most cases, yes. We work room by room, protect floors and furniture and remove rubble every day."
    },
    {
     "q": "Can I get the 6% VAT rate?",
     "a": "Yes, if the home is more than 10 years old and mainly used as a private residence. The reduced rate is applied on the invoice."
    }
   ]
  },
  "caseStudy": {
   "fr": {
    "kicker": "Chantier récent",
    "h2": "Humidité : on a pris le temps",
    "p": "Sur ce chantier, l'enduit était gorgé d'humidité. Nous avons tout retiré jusqu'à la brique, laissé le mur sécher à nu tout l'été, puis réenduit. Prochaine étape : la peinture.",
    "images": [
     {
      "src": "/images/humidite-01-avant-apres.jpg",
      "alt": "Mur humide avant et après réenduisage — chantier Apollon Construction",
      "caption": "Avant / après enduit"
     },
     {
      "src": "/images/humidite-02-diagnostic.jpg",
      "alt": "Diagnostic : enduit gorgé d'humidité retiré jusqu'à la brique",
      "caption": "01 · Diagnostic — enduit retiré"
     },
     {
      "src": "/images/humidite-03-sechage.jpg",
      "alt": "Séchage du mur à nu pendant tout l'été avant réenduisage",
      "caption": "02 · Séchage — tout l'été"
     },
     {
      "src": "/images/humidite-04-enduit.jpg",
      "alt": "Murs réenduits, prêts pour la peinture",
      "caption": "03 · Enduit — murs réenduits"
     }
    ]
   },
   "nl": {
    "kicker": "Recente werf",
    "h2": "Vochtprobleem — zonder haast opgelost",
    "p": "Op deze werf was de pleisterlaag doordrongen van vocht. We hebben alles verwijderd tot op de baksteen, de muur de hele zomer laten drogen en daarna opnieuw gepleisterd. Volgende stap: schilderen.",
    "images": [
     {
      "src": "/images/humidite-01-avant-apres.jpg",
      "alt": "Vochtige muur vóór en na het pleisteren — werf Apollon Construction",
      "caption": "Vóór / na pleisterwerk"
     },
     {
      "src": "/images/humidite-02-diagnostic.jpg",
      "alt": "Diagnose: vochtige bepleistering volledig verwijderd tot op de baksteen",
      "caption": "01 · Diagnose — pleister verwijderd"
     },
     {
      "src": "/images/humidite-03-sechage.jpg",
      "alt": "De muur droogde de hele zomer vóór het plamuren",
      "caption": "02 · Drogen — de hele zomer"
     },
     {
      "src": "/images/humidite-04-enduit.jpg",
      "alt": "Opnieuw gepleisterde muren, klaar om te schilderen",
      "caption": "03 · Pleister — opnieuw gepleisterd"
     }
    ]
   },
   "en": {
    "kicker": "Recent project",
    "h2": "Damp: we took the time",
    "p": "On this project the plaster was soaked with moisture. We stripped everything back to the brick, let the bare wall dry all summer, then re-plastered. Next step: painting.",
    "images": [
     {
      "src": "/images/humidite-01-avant-apres.jpg",
      "alt": "Damp wall before and after re-plastering — Apollon Construction project",
      "caption": "Before / after plaster"
     },
     {
      "src": "/images/humidite-02-diagnostic.jpg",
      "alt": "Diagnosis: damp plaster stripped back to the brick",
      "caption": "01 · Diagnosis — plaster removed"
     },
     {
      "src": "/images/humidite-03-sechage.jpg",
      "alt": "Bare wall drying all summer before re-plastering",
      "caption": "02 · Drying — all summer"
     },
     {
      "src": "/images/humidite-04-enduit.jpg",
      "alt": "Re-plastered walls, ready for painting",
      "caption": "03 · Plaster — walls re-plastered"
     }
    ]
   }
  },
  "formOptions": {
   "fr": [
    "Rénovation intérieure",
    "Plafonnage / enduits",
    "Mur humide à traiter",
    "Peinture",
    "Pose de sol (vinyle, stratifié, parquet, carrelage)",
    "Remise en état avant location / vente",
    "Autre"
   ],
   "nl": [
    "Binnenrenovatie",
    "Pleisterwerk",
    "Vochtige muur te behandelen",
    "Schilderwerk",
    "Vloer plaatsen (vinyl, laminaat, parket, tegels)",
    "Opknappen vóór verhuur / verkoop",
    "Andere"
   ],
   "en": [
    "Interior renovation",
    "Plastering",
    "Damp wall to treat",
    "Painting",
    "Flooring (vinyl, laminate, parquet, tiles)",
    "Refurbishment before letting / sale",
    "Other"
   ]
  },
  "ctaTitle": {
   "fr": "Parlons de votre intérieur",
   "nl": "Laten we het over uw interieur hebben",
   "en": "Let's talk about your interior"
  },
  "ctaText": {
   "fr": "Réponse sous 24h, devis gratuit sous 48h. Quelques photos des pièces suffisent pour commencer.",
   "nl": "Antwoord binnen 24u, gratis offerte binnen 48u. Enkele foto's van de ruimtes volstaan om te beginnen.",
   "en": "Reply within 24h, free quote within 48h. A few photos of the rooms are enough to get started."
  }
 },
 {
  "id": "salle-de-bain",
  "focus": "core",
  "primes": false,
  "img": "/images/chantier-sdb-1.jpg",
  "gallery": [
   "/images/chantier-sdb-1.jpg",
   "/images/chantier-sdb-2.jpg"
  ],
  "related": [
   "electricite-rgie",
   "renovation-interieure",
   "cuisine"
  ],
  "name": {
   "fr": "Salle de bain",
   "nl": "Badkamer",
   "en": "Bathroom"
  },
  "tag": {
   "fr": "Douche à l'italienne, carrelage, plomberie",
   "nl": "Inloopdouche, tegels, sanitair",
   "en": "Walk-in shower, tiling, plumbing"
  },
  "intro": {
   "fr": "De la démolition au dernier joint de silicone, Apollon Construction rénove votre salle de bain de A à Z : douche à l'italienne, carrelage, plomberie, électricité, faux plafond et meuble-vasque. Un seul interlocuteur, un devis clair poste par poste, un chantier propre.",
   "nl": "Van de afbraak tot de laatste siliconenvoeg: Apollon Construction renoveert uw badkamer van A tot Z — inloopdouche, tegels, sanitair, elektriciteit, verlaagd plafond en badkamermeubel. Eén aanspreekpunt, een duidelijke offerte post per post, een propere werf.",
   "en": "From demolition to the last bead of silicone, Apollon Construction renovates your bathroom from A to Z: walk-in shower, tiling, plumbing, electrics, false ceiling and vanity unit. One contact person, a clear itemised quote, a clean site."
  },
  "includes": {
   "fr": [
    "Démolition et évacuation des gravats",
    "Plomberie : alimentation, évacuation, raccordements",
    "Douche à l'italienne ou receveur extra-plat, paroi vitrée",
    "Carrelage sol et murs, faïence, joints époxy sur demande",
    "Électricité conforme RGIE : prises, éclairage LED, sèche-serviettes",
    "Faux plafond avec spots encastrés, ventilation",
    "Meuble-vasque, miroir, robinetterie, WC suspendu",
    "Peinture, finitions et nettoyage de fin de chantier"
   ],
   "nl": [
    "Afbraak en afvoer van puin",
    "Sanitair: toevoer, afvoer, aansluitingen",
    "Inloopdouche of extra platte douchebak, glazen wand",
    "Vloer- en wandtegels, faience, epoxyvoegen op aanvraag",
    "Elektriciteit conform AREI: stopcontacten, LED-verlichting, handdoekradiator",
    "Verlaagd plafond met inbouwspots, ventilatie",
    "Badkamermeubel, spiegel, kraanwerk, hangtoilet",
    "Schilderwerk, afwerking en eindschoonmaak"
   ],
   "en": [
    "Demolition and rubble removal",
    "Plumbing: supply, drainage, connections",
    "Walk-in shower or ultra-flat tray, glass screen",
    "Floor and wall tiling, epoxy grout on request",
    "RGIE-compliant electrics: sockets, LED lighting, towel radiator",
    "False ceiling with recessed spots, ventilation",
    "Vanity unit, mirror, taps, wall-hung WC",
    "Painting, finishing and end-of-site cleaning"
   ]
  },
  "seoTitle": {
   "fr": "Rénovation salle de bain Bruxelles | Apollon Construction",
   "nl": "Badkamerrenovatie Brussel | Apollon Construction",
   "en": "Bathroom renovation Brussels | Apollon Construction"
  },
  "seoDesc": {
   "fr": "Salle de bain clé en main à Bruxelles : démolition, plomberie, électricité, carrelage, douche à l'italienne. Chantier propre, devis gratuit sous 48 h.",
   "nl": "Badkamer sleutel op de deur in Brussel: afbraak, sanitair, elektriciteit, tegelwerk, inloopdouche. Propere werf, gratis offerte binnen 48 u.",
   "en": "Turnkey bathroom in Brussels: demolition, plumbing, electrics, tiling, walk-in shower. Clean site, free quote within 48 h."
  },
  "h1": {
   "fr": "Rénovation de salle de bain à Bruxelles",
   "nl": "Badkamerrenovatie in Brussel",
   "en": "Bathroom renovation in Brussels"
  },
  "badges": {
   "fr": [
    "Devis gratuit sous 48h",
    "TVA 6 % si logement de plus de 10 ans",
    "Équipe propre, pas de sous-traitance",
    "RC Pro & garantie décennale"
   ],
   "nl": [
    "Gratis offerte binnen 48u",
    "6 % btw voor woningen ouder dan 10 jaar",
    "Eigen team, geen onderaanneming",
    "BA verzekerd & tienjarige garantie"
   ],
   "en": [
    "Free quote within 48h",
    "6% VAT on homes older than 10 years",
    "Own team, no subcontracting",
    "Liability insured & 10-year guarantee"
   ]
  },
  "includesTitle": {
   "fr": "Ce que comprend notre rénovation de salle de bain",
   "nl": "Wat onze badkamerrenovatie omvat",
   "en": "What our bathroom renovation includes"
  },
  "body": {
   "fr": [
    {
     "h2": "Une salle de bain clé en main, sans intermédiaire",
     "p": [
      "Beaucoup de rénovations de salle de bain traînent parce qu'il faut coordonner un plombier, un carreleur, un électricien et un plafonneur qui ne se parlent pas. Chez Apollon Construction, ces métiers font partie de la même équipe. Vous avez un seul contact, un seul planning, une seule facture.",
      "Nous intervenons dans les 19 communes de Bruxelles, en Brabant flamand et en Brabant wallon, pour les particuliers, les propriétaires bailleurs et les syndics."
     ]
    },
    {
     "h2": "Des choix qui tiennent dans le temps",
     "p": [
      "Une salle de bain se refait tous les quinze ou vingt ans. Ce qui compte, ce n'est pas seulement le carrelage que l'on voit, mais l'étanchéité sous la douche, la pente d'évacuation, la ventilation et les circuits électriques conformes au RGIE. C'est là que nous passons le plus de temps, parce que c'est là que les problèmes arrivent quand c'est mal fait."
     ]
    }
   ],
   "nl": [
    {
     "h2": "Een sleutel-op-de-deur badkamer, zonder tussenpersoon",
     "p": [
      "Veel badkamerrenovaties slepen aan omdat een loodgieter, een tegelzetter, een elektricien en een stukadoor op elkaar moeten wachten. Bij Apollon Construction zitten die vakmensen in hetzelfde team. U hebt één contactpersoon, één planning, één factuur.",
      "We werken in de 19 Brusselse gemeenten, in Vlaams-Brabant en in Waals-Brabant, voor particulieren, verhuurders en syndici."
     ]
    },
    {
     "h2": "Keuzes die blijven duren",
     "p": [
      "Een badkamer wordt om de vijftien à twintig jaar vernieuwd. Wat telt is niet alleen de tegel die u ziet, maar de waterdichting onder de douche, de afvoerhelling, de ventilatie en de elektrische kringen conform het AREI. Daar besteden we de meeste tijd aan, want daar ontstaan de problemen als het slecht gedaan is."
     ]
    }
   ],
   "en": [
    {
     "h2": "A turnkey bathroom, no middlemen",
     "p": [
      "Many bathroom renovations drag on because a plumber, a tiler, an electrician and a plasterer have to wait for each other. At Apollon Construction these trades are part of the same team. You get one contact, one schedule, one invoice.",
      "We work across the 19 municipalities of Brussels, Flemish Brabant and Walloon Brabant, for homeowners, landlords and building managers."
     ]
    },
    {
     "h2": "Choices that last",
     "p": [
      "A bathroom gets redone every fifteen or twenty years. What matters is not just the tiles you see, but the waterproofing under the shower, the drainage slope, the ventilation and RGIE-compliant electrical circuits. That is where we spend the most time, because that is where problems appear when it is done badly."
     ]
    }
   ]
  },
  "process": {
   "fr": [
    {
     "title": "Visite gratuite",
     "desc": "Nous venons mesurer la pièce, vérifier la plomberie existante et écouter ce que vous voulez."
    },
    {
     "title": "Devis sous 48h",
     "desc": "Un devis poste par poste : démolition, plomberie, carrelage, électricité, finitions. Rien de caché."
    },
    {
     "title": "Chantier",
     "desc": "Une seule équipe du début à la fin. Sols et parties communes protégés, gravats évacués."
    },
    {
     "title": "Réception & garantie",
     "desc": "On vérifie tout ensemble : étanchéité, évacuations, électricité. Garantie décennale."
    }
   ],
   "nl": [
    {
     "title": "Gratis bezoek",
     "desc": "We meten de ruimte op, controleren het bestaande sanitair en luisteren naar wat u wilt."
    },
    {
     "title": "Offerte binnen 48u",
     "desc": "Een offerte post per post: afbraak, sanitair, tegels, elektriciteit, afwerking. Niets verborgen."
    },
    {
     "title": "Werf",
     "desc": "Eén team van begin tot einde. Vloeren en gemene delen beschermd, puin afgevoerd."
    },
    {
     "title": "Oplevering & garantie",
     "desc": "We controleren alles samen: waterdichting, afvoeren, elektriciteit. Tienjarige garantie."
    }
   ],
   "en": [
    {
     "title": "Free site visit",
     "desc": "We measure the room, check the existing plumbing and listen to what you want."
    },
    {
     "title": "Quote within 48h",
     "desc": "An itemised quote: demolition, plumbing, tiling, electrics, finishing. Nothing hidden."
    },
    {
     "title": "Works",
     "desc": "One team from start to finish. Floors and common areas protected, rubble removed."
    },
    {
     "title": "Handover & guarantee",
     "desc": "We check everything together: waterproofing, drains, electrics. 10-year guarantee."
    }
   ]
  },
  "faq": {
   "fr": [
    {
     "q": "Combien coûte une rénovation de salle de bain à Bruxelles ?",
     "a": "Comptez 2 600 € par m² au sol, hors TVA, en gamme Standard. Exemple : à partir de 13 000 € pour 5 m². Le prix varie ensuite selon la gamme et les options : notre estimation en ligne le calcule en cinq questions. Il est confirmé par un devis sous 48h, après une visite gratuite et sans engagement."
    },
    {
     "q": "Puis-je bénéficier de la TVA à 6 % ?",
     "a": "Oui, si votre logement a plus de 10 ans et est utilisé principalement comme habitation privée. Le taux réduit est appliqué directement sur la facture."
    },
    {
     "q": "Combien de temps dure le chantier ?",
     "a": "Une salle de bain standard prend généralement deux à trois semaines, selon l'ampleur des travaux et les délais de livraison des matériaux. Le planning est fixé avant le début du chantier."
    },
    {
     "q": "Dois-je acheter les matériaux moi-même ?",
     "a": "Comme vous préférez. Vous pouvez choisir vos carrelages, meubles et robinetterie vous-même ou nous les faire fournir. Dans les deux cas, nous vous conseillons sur ce qui est adapté : format du carrelage, pente de la douche, étanchéité."
    },
    {
     "q": "Intervenez-vous dans les appartements en copropriété ?",
     "a": "Oui. Nous protégeons les parties communes, évacuons les gravats et respectons le règlement de copropriété (horaires, usage de l'ascenseur)."
    },
    {
     "q": "Ma salle de bain a des traces d'humidité, que faire ?",
     "a": "Nous traitons la cause avant de refaire les finitions : ventilation, étanchéité, enduit. Voir notre page rénovation intérieure et traitement de l'humidité."
    }
   ],
   "nl": [
    {
     "q": "Wat kost een badkamerrenovatie in Brussel?",
     "a": "Reken op € 2.600 per m² vloeroppervlakte, excl. btw, in het gamma Standaard. Voorbeeld: vanaf € 13.000 voor 5 m². Daarna hangt de prijs af van het gamma en de opties: onze online raming berekent hem in vijf vragen. We bevestigen de prijs met een offerte binnen 48u, na een gratis en vrijblijvend bezoek."
    },
    {
     "q": "Kom ik in aanmerking voor 6 % btw?",
     "a": "Ja, als uw woning ouder is dan 10 jaar en hoofdzakelijk als privéwoning wordt gebruikt. Het verlaagde tarief wordt rechtstreeks op de factuur toegepast."
    },
    {
     "q": "Hoe lang duren de werken?",
     "a": "Een standaard badkamer neemt doorgaans twee tot drie weken in beslag, afhankelijk van de omvang van de werken en de levertermijnen van de materialen. De planning wordt vóór de start vastgelegd."
    },
    {
     "q": "Moet ik de materialen zelf kopen?",
     "a": "Zoals u wilt. U kunt uw tegels, meubels en kraanwerk zelf kiezen of ze door ons laten leveren. In beide gevallen adviseren we u over wat geschikt is: tegelformaat, douchehelling, waterdichting."
    },
    {
     "q": "Werken jullie in appartementen in mede-eigendom?",
     "a": "Ja. We beschermen de gemene delen, voeren het puin af en respecteren het reglement van mede-eigendom (uren, gebruik van de lift)."
    },
    {
     "q": "Mijn badkamer vertoont vochtsporen, wat nu?",
     "a": "We pakken eerst de oorzaak aan voor we de afwerking vernieuwen: ventilatie, waterdichting, pleisterwerk. Zie onze pagina binnenrenovatie en vochtbehandeling."
    }
   ],
   "en": [
    {
     "q": "How much does a bathroom renovation cost in Brussels?",
     "a": "Allow €2,600 per m² of floor area, excl. VAT, in the Standard range. Example: from €13,000 for 5 m². The price then depends on the range and options: our online estimate works it out in five questions. It is confirmed by a quote within 48h, after a free visit with no commitment."
    },
    {
     "q": "Can I get the 6% VAT rate?",
     "a": "Yes, if your home is more than 10 years old and mainly used as a private residence. The reduced rate is applied directly on the invoice."
    },
    {
     "q": "How long do the works take?",
     "a": "A standard bathroom usually takes two to three weeks, depending on the scope and material delivery times. The schedule is fixed before the works start."
    },
    {
     "q": "Do I have to buy the materials myself?",
     "a": "As you prefer. You can choose your tiles, furniture and taps yourself or have us supply them. Either way we advise you on what works: tile format, shower slope, waterproofing."
    },
    {
     "q": "Do you work in apartment buildings?",
     "a": "Yes. We protect the common areas, remove the rubble and respect the building rules (hours, use of the lift)."
    },
    {
     "q": "My bathroom shows signs of damp, what should I do?",
     "a": "We treat the cause before redoing the finishes: ventilation, waterproofing, plaster. See our interior renovation and damp treatment page."
    }
   ]
  },
  "caseStudy": {
   "fr": null,
   "nl": null,
   "en": null
  },
  "formOptions": {
   "fr": [
    "Salle de bain complète",
    "Douche à l'italienne",
    "Carrelage sol et murs",
    "Plomberie & sanitaires",
    "Salle de douche / WC",
    "Autre"
   ],
   "nl": [
    "Volledige badkamer",
    "Inloopdouche",
    "Vloer- en wandtegels",
    "Sanitair & loodgieterij",
    "Doucheruimte / WC",
    "Andere"
   ],
   "en": [
    "Complete bathroom",
    "Walk-in shower",
    "Floor and wall tiling",
    "Plumbing & sanitary",
    "Shower room / WC",
    "Other"
   ]
  },
  "ctaTitle": {
   "fr": "Parlons de votre salle de bain",
   "nl": "Laten we het over uw badkamer hebben",
   "en": "Let's talk about your bathroom"
  },
  "ctaText": {
   "fr": "Réponse sous 24h, devis gratuit sous 48h. Envoyez-nous quelques photos et les dimensions de la pièce, on s'occupe du reste.",
   "nl": "Antwoord binnen 24u, gratis offerte binnen 48u. Stuur ons enkele foto's en de afmetingen van de ruimte, wij doen de rest.",
   "en": "Reply within 24h, free quote within 48h. Send us a few photos and the room dimensions, we take care of the rest."
  }
 },
 {
  "id": "electricite-rgie",
  "focus": "core",
  "primes": false,
  "img": "/uploads/realisations/el-hero.jpg",
  "gallery": [],
  "related": [
   "salle-de-bain",
   "renovation-interieure",
   "energie"
  ],
  "name": {
   "fr": "Électricité & RGIE",
   "nl": "Elektriciteit & AREI",
   "en": "Electrics & RGIE"
  },
  "tag": {
   "fr": "Mise en conformité, tableau, contrôle",
   "nl": "Conformering, zekeringkast, keuring",
   "en": "Compliance, panel, inspection"
  },
  "intro": {
   "fr": "Rapport de contrôle non conforme ? Vente ou achat d'une maison ? Installation vétuste ? Apollon Construction remet votre installation électrique aux normes du RGIE : tableau, différentiels, mise à la terre, circuits, schémas. Nous préparons le contrôle par l'organisme agréé et vous accompagnons jusqu'au rapport conforme.",
   "nl": "Niet-conform keuringsverslag? Verkoop of aankoop van een woning? Verouderde installatie? Apollon Construction brengt uw elektrische installatie in orde volgens het AREI: zekeringkast, differentieelschakelaars, aarding, kringen, schema's. We bereiden de keuring door het erkend organisme voor en begeleiden u tot het conforme verslag.",
   "en": "Non-compliant inspection report? Buying or selling a house? Outdated installation? Apollon Construction brings your electrical installation up to the Belgian RGIE standard: panel, RCDs, earthing, circuits, diagrams. We prepare the inspection by the approved body and support you until the report is compliant."
  },
  "includes": {
   "fr": [
    "Lecture du rapport de contrôle et chiffrage précis des infractions à corriger",
    "Remplacement ou mise à niveau du tableau électrique : différentiels 300 mA et 30 mA, disjoncteurs",
    "Mise à la terre, liaison équipotentielle, piquet de terre",
    "Circuits dédiés : machine à laver, four, plaques, pompe à chaleur, borne de recharge",
    "Rénovation complète d'installation, en monophasé ou en triphasé",
    "Schémas unifilaire et de position, dossier prêt pour l'organisme agréé",
    "Prise de rendez-vous et présence lors du contrôle (Vinçotte, ACEG, BTV…)",
    "Dépannage et diagnostic de panne"
   ],
   "nl": [
    "Lezen van het keuringsverslag en nauwkeurige begroting van de inbreuken",
    "Vervanging of upgrade van de zekeringkast: differentieelschakelaars 300 mA en 30 mA, automaten",
    "Aarding, equipotentiaalverbinding, aardingspin",
    "Aparte kringen: wasmachine, oven, kookplaat, warmtepomp, laadpaal",
    "Volledige renovatie van de installatie, monofasig of driefasig",
    "Eendraads- en situatieschema's, dossier klaar voor het erkend organisme",
    "Afspraak en aanwezigheid bij de keuring (Vinçotte, ACEG, BTV…)",
    "Depannage en diagnose van storingen"
   ],
   "en": [
    "Reading the inspection report and precise pricing of the violations to fix",
    "Replacing or upgrading the electrical panel: 300 mA and 30 mA RCDs, circuit breakers",
    "Earthing, equipotential bonding, earth rod",
    "Dedicated circuits: washing machine, oven, hob, heat pump, EV charger",
    "Full rewiring, single-phase or three-phase",
    "Single-line and location diagrams, file ready for the approved body",
    "Booking and attending the inspection (Vinçotte, ACEG, BTV…)",
    "Troubleshooting and fault diagnosis"
   ]
  },
  "seoTitle": {
   "fr": "Électricien & mise en conformité RGIE Bruxelles | Apollon",
   "nl": "Elektricien & AREI-keuring Brussel | Apollon Construction",
   "en": "Electrician & RGIE compliance Brussels | Apollon"
  },
  "seoDesc": {
   "fr": "Mise en conformité RGIE, tableau électrique, rénovation complète de l'installation à Bruxelles et en Brabant. Certificat garanti, devis sous 48 h.",
   "nl": "AREI-conformering, zekeringkast, volledige vernieuwing van de installatie in Brussel en Brabant. Keuringsattest gegarandeerd, offerte binnen 48 u.",
   "en": "RGIE compliance, fuse board, full rewiring in Brussels and Brabant. Inspection certificate guaranteed, quote within 48 h."
  },
  "h1": {
   "fr": "Mise en conformité électrique RGIE à Bruxelles",
   "nl": "Elektrische installatie conform AREI in Brussel",
   "en": "RGIE electrical compliance in Brussels"
  },
  "badges": {
   "fr": [
    "Réponse sous 24h",
    "Devis gratuit poste par poste",
    "Schémas unifilaire et de position fournis",
    "TVA 6 % si logement de plus de 10 ans"
   ],
   "nl": [
    "Antwoord binnen 24u",
    "Gratis offerte post per post",
    "Eendraads- en situatieschema's inbegrepen",
    "6 % btw voor woningen ouder dan 10 jaar"
   ],
   "en": [
    "Reply within 24h",
    "Free itemised quote",
    "Single-line and location diagrams included",
    "6% VAT on homes older than 10 years"
   ]
  },
  "includesTitle": {
   "fr": "Notre intervention",
   "nl": "Onze tussenkomst",
   "en": "What we do"
  },
  "body": {
   "fr": [
    {
     "h2": "Quand faut-il une mise en conformité RGIE ?",
     "p": [
      "À la vente d'une habitation dont l'installation électrique date d'avant le 1er octobre 1981, un contrôle par un organisme agréé est obligatoire. Si le rapport est non conforme, l'acheteur dispose de 18 mois à partir de l'acte pour faire réaliser les travaux et un nouveau contrôle.",
      "En dehors d'une vente, une mise en conformité s'impose après une rénovation lourde, lors d'une augmentation de puissance, si votre installation présente des infractions (absence de différentiel 30 mA pour la salle de bain, mise à la terre insuffisante, tableau sans schémas) ou simplement parce que le contrôle périodique de 25 ans arrive à échéance."
     ]
    },
    {
     "h2": "Ce qu'on vous dit clairement",
     "p": [
      "Un rapport non conforme ne veut pas dire tout refaire. Nous lisons le rapport point par point, séparons ce qui est obligatoire de ce qui est conseillé et chiffrons chaque poste. Vous décidez en connaissance de cause."
     ]
    }
   ],
   "nl": [
    {
     "h2": "Wanneer is een AREI-conformering nodig?",
     "p": [
      "Bij de verkoop van een woning waarvan de elektrische installatie dateert van vóór 1 oktober 1981 is een keuring door een erkend organisme verplicht. Is het verslag niet conform, dan heeft de koper 18 maanden vanaf de akte om de werken te laten uitvoeren en een nieuwe keuring te laten doen.",
      "Buiten een verkoop is een conformering nodig na een zware renovatie, bij een vermogensverhoging, als uw installatie inbreuken vertoont (geen differentieel van 30 mA voor de badkamer, onvoldoende aarding, zekeringkast zonder schema's) of gewoon omdat de periodieke keuring van 25 jaar vervalt."
     ]
    },
    {
     "h2": "Wat we u duidelijk zeggen",
     "p": [
      "Een niet-conform verslag betekent niet dat alles opnieuw moet. We lezen het verslag punt per punt, scheiden wat verplicht is van wat aangeraden is en begroten elke post. U beslist met kennis van zaken."
     ]
    }
   ],
   "en": [
    {
     "h2": "When do you need RGIE compliance work?",
     "p": [
      "When selling a home whose electrical installation dates from before 1 October 1981, an inspection by an approved body is mandatory. If the report is non-compliant, the buyer has 18 months from the deed to have the works done and a new inspection carried out.",
      "Outside a sale, compliance work is needed after a major renovation, when increasing the power supply, if your installation shows violations (no 30 mA RCD for the bathroom, insufficient earthing, panel without diagrams) or simply because the 25-year periodic inspection is due."
     ]
    },
    {
     "h2": "What we tell you plainly",
     "p": [
      "A non-compliant report does not mean redoing everything. We read the report point by point, separate what is mandatory from what is advisable and price each item. You decide with full knowledge."
     ]
    }
   ]
  },
  "process": {
   "fr": [
    {
     "title": "Envoyez le rapport",
     "desc": "Votre rapport de contrôle ou quelques photos du tableau suffisent pour une première estimation."
    },
    {
     "title": "Visite & devis sous 48h",
     "desc": "On vérifie sur place, on chiffre chaque infraction. Obligatoire et conseillé sont séparés."
    },
    {
     "title": "Travaux",
     "desc": "Planifiés avec vous, coupures réduites au minimum, chantier propre."
    },
    {
     "title": "Contrôle & rapport conforme",
     "desc": "Dossier et schémas prêts, rendez-vous avec l'organisme agréé, présence le jour J."
    }
   ],
   "nl": [
    {
     "title": "Stuur het verslag",
     "desc": "Uw keuringsverslag of enkele foto's van de kast volstaan voor een eerste inschatting."
    },
    {
     "title": "Bezoek & offerte binnen 48u",
     "desc": "We controleren ter plaatse en begroten elke inbreuk. Verplicht en aangeraden worden gescheiden."
    },
    {
     "title": "Werken",
     "desc": "Samen met u gepland, onderbrekingen tot een minimum beperkt, propere werf."
    },
    {
     "title": "Keuring & conform verslag",
     "desc": "Dossier en schema's klaar, afspraak met het erkend organisme, aanwezig op de dag zelf."
    }
   ],
   "en": [
    {
     "title": "Send the report",
     "desc": "Your inspection report or a few photos of the panel are enough for a first estimate."
    },
    {
     "title": "Visit & quote within 48h",
     "desc": "We check on site and price each violation. Mandatory and advisable are kept separate."
    },
    {
     "title": "Works",
     "desc": "Scheduled with you, power cuts kept to a minimum, clean site."
    },
    {
     "title": "Inspection & compliant report",
     "desc": "File and diagrams ready, appointment with the approved body, present on the day."
    }
   ]
  },
  "faq": {
   "fr": [
    {
     "q": "Qu'est-ce que le RGIE ?",
     "a": "Le Règlement Général sur les Installations Électriques est la réglementation belge qui fixe les règles de sécurité des installations électriques. Depuis le 1er juin 2020, il est organisé en trois Livres ; le Livre 1 concerne les installations domestiques."
    },
    {
     "q": "Le contrôle électrique est-il obligatoire ?",
     "a": "Oui dans plusieurs cas : vente d'un logement dont l'installation date d'avant 1981, nouvelle installation ou modification importante, augmentation de puissance, et contrôle périodique tous les 25 ans pour les installations domestiques."
    },
    {
     "q": "Combien de temps ai-je après l'achat pour me mettre en conformité ?",
     "a": "18 mois à partir de l'acte de vente pour faire réaliser les travaux et faire recontrôler l'installation par un organisme agréé."
    },
    {
     "q": "Faut-il refaire toute l'installation ?",
     "a": "Rarement. Souvent, corriger les infractions listées dans le rapport suffit : tableau, différentiels, mise à la terre, quelques circuits. Nous vous disons clairement ce qui est obligatoire et ce qui est simplement conseillé."
    },
    {
     "q": "Combien coûte une mise en conformité ?",
     "a": "Tout dépend du nombre d'infractions et de l'état de l'installation. Envoyez-nous le rapport de contrôle : nous chiffrons précisément chaque point, gratuitement et sans engagement."
    },
    {
     "q": "Faites-vous aussi le contrôle ?",
     "a": "Non : le contrôle doit être réalisé par un organisme agréé indépendant. Nous préparons le dossier et les schémas, prenons le rendez-vous si vous le souhaitez et sommes présents le jour du contrôle."
    },
    {
     "q": "Mon ancien tableau contient-il de l'amiante ?",
     "a": "Les anciens tableaux à plaque et certains appareillages en bakélite peuvent en contenir. Nous le signalons lors de la visite et organisons le retrait dans les règles avant les travaux."
    }
   ],
   "nl": [
    {
     "q": "Wat is het AREI?",
     "a": "Het Algemeen Reglement op de Elektrische Installaties is de Belgische reglementering die de veiligheidsregels voor elektrische installaties vastlegt. Sinds 1 juni 2020 bestaat het uit drie Boeken; Boek 1 betreft de huishoudelijke installaties."
    },
    {
     "q": "Is de elektrische keuring verplicht?",
     "a": "Ja, in meerdere gevallen: verkoop van een woning met een installatie van vóór 1981, nieuwe installatie of belangrijke wijziging, vermogensverhoging, en periodieke keuring om de 25 jaar voor huishoudelijke installaties."
    },
    {
     "q": "Hoeveel tijd heb ik na de aankoop om in orde te zijn?",
     "a": "18 maanden vanaf de verkoopakte om de werken te laten uitvoeren en de installatie opnieuw te laten keuren door een erkend organisme."
    },
    {
     "q": "Moet de hele installatie vernieuwd worden?",
     "a": "Zelden. Vaak volstaat het om de inbreuken uit het verslag weg te werken: kast, differentieelschakelaars, aarding, enkele kringen. We zeggen u duidelijk wat verplicht is en wat enkel aangeraden."
    },
    {
     "q": "Wat kost een conformering?",
     "a": "Dat hangt af van het aantal inbreuken en de staat van de installatie. Stuur ons het keuringsverslag: we begroten elk punt nauwkeurig, gratis en vrijblijvend."
    },
    {
     "q": "Doen jullie ook de keuring?",
     "a": "Nee: de keuring moet door een onafhankelijk erkend organisme gebeuren. Wij bereiden het dossier en de schema's voor, maken de afspraak als u dat wenst en zijn aanwezig op de dag van de keuring."
    },
    {
     "q": "Bevat mijn oude zekeringkast asbest?",
     "a": "Oude kasten met plaat en sommige bakelieten apparatuur kunnen asbest bevatten. We melden het tijdens het bezoek en organiseren de verwijdering volgens de regels vóór de werken."
    }
   ],
   "en": [
    {
     "q": "What is the RGIE?",
     "a": "The Règlement Général sur les Installations Électriques (AREI in Dutch) is the Belgian regulation setting the safety rules for electrical installations. Since 1 June 2020 it is organised in three Books; Book 1 covers domestic installations."
    },
    {
     "q": "Is the electrical inspection mandatory?",
     "a": "Yes, in several cases: sale of a home with an installation dating from before 1981, new installation or major modification, power increase, and periodic inspection every 25 years for domestic installations."
    },
    {
     "q": "How long do I have after buying to become compliant?",
     "a": "18 months from the deed of sale to have the works done and the installation re-inspected by an approved body."
    },
    {
     "q": "Do I have to rewire everything?",
     "a": "Rarely. Often fixing the violations listed in the report is enough: panel, RCDs, earthing, a few circuits. We tell you clearly what is mandatory and what is merely advisable."
    },
    {
     "q": "How much does compliance work cost?",
     "a": "It depends on the number of violations and the condition of the installation. Send us the inspection report: we price each point precisely, free of charge and without commitment."
    },
    {
     "q": "Do you also carry out the inspection?",
     "a": "No: the inspection must be carried out by an independent approved body. We prepare the file and diagrams, book the appointment if you wish and are present on inspection day."
    },
    {
     "q": "Does my old panel contain asbestos?",
     "a": "Old board-type panels and some bakelite equipment may contain asbestos. We flag it during the visit and organise proper removal before the works."
    }
   ]
  },
  "caseStudy": {
   "fr": null,
   "nl": null,
   "en": null
  },
  "formOptions": {
   "fr": [
    "Mise en conformité RGIE",
    "Nouveau tableau électrique",
    "Rénovation complète de l'installation",
    "Circuit dédié (four, machine à laver, borne, PAC)",
    "Dépannage électrique",
    "Autre"
   ],
   "nl": [
    "AREI-conformering",
    "Nieuwe zekeringkast",
    "Volledige renovatie van de installatie",
    "Aparte kring (oven, wasmachine, laadpaal, warmtepomp)",
    "Elektrische depannage",
    "Andere"
   ],
   "en": [
    "RGIE compliance",
    "New electrical panel",
    "Full rewiring",
    "Dedicated circuit (oven, washing machine, EV charger, heat pump)",
    "Electrical repair",
    "Other"
   ]
  },
  "ctaTitle": {
   "fr": "Envoyez-nous votre rapport de contrôle",
   "nl": "Stuur ons uw keuringsverslag",
   "en": "Send us your inspection report"
  },
  "ctaText": {
   "fr": "Réponse sous 24h. Chaque infraction est chiffrée séparément, vous savez exactement ce qui est obligatoire.",
   "nl": "Antwoord binnen 24u. Elke inbreuk wordt apart begroot, u weet precies wat verplicht is.",
   "en": "Reply within 24h. Each violation is priced separately, so you know exactly what is mandatory."
  }
 },
 {
  "id": "cuisine",
  "focus": "core",
  "primes": false,
  "img": "/uploads/apres3.jpg",
  "gallery": [
   "/uploads/apres4.jpg",
   "/images/chantier-cuisine.jpg",
   "/uploads/apres1.jpg"
  ],
  "related": [
   "renovation-interieure",
   "electricite-rgie",
   "salle-de-bain"
  ],
  "name": {
   "fr": "Cuisine",
   "nl": "Keuken",
   "en": "Kitchen"
  },
  "tag": {
   "fr": "Le cœur de la maison, repensé",
   "nl": "Het hart van het huis, herdacht",
   "en": "The heart of the home, rethought"
  },
  "intro": {
   "fr": "Ouverture sur le séjour, îlot central, nouveau plafond avec éclairage intégré, rangements optimisés : nous réalisons votre cuisine de A à Z, techniques comprises. Un seul interlocuteur du plan à la pose, un chantier protégé du premier au dernier jour.",
   "nl": "Open naar de leefruimte, centraal eiland, nieuw plafond met geïntegreerde verlichting, geoptimaliseerde opbergruimte: wij realiseren uw keuken van A tot Z, technieken inbegrepen. Eén aanspreekpunt van plan tot plaatsing, een beschermde werf van de eerste tot de laatste dag.",
   "en": "Opened onto the living room, central island, new ceiling with integrated lighting, optimised storage: we build your kitchen from A to Z, technical works included. One contact from plan to installation, a site protected from the first day to the last."
  },
  "includes": {
   "fr": [
    "Plans et implantation sur mesure, conseil sur les matériaux",
    "Démolition, évacuation, ouverture de murs (avec étude si porteur)",
    "Électricité conforme RGIE : circuits dédiés four, plaques, lave-vaisselle",
    "Plomberie, évacuation, raccordement gaz",
    "Faux plafond, spots encastrés, corniches, hotte encastrée",
    "Pose du mobilier et des plans de travail",
    "Crédence, carrelage ou parquet, peinture des murs",
    "Nettoyage de fin de chantier et réception ensemble"
   ],
   "nl": [
    "Plannen en indeling op maat, materiaaladvies",
    "Afbraak, afvoer, openen van muren (met studie indien dragend)",
    "Elektriciteit conform AREI: aparte kringen oven, kookplaat, vaatwasser",
    "Sanitair, afvoer, gasaansluiting",
    "Verlaagd plafond, inbouwspots, sierlijsten, inbouwdampkap",
    "Plaatsing van meubels en werkbladen",
    "Spatwand, tegels of parket, schilderwerk",
    "Eindschoonmaak en gezamenlijke oplevering"
   ],
   "en": [
    "Custom plans and layout, advice on materials",
    "Demolition, removal, opening of walls (with a study if load-bearing)",
    "RGIE-compliant electrics: dedicated circuits for oven, hob, dishwasher",
    "Plumbing, drainage, gas connection",
    "False ceiling, recessed spots, cornices, built-in hood",
    "Installation of units and worktops",
    "Splashback, tiles or parquet, wall painting",
    "End-of-site cleaning and joint handover"
   ]
  },
  "seoTitle": {
   "fr": "Rénovation de cuisine à Bruxelles | Apollon Construction",
   "nl": "Keukenrenovatie in Brussel | Apollon Construction",
   "en": "Kitchen renovation in Brussels | Apollon Construction"
  },
  "seoDesc": {
   "fr": "Cuisine équipée sur mesure à Bruxelles : démolition, électricité, plomberie, faux plafond, pose du mobilier, crédence, sol. Devis gratuit, TVA 6 %.",
   "nl": "Keuken op maat in Brussel: afbraak, elektriciteit, sanitair, verlaagd plafond, plaatsing meubels, spatwand, vloer. Gratis offerte, 6 % btw.",
   "en": "Bespoke fitted kitchen in Brussels: demolition, electrics, plumbing, false ceiling, unit installation, splashback, flooring. Free quote, 6% VAT."
  },
  "h1": {
   "fr": "Rénovation de cuisine à Bruxelles",
   "nl": "Keukenrenovatie in Brussel",
   "en": "Kitchen renovation in Brussels"
  },
  "badges": {
   "fr": [
    "Devis gratuit sous 48h",
    "TVA 6 % si logement de plus de 10 ans",
    "Électricité conforme RGIE",
    "Équipe propre, pas de sous-traitance"
   ],
   "nl": [
    "Gratis offerte binnen 48u",
    "6 % btw voor woningen ouder dan 10 jaar",
    "Elektriciteit conform AREI",
    "Eigen team, geen onderaanneming"
   ],
   "en": [
    "Free quote within 48h",
    "6% VAT on homes older than 10 years",
    "RGIE-compliant electrics",
    "Own team, no subcontracting"
   ]
  },
  "includesTitle": {
   "fr": "Ce que comprend notre rénovation de cuisine",
   "nl": "Wat onze keukenrenovatie omvat",
   "en": "What our kitchen renovation includes"
  },
  "body": {
   "fr": [
    {
     "h2": "La cuisine, c'est d'abord de la technique",
     "p": [
      "Ce qu'on voit — les façades, le plan de travail, la crédence — représente la moitié du travail. L'autre moitié est derrière : les circuits électriques dédiés, les arrivées et évacuations d'eau au bon endroit, l'extraction de la hotte, un plafond qui intègre proprement l'éclairage. C'est ce qui fait qu'une cuisine se vit bien pendant vingt ans, et c'est là que nous passons le plus de temps.",
      "Nous coordonnons électricien, plombier, plafonneur et menuisier dans la même équipe : un seul planning, une seule facture, personne qui se renvoie la responsabilité."
     ]
    },
    {
     "h2": "Vous avez déjà commandé votre cuisine ? Très bien.",
     "p": [
      "Beaucoup de clients choisissent leurs meubles chez un cuisiniste et nous confient la préparation de la pièce et la pose : démolition, techniques, plafond, sol, peinture, puis montage. Nous travaillons à partir de leur plan et vérifions les raccordements avant la livraison, pour que tout tombe juste le jour du montage."
     ]
    }
   ],
   "nl": [
    {
     "h2": "Een keuken is eerst en vooral techniek",
     "p": [
      "Wat u ziet — de fronten, het werkblad, de spatwand — is de helft van het werk. De andere helft zit erachter: aparte elektrische kringen, water op de juiste plaats, de afzuiging van de dampkap, een plafond dat de verlichting netjes integreert. Dat maakt dat een keuken twintig jaar goed meegaat, en daar besteden we de meeste tijd aan.",
      "Wij coördineren elektricien, loodgieter, stukadoor en schrijnwerker in hetzelfde team: één planning, één factuur, niemand die de verantwoordelijkheid doorschuift."
     ]
    },
    {
     "h2": "Uw keuken al besteld? Prima.",
     "p": [
      "Veel klanten kiezen hun meubels bij een keukenzaak en vertrouwen ons de voorbereiding van de ruimte en de plaatsing toe: afbraak, technieken, plafond, vloer, schilderwerk, daarna montage. We werken op basis van hun plan en controleren de aansluitingen vóór de levering, zodat alles klopt op de dag van de montage."
     ]
    }
   ],
   "en": [
    {
     "h2": "A kitchen is technical work first",
     "p": [
      "What you see — the fronts, the worktop, the splashback — is half the job. The other half is behind it: dedicated electrical circuits, water supply and drainage in the right place, hood extraction, a ceiling that integrates the lighting cleanly. That is what makes a kitchen pleasant to live in for twenty years, and where we spend the most time.",
      "We coordinate the electrician, plumber, plasterer and joiner within the same team: one schedule, one invoice, nobody passing the buck."
     ]
    },
    {
     "h2": "Already ordered your kitchen? Perfect.",
     "p": [
      "Many clients choose their units from a kitchen retailer and entrust us with preparing the room and installing: demolition, technical works, ceiling, floor, painting, then assembly. We work from their plan and check the connections before delivery, so everything fits on installation day."
     ]
    }
   ]
  },
  "process": {
   "fr": [
    {
     "title": "Visite gratuite",
     "desc": "On mesure la pièce, on vérifie les arrivées d'eau, l'électricité, l'extraction, et on écoute ce que vous voulez."
    },
    {
     "title": "Devis sous 48h",
     "desc": "Poste par poste : démolition, électricité, plomberie, plafond, pose, finitions. Rien de caché."
    },
    {
     "title": "Chantier",
     "desc": "Une seule équipe. Mobilier et plans de travail protégés, gravats évacués, coupures d'eau et d'électricité planifiées."
    },
    {
     "title": "Réception",
     "desc": "Tout est testé ensemble : électricité, eau, hotte, éclairage. Garantie sur les travaux."
    }
   ],
   "nl": [
    {
     "title": "Gratis bezoek",
     "desc": "We meten de ruimte op, controleren water, elektriciteit en afzuiging, en luisteren naar wat u wilt."
    },
    {
     "title": "Offerte binnen 48u",
     "desc": "Post per post: afbraak, elektriciteit, sanitair, plafond, plaatsing, afwerking. Niets verborgen."
    },
    {
     "title": "Werf",
     "desc": "Eén team. Meubels en werkbladen beschermd, puin afgevoerd, onderbrekingen van water en stroom gepland."
    },
    {
     "title": "Oplevering",
     "desc": "Alles wordt samen getest: elektriciteit, water, dampkap, verlichting. Garantie op de werken."
    }
   ],
   "en": [
    {
     "title": "Free site visit",
     "desc": "We measure the room, check water, electrics and extraction, and listen to what you want."
    },
    {
     "title": "Quote within 48h",
     "desc": "Itemised: demolition, electrics, plumbing, ceiling, installation, finishes. Nothing hidden."
    },
    {
     "title": "Works",
     "desc": "One team. Units and worktops protected, rubble removed, water and power cuts planned."
    },
    {
     "title": "Handover",
     "desc": "Everything is tested together: electrics, water, hood, lighting. Guarantee on the works."
    }
   ]
  },
  "faq": {
   "fr": [
    {
     "q": "Combien coûte une rénovation de cuisine à Bruxelles ?",
     "a": "Tout dépend de ce qui change : une pose et des finitions coûtent bien moins qu'une ouverture de mur avec déplacement des techniques. Nous ne donnons pas de prix au m² : nous venons gratuitement, puis remettons un devis poste par poste sous 48h."
    },
    {
     "q": "Combien de temps dure le chantier ?",
     "a": "Une cuisine avec techniques à déplacer prend en général deux à quatre semaines, montage compris. Le planning est fixé avant le début et intègre les délais de livraison de vos meubles."
    },
    {
     "q": "Pouvez-vous ouvrir le mur entre la cuisine et le séjour ?",
     "a": "Oui. Si le mur est porteur, une étude de stabilité est nécessaire et nous la coordonnons ; le devis le précise avant que vous décidiez."
    },
    {
     "q": "Faites-vous uniquement la pose de meubles achetés ailleurs ?",
     "a": "Oui, à condition de préparer la pièce nous-mêmes (techniques, plafond, sol) pour garantir le résultat. Nous travaillons à partir du plan de votre cuisiniste."
    },
    {
     "q": "Puis-je bénéficier de la TVA à 6 % ?",
     "a": "Oui si le logement a plus de 10 ans et sert principalement d'habitation privée. Le taux réduit s'applique aux travaux ; le mobilier fourni séparément reste à 21 %."
    }
   ],
   "nl": [
    {
     "q": "Wat kost een keukenrenovatie in Brussel?",
     "a": "Dat hangt af van wat er verandert: plaatsing en afwerking kosten veel minder dan een muur openen en de technieken verplaatsen. We geven geen prijs per m²: we komen gratis langs en bezorgen binnen 48u een offerte post per post."
    },
    {
     "q": "Hoe lang duren de werken?",
     "a": "Een keuken met te verplaatsen technieken duurt doorgaans twee tot vier weken, montage inbegrepen. De planning wordt vóór de start vastgelegd en houdt rekening met de levertermijn van uw meubels."
    },
    {
     "q": "Kunnen jullie de muur tussen keuken en leefruimte openen?",
     "a": "Ja. Als de muur dragend is, is een stabiliteitsstudie nodig en coördineren wij die; de offerte vermeldt dit vóór u beslist."
    },
    {
     "q": "Plaatsen jullie ook enkel meubels die elders gekocht zijn?",
     "a": "Ja, op voorwaarde dat we de ruimte zelf voorbereiden (technieken, plafond, vloer) om het resultaat te garanderen. We werken op basis van het plan van uw keukenzaak."
    },
    {
     "q": "Kom ik in aanmerking voor 6 % btw?",
     "a": "Ja, als de woning ouder is dan 10 jaar en hoofdzakelijk als privéwoning dient. Het verlaagde tarief geldt voor de werken; apart geleverde meubels blijven aan 21 %."
    }
   ],
   "en": [
    {
     "q": "How much does a kitchen renovation cost in Brussels?",
     "a": "It depends on what changes: installation and finishes cost far less than opening a wall and moving the services. We don't quote per m²: we visit for free, then send an itemised quote within 48h."
    },
    {
     "q": "How long do the works take?",
     "a": "A kitchen with services to move usually takes two to four weeks, assembly included. The schedule is fixed before the start and includes your units' delivery time."
    },
    {
     "q": "Can you open the wall between the kitchen and the living room?",
     "a": "Yes. If the wall is load-bearing, a structural study is required and we coordinate it; the quote states this before you decide."
    },
    {
     "q": "Do you only install units bought elsewhere?",
     "a": "Yes, provided we prepare the room ourselves (services, ceiling, floor) to guarantee the result. We work from your retailer's plan."
    },
    {
     "q": "Can I get the 6% VAT rate?",
     "a": "Yes, if the home is more than 10 years old and mainly used as a private residence. The reduced rate applies to the works; units supplied separately stay at 21%."
    }
   ]
  },
  "caseStudy": {
   "fr": {
    "kicker": "Chantier récent",
    "h2": "Cuisine — plafond, éclairage et peinture",
    "p": "Nouveau plafond avec caisson lumineux intégré, spots encastrés, corniches, climatisation intégrée et mise en peinture complète des murs. Mobilier et plans de travail protégés du premier au dernier jour.",
    "images": [
     {
      "src": "/uploads/avant3.jpg",
      "alt": "Cuisine avant travaux — plafond à refaire, murs à peindre",
      "caption": "Avant — plafond et murs"
     },
     {
      "src": "/uploads/apres1.jpg",
      "alt": "Cuisine après travaux — caisson lumineux et spots encastrés",
      "caption": "Après — plafond, spots, peinture"
     },
     {
      "src": "/uploads/avant4.jpg",
      "alt": "Chantier en cours — protections et préparation du plafond",
      "caption": "Pendant — protections en place"
     },
     {
      "src": "/uploads/apres3.jpg",
      "alt": "Cuisine terminée, vue depuis la porte",
      "caption": "Après — vue d'ensemble"
     }
    ]
   },
   "nl": {
    "kicker": "Recente werf",
    "h2": "Keuken — plafond, verlichting en schilderwerk",
    "p": "Nieuw plafond met geïntegreerde lichtkoof, inbouwspots, sierlijsten, ingebouwde airco en volledig schilderwerk van de muren. Meubels en werkbladen beschermd van de eerste tot de laatste dag.",
    "images": [
     {
      "src": "/uploads/avant3.jpg",
      "alt": "Keuken vóór de werken — plafond te vernieuwen, muren te schilderen",
      "caption": "Vóór — plafond en muren"
     },
     {
      "src": "/uploads/apres1.jpg",
      "alt": "Keuken na de werken — lichtkoof en inbouwspots",
      "caption": "Na — plafond, spots, schilderwerk"
     },
     {
      "src": "/uploads/avant4.jpg",
      "alt": "Werf in uitvoering — beschermingen en voorbereiding van het plafond",
      "caption": "Tijdens — beschermingen geplaatst"
     },
     {
      "src": "/uploads/apres3.jpg",
      "alt": "Afgewerkte keuken, zicht vanaf de deur",
      "caption": "Na — overzicht"
     }
    ]
   },
   "en": {
    "kicker": "Recent project",
    "h2": "Kitchen — ceiling, lighting and painting",
    "p": "New ceiling with integrated light box, recessed spots, cornices, built-in air conditioning and full repainting of the walls. Units and worktops protected from the first day to the last.",
    "images": [
     {
      "src": "/uploads/avant3.jpg",
      "alt": "Kitchen before works — ceiling to redo, walls to paint",
      "caption": "Before — ceiling and walls"
     },
     {
      "src": "/uploads/apres1.jpg",
      "alt": "Kitchen after works — light box and recessed spots",
      "caption": "After — ceiling, spots, painting"
     },
     {
      "src": "/uploads/avant4.jpg",
      "alt": "Works in progress — protections and ceiling preparation",
      "caption": "During — protections in place"
     },
     {
      "src": "/uploads/apres3.jpg",
      "alt": "Finished kitchen, view from the door",
      "caption": "After — overview"
     }
    ]
   }
  },
  "formOptions": {
   "fr": [
    "Cuisine complète",
    "Préparation + pose de cuisine",
    "Ouverture de mur",
    "Plafond, éclairage, peinture",
    "Autre"
   ],
   "nl": [
    "Volledige keuken",
    "Voorbereiding + plaatsing keuken",
    "Muur openen",
    "Plafond, verlichting, schilderwerk",
    "Andere"
   ],
   "en": [
    "Complete kitchen",
    "Preparation + kitchen installation",
    "Wall opening",
    "Ceiling, lighting, painting",
    "Other"
   ]
  },
  "ctaTitle": {
   "fr": "Parlons de votre cuisine",
   "nl": "Laten we het over uw keuken hebben",
   "en": "Let's talk about your kitchen"
  },
  "ctaText": {
   "fr": "Réponse sous 24h, devis gratuit sous 48h. Envoyez-nous le plan ou quelques photos de la pièce.",
   "nl": "Antwoord binnen 24u, gratis offerte binnen 48u. Stuur ons het plan of enkele foto's van de ruimte.",
   "en": "Reply within 24h, free quote within 48h. Send us the plan or a few photos of the room."
  }
 },
 {
  "id": "renovation-complete",
  "focus": "core",
  "primes": false,
  "img": "/uploads/avant5.jpg",
  "gallery": [
   "/uploads/apres1.jpg",
   "/images/chantier-renovation.jpg"
  ],
  "related": [
   "renovation-interieure",
   "salle-de-bain",
   "cuisine"
  ],
  "name": {
   "fr": "Rénovation complète",
   "nl": "Totaalrenovatie",
   "en": "Complete renovation"
  },
  "tag": {
   "fr": "Clé en main, avant vente ou location",
   "nl": "Sleutel op de deur, vóór verkoop of verhuur",
   "en": "Turnkey, before sale or letting"
  },
  "intro": {
   "fr": "Appartement à remettre à neuf avant une vente ou une location, maison à rénover de A à Z, bureau à transformer : nous pilotons l'ensemble du projet — démolition, techniques, plafonnage, sols, peinture, salle de bain, cuisine — avec une seule équipe et un seul numéro à appeler.",
   "nl": "Een appartement opknappen vóór verkoop of verhuur, een woning van A tot Z renoveren, een kantoor verbouwen: wij sturen het volledige project — afbraak, technieken, pleisterwerk, vloeren, schilderwerk, badkamer, keuken — met één team en één nummer om te bellen.",
   "en": "A flat to refurbish before a sale or letting, a house to renovate from A to Z, an office to transform: we run the whole project — demolition, services, plastering, flooring, painting, bathroom, kitchen — with one team and one number to call."
  },
  "includes": {
   "fr": [
    "Démolition, évacuation et mise en conformité",
    "Électricité RGIE, plomberie et chauffage",
    "Plafonnage, faux plafonds, cloisons",
    "Sols : carrelage, parquet, vinyle, stratifié",
    "Salle de bain et cuisine, techniques comprises",
    "Peinture et finitions",
    "Planning détaillé, suivi hebdomadaire, reporting photo",
    "Réception ensemble, garantie décennale, service après-vente"
   ],
   "nl": [
    "Afbraak, afvoer en conformiteit",
    "Elektriciteit AREI, sanitair en verwarming",
    "Pleisterwerk, verlaagde plafonds, wanden",
    "Vloeren: tegels, parket, vinyl, laminaat",
    "Badkamer en keuken, technieken inbegrepen",
    "Schilderwerk en afwerking",
    "Gedetailleerde planning, wekelijkse opvolging, fotorapportering",
    "Gezamenlijke oplevering, tienjarige garantie, dienst na verkoop"
   ],
   "en": [
    "Demolition, removal and compliance",
    "RGIE electrics, plumbing and heating",
    "Plastering, false ceilings, partitions",
    "Flooring: tiles, parquet, vinyl, laminate",
    "Bathroom and kitchen, services included",
    "Painting and finishes",
    "Detailed schedule, weekly follow-up, photo reporting",
    "Joint handover, ten-year guarantee, after-sales service"
   ]
  },
  "seoTitle": {
   "fr": "Rénovation complète clé en main Bruxelles | Apollon",
   "nl": "Totaalrenovatie sleutel op de deur Brussel | Apollon",
   "en": "Turnkey complete renovation Brussels | Apollon"
  },
  "seoDesc": {
   "fr": "Appartement, maison ou bureau remis à neuf à Bruxelles et en Brabant : tous les corps de métier, un seul interlocuteur. Devis gratuit sous 48 h.",
   "nl": "Appartement, woning of kantoor volledig vernieuwd in Brussel en Brabant: alle vakmannen, één aanspreekpunt. Gratis offerte binnen 48 u.",
   "en": "Apartment, house or office fully renovated in Brussels and Brabant: all trades, one point of contact. Free quote within 48 h."
  },
  "h1": {
   "fr": "Rénovation complète et coordination de chantier à Bruxelles",
   "nl": "Totaalrenovatie en werfcoördinatie in Brussel",
   "en": "Complete renovation and project management in Brussels"
  },
  "badges": {
   "fr": [
    "Un seul interlocuteur",
    "Planning remis avant le démarrage",
    "Reporting photo régulier",
    "TVA 6 % si logement de plus de 10 ans"
   ],
   "nl": [
    "Eén aanspreekpunt",
    "Planning vóór de start",
    "Regelmatige fotorapportering",
    "6 % btw voor woningen ouder dan 10 jaar"
   ],
   "en": [
    "One point of contact",
    "Schedule provided before the start",
    "Regular photo reporting",
    "6% VAT on homes older than 10 years"
   ]
  },
  "includesTitle": {
   "fr": "Ce que comprend une rénovation complète",
   "nl": "Wat een totaalrenovatie omvat",
   "en": "What a complete renovation includes"
  },
  "body": {
   "fr": [
    {
     "h2": "Un seul interlocuteur, un seul planning, une seule facture",
     "p": [
      "Une rénovation complète mobilise cinq ou six métiers. Quand ils dépendent d'entreprises différentes, le chantier s'arrête chaque fois que l'un attend l'autre. Chez Apollon Construction, ces métiers font partie de la même équipe et sont coordonnés par une seule personne, qui vous fait un point régulier avec photos.",
      "Vous savez qui appeler, vous savez où en est le chantier, et le devis poste par poste vous dit exactement ce que vous payez."
     ]
    },
    {
     "h2": "Avant une vente ou une mise en location",
     "p": [
      "Propriétaires bailleurs, agents immobiliers, promoteurs : nous remettons en état rapidement — peinture, sols, salle de bain, mise en conformité électrique — pour que le bien se loue ou se vende au meilleur prix. Gestion multi-lots et tarifs partenaires pour les collaborations régulières."
     ]
    }
   ],
   "nl": [
    {
     "h2": "Eén aanspreekpunt, één planning, één factuur",
     "p": [
      "Een totaalrenovatie mobiliseert vijf of zes vakgebieden. Wanneer die van verschillende bedrijven afhangen, valt de werf stil telkens de ene op de andere wacht. Bij Apollon Construction zitten die vakmensen in hetzelfde team en worden ze gecoördineerd door één persoon, die u regelmatig een stand van zaken met foto's bezorgt.",
      "U weet wie te bellen, u weet hoever de werf staat, en de offerte post per post zegt u precies wat u betaalt."
     ]
    },
    {
     "h2": "Vóór een verkoop of verhuur",
     "p": [
      "Verhuurders, vastgoedmakelaars, promotoren: wij knappen snel op — schilderwerk, vloeren, badkamer, elektrische conformering — zodat het pand tegen de beste prijs verhuurd of verkocht wordt. Multi-lot beheer en partnertarieven voor regelmatige samenwerking."
     ]
    }
   ],
   "en": [
    {
     "h2": "One contact, one schedule, one invoice",
     "p": [
      "A complete renovation involves five or six trades. When they belong to different companies, the site stops every time one waits for another. At Apollon Construction these trades are part of the same team and coordinated by one person, who gives you regular updates with photos.",
      "You know who to call, you know where the site stands, and the itemised quote tells you exactly what you pay."
     ]
    },
    {
     "h2": "Before a sale or letting",
     "p": [
      "Landlords, estate agents, developers: we refurbish quickly — painting, flooring, bathroom, electrical compliance — so the property lets or sells at the best price. Multi-unit management and partner rates for regular collaborations."
     ]
    }
   ]
  },
  "process": {
   "fr": null,
   "nl": null,
   "en": null
  },
  "faq": {
   "fr": [
    {
     "q": "Combien de temps dure une rénovation complète ?",
     "a": "De quatre à douze semaines pour un appartement, selon la surface et l'ampleur des techniques. Le planning est remis avant le démarrage et fait l'objet d'un engagement contractuel."
    },
    {
     "q": "Faut-il un architecte ?",
     "a": "Pas pour une rénovation sans modification de structure ni de façade. Si un permis ou une étude de stabilité est nécessaire (mur porteur, extension), nous vous le disons dès la visite et travaillons avec votre architecte ou le nôtre."
    },
    {
     "q": "Puis-je habiter le logement pendant les travaux ?",
     "a": "Pour une rénovation complète, c'est rarement confortable : plusieurs pièces sont ouvertes en même temps. Nous vous le disons franchement après la visite, et nous organisons le phasage quand c'est possible."
    },
    {
     "q": "Travaillez-vous avec les agences et les syndics ?",
     "a": "Oui. Remise en état entre deux locataires, parties communes, gestion de plusieurs lots : un interlocuteur dédié et des tarifs partenaires sur volume."
    },
    {
     "q": "Puis-je bénéficier de la TVA à 6 % ?",
     "a": "Oui si le logement a plus de 10 ans et est utilisé principalement comme habitation privée. Le taux réduit est appliqué sur la facture."
    }
   ],
   "nl": [
    {
     "q": "Hoe lang duurt een totaalrenovatie?",
     "a": "Vier tot twaalf weken voor een appartement, afhankelijk van de oppervlakte en de omvang van de technieken. De planning wordt vóór de start bezorgd en is contractueel bindend."
    },
    {
     "q": "Is een architect nodig?",
     "a": "Niet voor een renovatie zonder wijziging van structuur of gevel. Als een vergunning of stabiliteitsstudie nodig is (dragende muur, uitbreiding), zeggen we het u bij het bezoek en werken we met uw architect of de onze."
    },
    {
     "q": "Kan ik in de woning blijven tijdens de werken?",
     "a": "Bij een totaalrenovatie is dat zelden comfortabel: meerdere ruimtes liggen tegelijk open. We zeggen het u eerlijk na het bezoek en organiseren een fasering waar mogelijk."
    },
    {
     "q": "Werken jullie met makelaars en syndici?",
     "a": "Ja. Opknappen tussen twee huurders, gemene delen, beheer van meerdere loten: een vast aanspreekpunt en partnertarieven op volume."
    },
    {
     "q": "Kom ik in aanmerking voor 6 % btw?",
     "a": "Ja, als de woning ouder is dan 10 jaar en hoofdzakelijk als privéwoning wordt gebruikt. Het verlaagde tarief wordt op de factuur toegepast."
    }
   ],
   "en": [
    {
     "q": "How long does a complete renovation take?",
     "a": "Four to twelve weeks for a flat, depending on the surface and the extent of the services. The schedule is provided before the start and is contractually binding."
    },
    {
     "q": "Do I need an architect?",
     "a": "Not for a renovation without structural or façade changes. If a permit or structural study is needed (load-bearing wall, extension), we tell you at the visit and work with your architect or ours."
    },
    {
     "q": "Can I live in the home during the works?",
     "a": "For a complete renovation it is rarely comfortable: several rooms are open at the same time. We tell you frankly after the visit and phase the works where possible."
    },
    {
     "q": "Do you work with agencies and building managers?",
     "a": "Yes. Refurbishment between two tenants, common areas, several units: a dedicated contact and partner rates on volume."
    },
    {
     "q": "Can I get the 6% VAT rate?",
     "a": "Yes, if the home is more than 10 years old and mainly used as a private residence. The reduced rate is applied on the invoice."
    }
   ]
  },
  "caseStudy": {
   "fr": null,
   "nl": null,
   "en": null
  },
  "formOptions": {
   "fr": [
    "Rénovation complète d'appartement",
    "Rénovation complète de maison",
    "Remise en état avant location / vente",
    "Bureau / commerce",
    "Autre"
   ],
   "nl": [
    "Totaalrenovatie appartement",
    "Totaalrenovatie woning",
    "Opknappen vóór verhuur / verkoop",
    "Kantoor / handelszaak",
    "Andere"
   ],
   "en": [
    "Complete flat renovation",
    "Complete house renovation",
    "Refurbishment before letting / sale",
    "Office / shop",
    "Other"
   ]
  },
  "ctaTitle": {
   "fr": "Parlons de votre projet",
   "nl": "Laten we het over uw project hebben",
   "en": "Let's talk about your project"
  },
  "ctaText": {
   "fr": "Réponse sous 24h, visite gratuite, devis détaillé sous 48h. Un plan et quelques photos suffisent pour commencer.",
   "nl": "Antwoord binnen 24u, gratis plaatsbezoek, gedetailleerde offerte binnen 48u. Een plan en enkele foto's volstaan om te beginnen.",
   "en": "Reply within 24h, free site visit, detailed quote within 48h. A plan and a few photos are enough to get started."
  }
 },
 {
  "id": "isolation-facade",
  "focus": "secondary",
  "primes": true,
  "img": "/images/ite-chantier.jpg",
  "gallery": [
   "/images/chantier-facade-1.jpg",
   "/images/chantier-facade-2.jpg",
   "/images/chantier-ardoise-1.jpg"
  ],
  "related": [
   "toiture",
   "energie",
   "renovation-complete"
  ],
  "name": {
   "fr": "Isolation & façade",
   "nl": "Isolatie & gevel",
   "en": "Insulation & façade"
  },
  "tag": {
   "fr": "ITE, ravalement, enduit de finition",
   "nl": "BUI, bepleistering, afwerkingslaag",
   "en": "EWI, rendering, finish coat"
  },
  "intro": {
   "fr": "L'isolation thermique par l'extérieur (ITE) est la solution la plus efficace pour rénover votre bâtiment sans perdre de surface habitable. Apollon Construction intervient sur tous types de façades à Bruxelles et en Brabant.",
   "nl": "Buitenmuurisolatie (BUI) is de meest efficiënte oplossing om uw gebouw te renoveren zonder binnenoppervlak te verliezen. Apollon Construction werkt op alle types gevels in Brussel en Brabant.",
   "en": "External wall insulation (EWI) is the most effective solution to renovate your building without losing interior floor space. Apollon Construction works on all types of facades in Brussels and Brabant."
  },
  "includes": {
   "fr": [
    "Diagnostic gratuit sur site",
    "Panneaux EPS, laine de roche ou liège certifiés",
    "Enduit de finition ou bardage bois/composite",
    "Suppression totale des ponts thermiques",
    "Primes jusqu'à 75€/m²",
    "Garantie décennale"
   ],
   "nl": [
    "Gratis diagnose ter plaatse",
    "Gecertificeerde EPS, steenwol of kurk panelen",
    "Afwerkingsbepleistering of hout/composiet bekleding",
    "Volledige eliminatie van koudebruggen",
    "Premies tot 75€/m²",
    "Tienjarige garantie"
   ],
   "en": [
    "Free on-site diagnosis",
    "Certified EPS, rock wool or cork panels",
    "Finish render or timber/composite cladding",
    "Complete elimination of thermal bridges",
    "Grants up to €75/m²",
    "Decennial guarantee"
   ]
  },
  "seoTitle": {
   "fr": "Isolation de façade (ITE) Bruxelles | Apollon Construction",
   "nl": "Gevelisolatie (buitenisolatie) Brussel | Apollon",
   "en": "External wall insulation Brussels | Apollon Construction"
  },
  "seoDesc": {
   "fr": "Isolation par l'extérieur, crépi et rénovation de façade à Bruxelles et en Brabant. Primes régionales, devis gratuit sous 48 h.",
   "nl": "Buitenisolatie, crepi en gevelrenovatie in Brussel en Brabant. Begeleiding bij regionale premies, gratis offerte binnen 48 u.",
   "en": "External insulation, render and façade renovation in Brussels and Brabant. Regional grants, free quote within 48 h."
  },
  "h1": {
   "fr": "Isolation de façade & ravalement à Bruxelles",
   "nl": "Gevelisolatie & bepleistering in Brussel",
   "en": "Facade insulation & rendering in Brussels"
  },
  "badges": {
   "fr": [
    "Diagnostic gratuit sur site",
    "Devis sous 48h",
    "Partenaire Batibouw+",
    "Garantie décennale"
   ],
   "nl": [
    "Gratis diagnose ter plaatse",
    "Offerte binnen 48u",
    "Partner Batibouw+",
    "Tienjarige garantie"
   ],
   "en": [
    "Free on-site diagnosis",
    "Quote within 48h",
    "Batibouw+ partner",
    "Ten-year guarantee"
   ]
  },
  "includesTitle": {
   "fr": "Ce que comprend ce service",
   "nl": "Wat deze dienst omvat",
   "en": "What this service includes"
  },
  "body": {
   "fr": [
    {
     "h2": "Isoler sans perdre un mètre carré",
     "p": [
      "Nos équipes posent des panneaux isolants (EPS, laine de roche ou liège) directement sur votre façade existante, puis appliquent un enduit de finition ou un bardage. Résultat : zéro pont thermique, aucune perte de surface intérieure.",
      "Vous bénéficiez de primes régionales : jusqu'à 75€/m² en Wallonie et en Flandre. Apollon Construction vous aide dans les démarches administratives."
     ]
    }
   ],
   "nl": [
    {
     "h2": "Isoleren zonder een vierkante meter te verliezen",
     "p": [
      "Onze teams plaatsen isolatiepanelen (EPS, steenwol of kurk) op uw bestaande gevel, daarna een afwerkingsbepleistering of gevelbekleding. Resultaat: geen koudebruggen, geen verlies van binnenruimte.",
      "U profiteert van regionale premies: tot 75€/m² in Wallonië en Vlaanderen. Apollon Construction helpt u bij de administratieve procedures."
     ]
    }
   ],
   "en": [
    {
     "h2": "Insulate without losing a square metre",
     "p": [
      "Our teams fix insulation panels (EPS, rock wool or cork) directly to your existing facade, then apply a finish render or cladding. Result: zero thermal bridges, no loss of interior space.",
      "You benefit from regional grants: up to €75/m² in Wallonia and Flanders. Apollon Construction helps you with the administrative procedures."
     ]
    }
   ]
  },
  "process": {
   "fr": null,
   "nl": null,
   "en": null
  },
  "faq": {
   "fr": [
    {
     "q": "Combien coûte une isolation de façade à Bruxelles ?",
     "a": "Le prix varie entre 80 et 150 €/m² selon le type d'isolation (EPS, laine de roche) et la finition. Demandez un devis gratuit pour une estimation précise."
    },
    {
     "q": "Combien de temps durent les travaux ?",
     "a": "Pour une maison moyenne, une ITE prend 5 à 10 jours ouvrables. On travaille efficacement en minimisant les perturbations."
    },
    {
     "q": "Quelles sont les primes disponibles pour l'isolation de façade ?",
     "a": "En Wallonie jusqu'à 75 €/m² via la Prime Habitation. En Flandre, MijnVerbouwPremie jusqu'à 35 %. À Bruxelles, RENOLUTION est suspendue pour 2025-2026. On vous accompagne dans la démarche."
    }
   ],
   "nl": [
    {
     "q": "Wat kost buitenmuurisolatie in Brussel?",
     "a": "De prijs varieert tussen 80 en 150 €/m² afhankelijk van het isolatietype (EPS, steenwol) en de afwerking. Vraag een gratis offerte aan voor een exacte schatting."
    },
    {
     "q": "Hoelang duurt de uitvoering?",
     "a": "Voor een gemiddelde woning duurt BUI 5 tot 10 werkdagen. We werken snel en beperken de hinder tot een minimum."
    },
    {
     "q": "Welke premies zijn beschikbaar voor gevelisolatie?",
     "a": "In Wallonië tot 75 €/m² via Prime Habitation. In Vlaanderen MijnVerbouwPremie tot 35 %. Brussel: RENOLUTION opgeschort voor 2025-2026. Wij begeleiden u bij de aanvraag."
    }
   ],
   "en": [
    {
     "q": "How much does external wall insulation cost in Brussels?",
     "a": "The price ranges from €80 to €150/m² depending on the insulation type (EPS, rock wool) and finish. Request a free quote for an exact estimate."
    },
    {
     "q": "How long does the work take?",
     "a": "For an average house, EWI takes 5 to 10 working days. We work efficiently and minimise disruption."
    },
    {
     "q": "What grants are available for façade insulation?",
     "a": "In Wallonia up to €75/m² via Prime Habitation. In Flanders MijnVerbouwPremie up to 35%. Brussels: RENOLUTION suspended for 2025-2026. We guide you through the application."
    }
   ]
  },
  "caseStudy": {
   "fr": null,
   "nl": null,
   "en": null
  },
  "formOptions": {
   "fr": [
    "Isolation par l'extérieur (ITE)",
    "Ravalement et enduit",
    "Peinture de façade",
    "Bardage",
    "Autre"
   ],
   "nl": [
    "Buitenmuurisolatie (BUI)",
    "Bepleistering",
    "Gevelschilderwerk",
    "Gevelbekleding",
    "Andere"
   ],
   "en": [
    "External wall insulation (EWI)",
    "Rendering",
    "Façade painting",
    "Cladding",
    "Other"
   ]
  },
  "ctaTitle": {
   "fr": "Parlons de votre façade",
   "nl": "Laten we het over uw gevel hebben",
   "en": "Let's talk about your façade"
  },
  "ctaText": {
   "fr": "Réponse sous 24h, diagnostic gratuit sur site, devis sous 48h.",
   "nl": "Antwoord binnen 24u, gratis diagnose ter plaatse, offerte binnen 48u.",
   "en": "Reply within 24h, free on-site diagnosis, quote within 48h."
  }
 },
 {
  "id": "toiture",
  "focus": "secondary",
  "primes": true,
  "img": "/images/toiture-ardoise.jpg",
  "gallery": [],
  "related": [
   "isolation-facade",
   "energie",
   "renovation-complete"
  ],
  "name": {
   "fr": "Toiture",
   "nl": "Dak",
   "en": "Roofing"
  },
  "tag": {
   "fr": "Réfection, réparation, étanchéité",
   "nl": "Renovatie, herstel, waterdichting",
   "en": "Renovation, repair, waterproofing"
  },
  "intro": {
   "fr": "Apollon Construction prend en charge tous vos travaux de toiture à Bruxelles et en Brabant. De la réparation ponctuelle à la réfection complète, nos couvreurs interviennent sur tuiles, ardoises, zinc et toitures plates.",
   "nl": "Apollon Construction verzorgt al uw dakwerken in Brussel en Brabant. Van gedeeltelijk herstel tot volledige dakrenovatie, onze dakdekkers werken op dakpannen, leien, zink en platte daken.",
   "en": "Apollon Construction handles all your roofing works in Brussels and Brabant. From partial repair to complete renovation, our roofers work on tiles, slates, zinc and flat roofs."
  },
  "includes": {
   "fr": [
    "Inspection et diagnostic complet",
    "Remplacement de tuiles ou ardoises",
    "Réfection complète avec sous-toiture",
    "Isolation des combles (perdus ou aménagés)",
    "Zinguerie : gouttières, chéneaux, solins",
    "Membranes EPDM, bitumineuses ou TPO",
    "Isolation en panneaux PUR ou PIR",
    "Relevés, évacuations et trop-pleins"
   ],
   "nl": [
    "Volledige inspectie en diagnose",
    "Vervanging van dakpannen of leien",
    "Volledige renovatie met onderdak",
    "Isolatie van de vliering",
    "Loodgieterswerk: goten, dakgoten, windveren",
    "EPDM, bitumineuze of TPO membranen",
    "PUR of PIR isolatiepanelen",
    "Opstaande randen, afvoeren en overloopen"
   ],
   "en": [
    "Full inspection and diagnosis",
    "Tile or slate replacement",
    "Complete renovation with underlay",
    "Loft insulation (lost or converted)",
    "Zinc work: gutters, flashings",
    "EPDM, bituminous or TPO membranes",
    "PUR or PIR insulation panels",
    "Edge details, drainage and overflows"
   ]
  },
  "seoTitle": {
   "fr": "Toiture : réfection & étanchéité Bruxelles | Apollon",
   "nl": "Dakwerken & dakdichting Brussel | Apollon Construction",
   "en": "Roofing: repair & waterproofing Brussels | Apollon"
  },
  "seoDesc": {
   "fr": "Réfection et réparation de toiture à Bruxelles : tuiles, ardoises, zinc, toiture plate EPDM. Diagnostic gratuit, devis sous 48 h.",
   "nl": "Dakrenovatie en dakherstelling in Brussel: pannen, leien, zink, plat dak EPDM. Gratis diagnose, offerte binnen 48 u.",
   "en": "Roof renovation and repair in Brussels: tiles, slates, zinc, EPDM flat roof. Free diagnosis, quote within 48 h."
  },
  "h1": {
   "fr": "Toiture à Bruxelles : réfection, réparation & étanchéité",
   "nl": "Dak in Brussel: renovatie, herstel & waterdichting",
   "en": "Roofing in Brussels: renovation, repair & waterproofing"
  },
  "badges": {
   "fr": [
    "Diagnostic gratuit",
    "Devis sous 48h",
    "Partenaire Batibouw+",
    "Garantie étanchéité 10–20 ans"
   ],
   "nl": [
    "Gratis diagnose",
    "Offerte binnen 48u",
    "Partner Batibouw+",
    "Waterdichtheidsgarantie 10–20 jaar"
   ],
   "en": [
    "Free diagnosis",
    "Quote within 48h",
    "Batibouw+ partner",
    "Waterproofing guarantee 10–20 years"
   ]
  },
  "includesTitle": {
   "fr": "Toiture inclinée et toiture plate",
   "nl": "Hellend dak en plat dak",
   "en": "Pitched and flat roofs"
  },
  "body": {
   "fr": [
    {
     "h2": "Un diagnostic avant tout devis",
     "p": [
      "Chaque chantier commence par un diagnostic complet de votre toiture. On vous remet un rapport détaillé et un devis transparent avant de commencer les travaux.",
      "En Wallonie, la prime toiture est accessible sans audit énergétique obligatoire — Apollon Construction vous accompagne dans les démarches pour maximiser votre remboursement."
     ]
    }
   ],
   "nl": [
    {
     "h2": "Een diagnose vóór elke offerte",
     "p": [
      "Elk project begint met een volledige diagnose van uw dak. We bezorgen u een gedetailleerd rapport en een transparante offerte voor de start van de werken.",
      "In Wallonië is de dakpremie toegankelijk zonder verplichte energieaudit — Apollon Construction begeleidt u bij de procedures om uw terugbetaling te maximaliseren."
     ]
    }
   ],
   "en": [
    {
     "h2": "A diagnosis before any quote",
     "p": [
      "Every project starts with a full diagnosis of your roof. We provide a detailed report and a transparent quote before starting the works.",
      "In Wallonia, the roofing grant is accessible without a mandatory energy audit — Apollon Construction guides you through the procedures to maximise your reimbursement."
     ]
    }
   ]
  },
  "process": {
   "fr": null,
   "nl": null,
   "en": null
  },
  "faq": {
   "fr": [
    {
     "q": "Combien coûte une réfection de toiture à Bruxelles ?",
     "a": "Les prix varient : réparation partielle à partir de 500 €, réfection complète entre 8 000 et 25 000 € selon le type et la surface. Diagnostic gratuit sur site."
    },
    {
     "q": "Faut-il un audit énergétique pour la prime toiture en Wallonie ?",
     "a": "Non. Depuis le 14 février 2025, l'audit énergétique n'est plus obligatoire pour les travaux de toiture en Wallonie. Vous pouvez déposer la demande directement."
    },
    {
     "q": "Combien de temps dure une réfection complète ?",
     "a": "Entre 3 et 10 jours ouvrables pour une maison moyenne. On travaille vite et proprement, avec un minimum de perturbations."
    }
   ],
   "nl": [
    {
     "q": "Wat kost een dakrenovatie in Brussel?",
     "a": "De prijs varieert sterk: gedeeltelijk herstel vanaf 500 €, volledige renovatie tussen 8.000 en 25.000 € afhankelijk van het daktype en de oppervlakte. Gratis diagnose ter plaatse."
    },
    {
     "q": "Is een energieaudit verplicht voor de dakpremie in Wallonië?",
     "a": "Nee. Sinds 14 februari 2025 is de energieaudit niet meer verplicht voor dakwerken in Wallonië. U kunt direct een aanvraag indienen."
    },
    {
     "q": "Hoe lang duurt een volledige dakrenovatie?",
     "a": "Tussen 3 en 10 werkdagen voor een doorsnee woning. We werken snel en netjes, met minimale hinder."
    }
   ],
   "en": [
    {
     "q": "How much does a roof renovation cost in Brussels?",
     "a": "Prices vary widely: partial repair from €500, full renovation between €8,000 and €25,000 depending on roof type and surface. Free on-site diagnosis."
    },
    {
     "q": "Is an energy audit required for the roofing grant in Wallonia?",
     "a": "No. Since 14 February 2025, the energy audit is no longer required for roofing works in Wallonia. You can apply directly."
    },
    {
     "q": "How long does a full roof renovation take?",
     "a": "Between 3 and 10 working days for an average house. We work quickly and cleanly, with minimal disruption."
    }
   ]
  },
  "caseStudy": {
   "fr": null,
   "nl": null,
   "en": null
  },
  "formOptions": {
   "fr": [
    "Toiture inclinée",
    "Toiture plate",
    "Réparation / fuite",
    "Isolation de toiture",
    "Autre"
   ],
   "nl": [
    "Hellend dak",
    "Plat dak",
    "Herstelling / lek",
    "Dakisolatie",
    "Andere"
   ],
   "en": [
    "Pitched roof",
    "Flat roof",
    "Repair / leak",
    "Roof insulation",
    "Other"
   ]
  },
  "ctaTitle": {
   "fr": "Parlons de votre toiture",
   "nl": "Laten we het over uw dak hebben",
   "en": "Let's talk about your roof"
  },
  "ctaText": {
   "fr": "Réponse sous 24h, diagnostic gratuit sur site, devis sous 48h.",
   "nl": "Antwoord binnen 24u, gratis diagnose ter plaatse, offerte binnen 48u.",
   "en": "Reply within 24h, free on-site diagnosis, quote within 48h."
  }
 },
 {
  "id": "energie",
  "focus": "secondary",
  "primes": true,
  "img": "/uploads/apres3.jpg",
  "gallery": [],
  "related": [
   "electricite-rgie",
   "isolation-facade",
   "toiture"
  ],
  "name": {
   "fr": "Énergie & technique",
   "nl": "Energie & techniek",
   "en": "Energy & technical"
  },
  "tag": {
   "fr": "Pompe à chaleur, solaire, clim, borne",
   "nl": "Warmtepomp, zonnepanelen, airco, laadpaal",
   "en": "Heat pump, solar, AC, EV charger"
  },
  "intro": {
   "fr": "Apollon Solutions est le pôle technique d’Apollon Group. Une équipe certifiée pour vos installations énergétiques à Bruxelles et en Brabant — du dimensionnement à la mise en service, primes comprises.",
   "nl": "Apollon Solutions is de technische pool van Apollon Group. Eén gecertificeerd team voor uw energie-installaties in Brussel en Brabant — van dimensionering tot indienststelling, premies inbegrepen.",
   "en": "Apollon Solutions is the technical arm of Apollon Group. One certified team for your energy installations in Brussels and Brabant — from sizing to commissioning, grants included."
  },
  "includes": {
   "fr": [
    "Pompe à chaleur — Air/eau, air/air et hybride. Dimensionnement, remplacement de chaudière mazout ou gaz, raccordement et mise en service par des frigoristes agréés.",
    "Panneaux solaires — Étude de production, pose en toiture, onduleur et raccordement conforme RGIE. Autoconsommation, suivi et batterie en option.",
    "Climatisation — Split, multi-split et gainable. Installation discrète, entretien et recharge par techniciens certifiés en fluides frigorigènes.",
    "Électricité (RGIE) — Installation neuve, mise en conformité, tableaux et rénovation. Rapport de conformité RGIE inclus, domotique et éclairage LED.",
    "Ventilation (VMC) — Simple et double flux. Air sain, récupération de chaleur et conformité PEB sur le neuf et la rénovation lourde.",
    "Bornes de recharge — Installation de bornes pour véhicules électriques, dimensionnement de la puissance et protection du tableau."
   ],
   "nl": [
    "Warmtepomp — Lucht/water, lucht/lucht en hybride. Dimensionering, vervanging van mazout- of gasketel, aansluiting en indienststelling door erkende koeltechnici.",
    "Zonnepanelen — Productiestudie, plaatsing op dak, omvormer en aansluiting conform RGIE. Zelfverbruik, opvolging en batterij als optie.",
    "Airconditioning — Split, multi-split en kanaaltoestel. Discrete installatie, onderhoud en herlading door gecertificeerde koeltechnici.",
    "Elektriciteit (RGIE) — Nieuwe installatie, conformstelling, borden en renovatie. RGIE-conformiteitsverslag inbegrepen, domotica en LED.",
    "Ventilatie (VMC) — Enkele en dubbele flux. Gezonde lucht, warmterecuperatie en EPB-conformiteit bij nieuwbouw en zware renovatie.",
    "Laadpalen — Installatie van laadpalen voor elektrische voertuigen, vermogensdimensionering en bescherming van het bord."
   ],
   "en": [
    "Heat pump — Air/water, air/air and hybrid. Sizing, replacement of oil or gas boiler, connection and commissioning by certified F-gas technicians.",
    "Solar panels — Production study, roof installation, inverter and RGIE-compliant connection. Self-consumption, monitoring and optional battery.",
    "Air conditioning — Split, multi-split and ducted. Discreet installation, maintenance and recharge by certified F-gas technicians.",
    "Electricity (RGIE) — New installation, compliance, panels and renovation. RGIE conformity report included, home automation and LED.",
    "Ventilation (MVHR) — Single and double flow. Clean air, heat recovery and EPB compliance on new builds and heavy renovation.",
    "EV chargers — Installation of charging points for electric vehicles, power sizing and panel protection."
   ]
  },
  "seoTitle": {
   "fr": "Rénovation énergétique & primes Bruxelles | Apollon",
   "nl": "Energetische renovatie & premies Brussel | Apollon",
   "en": "Energy renovation & grants Brussels | Apollon"
  },
  "seoDesc": {
   "fr": "Isolation, châssis, chauffage : rénovation énergétique à Bruxelles et en Brabant avec accompagnement primes. Devis gratuit sous 48 h.",
   "nl": "Isolatie, ramen, verwarming: energetische renovatie in Brussel en Brabant met begeleiding voor premies. Gratis offerte binnen 48 u.",
   "en": "Insulation, windows, heating: energy renovation in Brussels and Brabant with grant support. Free quote within 48 h."
  },
  "h1": {
   "fr": "Énergie & technique : pompe à chaleur, solaire, électricité",
   "nl": "Energie & techniek: warmtepomp, zonnepanelen, elektriciteit",
   "en": "Energy & technical: heat pump, solar, electricity"
  },
  "badges": {
   "fr": [
    "Conforme RGIE",
    "Frigoristes agréés",
    "Devis 48h"
   ],
   "nl": [
    "Conform AREI",
    "Erkende koeltechnici",
    "Offerte 48u"
   ],
   "en": [
    "RGIE compliant",
    "F-gas certified",
    "Quote 48h"
   ]
  },
  "includesTitle": {
   "fr": "Tout le technique, sous un seul toit",
   "nl": "Alle techniek, onder één dak",
   "en": "All the technical work, under one roof"
  },
  "body": {
   "fr": [
    {
     "h2": "Plus besoin de jongler entre trois corps de métier",
     "p": [
      "Un chauffagiste, un électricien, un installateur solaire qui se renvoient la balle : c’est là que les chantiers techniques dérapent. Apollon Solutions coordonne l’ensemble, avec une seule équipe et une seule garantie."
     ]
    },
    {
     "h2": "Les primes, on s’en occupe",
     "p": [
      "Pompe à chaleur, photovoltaïque, isolation : les aides régionales évoluent vite et dépendent de votre situation. On vérifie votre éligibilité, on monte le dossier, et on vous remet une estimation nette avant que vous signiez."
     ]
    }
   ],
   "nl": [
    {
     "h2": "Geen gejongleer meer tussen drie vakmensen",
     "p": [
      "Een verwarmingsinstallateur, een elektricien, een zonne-installateur die naar elkaar verwijzen: daar lopen technische werven mis. Apollon Solutions coördineert het geheel, met één team en één garantie."
     ]
    },
    {
     "h2": "De premies, wij regelen ze",
     "p": [
      "Warmtepomp, zonnepanelen, isolatie: de regionale premies evolueren snel en hangen af van uw situatie. Wij checken uw recht, stellen het dossier samen en geven u een netto-raming vóór u tekent."
     ]
    }
   ],
   "en": [
    {
     "h2": "No more juggling three different trades",
     "p": [
      "A heating engineer, an electrician, a solar installer passing the buck: that is where technical projects go wrong. Apollon Solutions coordinates the whole thing, with one team and one warranty."
     ]
    },
    {
     "h2": "Grants? We handle them",
     "p": [
      "Heat pump, solar, insulation: regional grants change fast and depend on your situation. We check your eligibility, build the file, and give you a net estimate before you sign."
     ]
    }
   ]
  },
  "process": {
   "fr": [
    {
     "title": "Audit sur place",
     "desc": "On évalue votre installation, vos consommations et vos besoins. Gratuit."
    },
    {
     "title": "Étude & devis 48h",
     "desc": "Dimensionnement, matériel, estimation des primes. Devis clair, poste par poste."
    },
    {
     "title": "Installation",
     "desc": "Notre équipe technique réalise les travaux. Un interlocuteur unique, délais tenus."
    },
    {
     "title": "Mise en service & primes",
     "desc": "Contrôle, attestations RGIE, et accompagnement de vos dossiers de primes."
    }
   ],
   "nl": [
    {
     "title": "Audit ter plaatse",
     "desc": "We evalueren uw installatie, verbruik en behoeften. Gratis."
    },
    {
     "title": "Studie & offerte 48u",
     "desc": "Dimensionering, materiaal, premieraming. Heldere offerte, post per post."
    },
    {
     "title": "Installatie",
     "desc": "Ons technisch team voert de werken uit. Eén aanspreekpunt, termijnen gerespecteerd."
    },
    {
     "title": "Indienststelling & premies",
     "desc": "Controle, RGIE-attesten en begeleiding van uw premiedossiers."
    }
   ],
   "en": [
    {
     "title": "On-site audit",
     "desc": "We assess your installation, consumption and needs. Free of charge."
    },
    {
     "title": "Study & quote 48h",
     "desc": "Sizing, equipment, grant estimate. A clear quote, line by line."
    },
    {
     "title": "Installation",
     "desc": "Our technical team carries out the work. One single contact, deadlines met."
    },
    {
     "title": "Commissioning & grants",
     "desc": "Inspection, RGIE certificates, and support with your grant files."
    }
   ]
  },
  "faq": {
   "fr": [
    {
     "q": "Puis-je remplacer ma chaudière mazout par une pompe à chaleur ?",
     "a": "Oui, c’est l’une des demandes les plus fréquentes depuis la fin des nouvelles installations mazout. Lors de l’audit, on vérifie que votre logement s’y prête (isolation, émetteurs) et on propose la solution adaptée, hybride si nécessaire."
    },
    {
     "q": "Vous gérez les dossiers de primes ?",
     "a": "On vérifie votre éligibilité et on monte le dossier complet. Les montants dépendent de votre région et de vos revenus, et la décision revient à l’administration — mais on vous remet une estimation avant signature."
    },
    {
     "q": "Travaillez-vous avec les syndics et les architectes ?",
     "a": "Oui, pour les immeubles, les parties communes (chaufferie, électricité, ventilation) et les projets de rénovation énergétique."
    }
   ],
   "nl": [
    {
     "q": "Kan ik mijn mazoutketel vervangen door een warmtepomp?",
     "a": "Ja, dat is een van de meest gevraagde sinds het einde van nieuwe mazoutinstallaties. Bij de audit kijken we of uw woning geschikt is (isolatie, afgifte) en stellen we de juiste oplossing voor, hybride indien nodig."
    },
    {
     "q": "Regelen jullie de premiedossiers?",
     "a": "We checken uw recht en stellen het volledige dossier samen. De bedragen hangen af van uw regio en inkomen, en de beslissing ligt bij de administratie — maar u krijgt een raming vóór ondertekening."
    },
    {
     "q": "Werken jullie met syndici en architecten?",
     "a": "Ja, voor gebouwen, gemeenschappelijke delen (stookplaats, elektriciteit, ventilatie) en energierenovatieprojecten."
    }
   ],
   "en": [
    {
     "q": "Can I replace my oil boiler with a heat pump?",
     "a": "Yes, it is one of the most common requests since the end of new oil installations. During the audit we check that your home is suitable (insulation, emitters) and propose the right solution, hybrid if needed."
    },
    {
     "q": "Do you handle the grant files?",
     "a": "We check your eligibility and build the full file. Amounts depend on your region and income, and the decision rests with the authorities — but you get an estimate before signing."
    },
    {
     "q": "Do you work with building managers and architects?",
     "a": "Yes, for buildings, common areas (boiler room, electricity, ventilation) and energy renovation projects."
    }
   ]
  },
  "caseStudy": {
   "fr": null,
   "nl": null,
   "en": null
  },
  "formOptions": {
   "fr": [
    "Pompe à chaleur",
    "Panneaux solaires",
    "Climatisation",
    "Électricité (RGIE)",
    "Ventilation (VMC)",
    "Borne de recharge",
    "Autre"
   ],
   "nl": [
    "Warmtepomp",
    "Zonnepanelen",
    "Airconditioning",
    "Elektriciteit (AREI)",
    "Ventilatie (VMC)",
    "Laadpaal",
    "Andere"
   ],
   "en": [
    "Heat pump",
    "Solar panels",
    "Air conditioning",
    "Electrical (RGIE)",
    "Ventilation (MVHR)",
    "EV charger",
    "Other"
   ]
  },
  "ctaTitle": {
   "fr": "Parlons de votre installation",
   "nl": "Laten we het over uw installatie hebben",
   "en": "Let's talk about your installation"
  },
  "ctaText": {
   "fr": "Audit gratuit sur place, étude et devis sous 48h, primes vérifiées avec vous.",
   "nl": "Gratis audit ter plaatse, studie en offerte binnen 48u, premies samen met u nagekeken.",
   "en": "Free on-site audit, study and quote within 48h, grants checked with you."
  }
 }
];
export const PROJECTS = [
 {
  "img": "/uploads/realisations/esc-card.jpg",
  "cat": "renovation-interieure",
  "title": {
   "fr": "Hall et escalier remis à neuf",
   "nl": "Hal en trap vernieuwd",
   "en": "Hall and staircase renewed"
  },
  "place": "Brabant flamand"
 },
 {
  "img": "/uploads/realisations/sdb2-card.jpg",
  "cat": "salle-de-bain",
  "title": {
   "fr": "Salle de bain recomposée, douche en niche",
   "nl": "Badkamer heringericht, douche in een nis",
   "en": "Bathroom rearranged, shower in a niche"
  },
  "place": ""
 },
 {
  "img": "/uploads/realisations/az-card.jpg",
  "cat": "renovation-complete",
  "title": {
   "fr": "Appartement rénové de A à Z",
   "nl": "Appartement gerenoveerd van A tot Z",
   "en": "Apartment renovated from A to Z"
  },
  "place": "Bruxelles"
 },
 {
  "img": "/uploads/realisations/mb-card.jpg",
  "cat": "renovation-interieure",
  "title": {
   "fr": "Appartement sous les toits",
   "nl": "Appartement onder het dak",
   "en": "Apartment under the roof"
  },
  "place": "Bruxelles"
 },
 {
  "img": "/uploads/realisations/el-zav-card.jpg",
  "cat": "electricite-rgie",
  "title": {
   "fr": "Maison à Zaventem : deux tableaux remplacés",
   "nl": "Woning in Zaventem: twee verdeelborden vervangen",
   "en": "House in Zaventem: two consumer units replaced"
  },
  "place": "Brabant flamand"
 },
 {
  "img": "/uploads/realisations/el-ett-card.jpg",
  "cat": "electricite-rgie",
  "title": {
   "fr": "Maison à Etterbeek : tableau principal et tableau du haut",
   "nl": "Woning in Etterbeek: hoofdbord en bord op de verdieping",
   "en": "House in Etterbeek: main board and upstairs board"
  },
  "place": "Bruxelles"
 },
 {
  "img": "/uploads/realisations/ch-card.jpg",
  "cat": "isolation-facade",
  "title": {
   "fr": "Châssis remplacés, imitation bois",
   "nl": "Ramen vervangen, houtlook",
   "en": "Windows replaced, wood look"
  },
  "place": ""
 },
 {
  "img": "/uploads/realisations/cui-chene-marbre.jpg",
  "cat": "cuisine",
  "title": {
   "fr": "Décor chêne et blanc, crédence effet marbre",
   "nl": "Eikdecor en wit, spatwand in marmerlook",
   "en": "Oak finish and white, marble-look splashback"
  },
  "place": ""
 },
 {
  "img": "/uploads/realisations/cui-blanche-ilot.jpg",
  "cat": "cuisine",
  "title": {
   "fr": "Cuisine blanche à cadres, avec îlot central",
   "nl": "Witte kaderkeuken met kookeiland",
   "en": "White framed-front kitchen with a central island"
  },
  "place": ""
 },
 {
  "img": "/uploads/realisations/cui-blanc-chene.jpg",
  "cat": "cuisine",
  "title": {
   "fr": "Cuisine en longueur, blanc et décor chêne, colonnes hautes",
   "nl": "Rechte keuken in wit en eikdecor, met hoge kasten",
   "en": "Single-wall kitchen in white and oak finish, with tall units"
  },
  "place": ""
 },
 {
  "img": "/uploads/realisations/cui-grege-angle.jpg",
  "cat": "cuisine",
  "title": {
   "fr": "Cuisine d'angle grège, étagères noires",
   "nl": "Hoekkeuken in greige met zwarte open kast",
   "en": "Greige corner kitchen with black open shelving"
  },
  "place": ""
 },
 {
  "img": "/uploads/realisations/cui-gris-u.jpg",
  "cat": "cuisine",
  "title": {
   "fr": "Cuisine en U sans poignées, gris mat",
   "nl": "Greeploze U-keuken in mat grijs",
   "en": "Handleless U-shaped kitchen in matt grey"
  },
  "place": ""
 },
 {
  "img": "/uploads/apres1.jpg",
  "cat": "renovation-interieure",
  "title": {
   "fr": "Cuisine — plafond, éclairage et peinture",
   "nl": "Keuken — plafond, verlichting en schilderwerk",
   "en": "Kitchen — ceiling, lighting and painting"
  },
  "place": "Brabant flamand"
 },
 {
  "img": "/images/chantier-sdb-1.jpg",
  "cat": "salle-de-bain",
  "title": {
   "fr": "Salle de bain, finitions dorées",
   "nl": "Badkamer met gouden afwerking",
   "en": "Bathroom with brass finishes"
  },
  "place": "Bruxelles"
 },
 {
  "img": "/uploads/realisations/sdb-marbre-clair.jpg",
  "cat": "salle-de-bain",
  "title": {
   "fr": "Salle de bain, effet marbre clair",
   "nl": "Badkamer in lichte marmerlook",
   "en": "Bathroom in light marble look"
  },
  "place": ""
 },
 {
  "img": "/images/chantier-cuisine.jpg",
  "cat": "cuisine",
  "title": {
   "fr": "Cuisine équipée sur mesure",
   "nl": "Keuken op maat",
   "en": "Bespoke fitted kitchen"
  },
  "place": "Bruxelles"
 },
 {
  "img": "/images/humidite-02-diagnostic.jpg",
  "cat": "renovation-interieure",
  "title": {
   "fr": "Mur humide : enduit retiré, séché, réenduit",
   "nl": "Vochtige muur: pleister verwijderd, gedroogd, opnieuw gepleisterd",
   "en": "Damp wall: stripped, dried, re-plastered"
  },
  "place": "Bruxelles"
 },
 {
  "img": "/images/chantier-renovation.jpg",
  "cat": "renovation-complete",
  "title": {
   "fr": "Rénovation intérieure et peinture",
   "nl": "Binnenrenovatie en schilderwerk",
   "en": "Interior renovation and painting"
  },
  "place": "Bruxelles"
 },
 {
  "img": "/uploads/apres4.jpg",
  "cat": "cuisine",
  "title": {
   "fr": "Éclairage intégré et climatisation encastrée",
   "nl": "Geïntegreerde verlichting en inbouwairco",
   "en": "Integrated lighting and built-in air conditioning"
  },
  "place": "Brabant flamand"
 },
 {
  "img": "/images/chantier-facade-1.jpg",
  "cat": "isolation-facade",
  "title": {
   "fr": "Isolation thermique et ravalement de façade",
   "nl": "Thermische isolatie en gevelbepleistering",
   "en": "Thermal insulation and façade rendering"
  },
  "place": "Bruxelles"
 },
 {
  "img": "/images/chantier-facade-2.jpg",
  "cat": "isolation-facade",
  "title": {
   "fr": "Enduit de façade, immeuble",
   "nl": "Gevelbepleistering, appartementsgebouw",
   "en": "Façade render, apartment building"
  },
  "place": "Bruxelles"
 },
 {
  "img": "/images/chantier-ardoise-1.jpg",
  "cat": "isolation-facade",
  "title": {
   "fr": "Pose de l'isolant, chantier ITE",
   "nl": "Plaatsing van de isolatie, BUI-werf",
   "en": "Insulation boards going up, EWI site"
  },
  "place": "Bruxelles"
 }
];
export const T = {
 "fr": {
  "nav": {
   "home": "Accueil",
   "services": "Services",
   "projects": "Réalisations",
   "primes": "Primes & TVA",
   "contact": "Contact",
   "cta": "Devis gratuit",
   "ctaShort": "Devis",
   "call": "Appeler",
   "orCall": "Ou appelez-nous",
   "speaks": "Répond en",
   "hoursShort": "Lun–Sam",
   "whatsapp": "WhatsApp",
   "allServices": "Tous les services →",
   "menuNote": "Un projet qui mêle plusieurs métiers ? C'est notre spécialité.",
   "phone": "0499 89 60 86"
  },
  "stats": [
   {
    "n": "24h",
    "u": "",
    "l": "réponse, dans votre langue"
   },
   {
    "n": "48h",
    "u": "",
    "l": "devis détaillé, poste par poste"
   },
   {
    "n": "0€",
    "u": "",
    "l": "visite et déplacement"
   },
   {
    "n": "6",
    "u": " %",
    "l": "de TVA si logement de plus de 10 ans"
   }
  ],
  "trust": [
   {
    "label": "★★★★★ 5.0 Google"
   },
   {
    "label": "TrustUp Pro"
   },
   {
    "label": "Batibouw+"
   },
   {
    "label": "RGIE · RC Pro"
   }
  ],
  "stepsTitle": "Du premier appel à la réception des travaux.",
  "steps": [
   {
    "n": "1",
    "t": "Visite gratuite",
    "d": "On se déplace chez vous pour évaluer le chantier, prendre les mesures et comprendre vos besoins."
   },
   {
    "n": "2",
    "t": "Devis détaillé sous 48h",
    "d": "Un devis clair, poste par poste, sans frais cachés. Vous savez exactement ce que vous payez."
   },
   {
    "n": "3",
    "t": "Exécution soignée",
    "d": "Notre équipe propre réalise les travaux. Un interlocuteur unique vous tient informé à chaque étape."
   },
   {
    "n": "4",
    "t": "Réception & garantie",
    "d": "Inspection finale ensemble. Chantier nettoyé, garantie décennale, service après-vente réactif."
   }
  ],
  "cta": {
   "title": "Parlons.",
   "sub": "Réponse sous 24h, visite gratuite, devis détaillé sous 48h. Quelques photos suffisent pour commencer."
  },
  "footer": {
   "rights": "© 2026 Apollon Group SRL (Apollon Construction) — 1700 Dilbeek",
   "vat": "TVA BE 1025.392.245",
   "address": "Oudesmidsestraat 20, 1700 Dilbeek",
   "hours": "Lun–Ven 8h–18h · Sam 9h–13h",
   "zone": "Bruxelles 19 communes, Brabant wallon & flamand",
   "legal": "Mentions légales",
   "rgpd": "Politique RGPD"
  },
  "nf": {
   "code": "404",
   "kicker": "Page introuvable",
   "title": "Cette page n'existe pas.",
   "text": "Le lien est peut-être périmé, ou l'adresse comporte une faute. Voici par où continuer.",
   "servicesLabel": "Nos services",
   "pagesLabel": "Pages principales",
   "helpLabel": "Besoin d'une réponse tout de suite ?",
   "home": "Retour à l'accueil"
  },
  "home": {
   "seoTitle": "Rénovation intérieure Bruxelles | Apollon Construction",
   "seoDesc": "Salle de bain, électricité RGIE, plafonnage, peinture : une équipe, un devis clair sous 48 h, TVA 6 %. Bruxelles et Brabant. Avis Google 5/5.",
   "kicker": "Rénovation intérieure — Bruxelles & Brabant",
   "lead": "Salle de bain, électricité, plafonnage, peinture, sols, façade, toiture : une seule équipe, un devis clair poste par poste, un chantier propre.",
   "h1a": "Rénover",
   "h1b": "sans compromis.",
   "m1": "Rénovation intérieure, salle de bain, électricité, façade. Devis flous, retards, chantiers sales : on a vu ce qui ne va pas dans le secteur, et on fait ",
   "m2": "l'inverse.",
   "servicesIntro": "Huit métiers, une seule équipe. Pas de sous-traitance cachée, pas de renvoi de responsabilité : la même main du gros œuvre aux finitions, dans les 19 communes de Bruxelles et en Brabant.",
   "worksTitle": "Le travail parle.",
   "worksLink": "Toutes nos réalisations →",
   "quote": "« On ne promet pas d'être les plus gros. On promet d'être les plus sérieux. »",
   "aboutKicker": "Pourquoi nous",
   "aboutTitle": "Une jeune entreprise, des professionnels expérimentés.",
   "aboutText": "Apollon Construction est une entreprise récente, fondée par des professionnels avec plus de 5 ans d'expérience dans la rénovation à Bruxelles. On a créé Apollon pour faire les choses différemment : des chantiers propres, un suivi transparent et des prix justes. Chaque chantier compte. On traite le vôtre comme si c'était le nôtre — parce que notre réputation en dépend.",
   "aboutPoints": [
    [
     "Équipe bilingue FR/NL",
     "Deux interlocuteurs dédiés pour vous servir dans votre langue."
    ],
    [
     "Réactivité",
     "Réponse sous 24h, devis sous 48h."
    ],
    [
     "Transparence totale",
     "Devis détaillé poste par poste. Pas de surprise à la facture finale."
    ],
    [
     "Assurance & conformité",
     "RC professionnelle, installations conformes au RGIE, accès à la profession en règle."
    ]
   ],
   "archKicker": "Architectes, agents & promoteurs",
   "archTitle": "Votre sous-traitant de confiance à Bruxelles.",
   "archText": "Respect scrupuleux des plans, reporting photo régulier, remise en état rapide avant vente ou location, gestion multi-lots et tarifs partenaires sur volume. Un interlocuteur dédié, des délais contractuels tenus.",
   "archLink": "Établir une collaboration →",
   "tvaKicker": "TVA réduite",
   "tvaBig": "6",
   "tvaText": "de TVA sur vos travaux si votre logement a plus de 10 ans. Le taux réduit est appliqué directement sur la facture, et on vérifie les primes régionales avec vous.",
   "tvaLink": "Primes & TVA →",
   "reviewsKicker": "Avis Google",
   "reviewsTitle": "Ce que disent nos clients.",
   "reviewLink": "5.0 sur Google · voir tous les avis →",
   "zonesLabel": "Nous intervenons à :",
   "partnersLabel": "Partenaires & garanties"
  },
  "sp": {
   "kicker": "Services",
   "title": "Huit métiers, une seule équipe.",
   "seoTitle": "Services de rénovation à Bruxelles | Apollon Construction",
   "seoDesc": "Salle de bain, électricité RGIE, cuisine, plafonnage, façade, toiture : huit métiers, une seule équipe à Bruxelles et en Brabant. Devis sous 48 h.",
   "intro": "De la salle de bain à la toiture, un seul interlocuteur. Particuliers, architectes, agents immobiliers — nous adaptons notre approche. Choisissez un service pour découvrir ce qu'il comprend.",
   "detailKicker": "Service",
   "includesTitle": "Ce que comprend ce service",
   "galleryTitle": "Réalisations",
   "otherTitle": "Autres services",
   "faqTitle": "Questions fréquentes",
   "caseKicker": "Chantier récent",
   "primesNote": "Ce service peut être éligible aux primes régionales (Wallonie, Flandre). On vérifie votre situation lors de la visite gratuite.",
   "primesLink": "Voir primes & TVA →",
   "quoteBtn": "Demander un devis pour ce service",
   "discover": "Découvrir →",
   "zonesLabel": "Nous intervenons à :"
  },
  "projects": {
   "kicker": "Réalisations",
   "title": "Le travail parle.",
   "seoTitle": "Réalisations : nos chantiers à Bruxelles | Apollon",
   "seoDesc": "Salles de bain, cuisines, plafonnage, humidité, façades : nos chantiers récents à Bruxelles et en Brabant, en photos avant/après.",
   "intro": "Une sélection de chantiers récents à Bruxelles et dans le Brabant. Uniquement nos propres chantiers, photographiés par notre équipe. Filtrez par métier.",
   "all": "Tous"
  },
  "lp": {
   "kicker": "Bruxelles & Brabant — réponse sous 24 h",
   "formTitle": "Recevez votre devis gratuit",
   "formSub": "Rappel sous 24 h ouvrées. Sans engagement.",
   "call": "Appeler",
   "quote": "Devis gratuit",
   "orCall": "ou appelez directement",
   "whyTitle": "Pourquoi les clients nous choisissent.",
   "why": [
    {
     "t": "Un devis clair, poste par poste",
     "d": "Vous savez exactement ce que vous payez. Pas de surprise à la facture finale."
    },
    {
     "t": "Une seule équipe, du début à la fin",
     "d": "Plomberie, électricité, carrelage, peinture : nos propres ouvriers, pas de sous-traitance en cascade."
    },
    {
     "t": "Chantier propre, délais tenus",
     "d": "Bâches, évacuation quotidienne des gravats, planning fixé avant de commencer."
    }
   ],
   "photosTitle": "Nos chantiers récents",
   "faqTitle": "Questions fréquentes",
   "finalTitle": "Parlons de votre projet.",
   "finalSub": "Décrivez vos travaux en deux lignes, on vous rappelle sous 24 h avec les bonnes questions.",
   "backToForm": "Demander un devis"
  },
  "consent": {
   "text": "Nous utilisons des cookies de mesure (Google Ads) pour savoir quelles annonces vous amènent ici. Aucune revente de données.",
   "accept": "Accepter",
   "refuse": "Refuser"
  },
  "contact": {
   "kicker": "Contact",
   "title": "Parlons.",
   "seoTitle": "Contact & devis gratuit | Apollon Construction Bruxelles",
   "seoDesc": "Devis gratuit sous 48 h : salle de bain, électricité RGIE, rénovation, façade, toiture à Bruxelles et en Brabant. Réponse sous 24 h.",
   "intro": "Devis, question technique ou collaboration régulière : nous vous répondons sous 24 heures.",
   "form": {
    "title": "Demande de devis gratuit",
    "sub": "Réponse sous 24h — sans engagement",
    "name": "Nom complet",
    "email": "Email",
    "phone": "Téléphone",
    "profile": "Vous êtes",
    "profiles": [
     "Particulier",
     "Architecte",
     "Agent immobilier",
     "Promoteur immobilier",
     "Ingénieur / Bureau d'études",
     "Autre"
    ],
    "service": "Type de travaux",
    "message": "Description du projet",
    "messagePh": "Décrivez vos travaux : type de bien, pièce(s), superficie, commune, délai souhaité...",
    "send": "Envoyer ma demande",
    "rgpd": "Vos données sont protégées et ne seront jamais revendues (RGPD)",
    "photos": "Des photos ? Envoyez-les à info@apollonconstruction.be après votre demande : le devis n'en sera que plus précis.",
    "sentTitle": "Merci, c'est envoyé.",
    "sentText": "Demande envoyée ! Nous vous rappelons sous 24h.",
    "sending": "Envoi en cours…",
    "error": "L'envoi a échoué. Réessayez ou appelez-nous directement au 0499 89 60 86.",
    "thanksSteps": [
     "Nous lisons votre demande et vous rappelons sous 24 h ouvrées.",
     "Visite sur place gratuite si nécessaire, puis devis détaillé poste par poste sous 48 h.",
     "Vous avez des photos ? Envoyez-les à info@apollonconstruction.be, le devis n'en sera que plus précis."
    ],
    "thanksBack": "Retour à l'accueil"
   },
   "labels": {
    "phone": "Téléphone",
    "email": "Email",
    "address": "Siège",
    "zone": "Zone d'intervention",
    "hours": "Heures d'ouverture"
   }
  }
 },
 "nl": {
  "nav": {
   "home": "Home",
   "services": "Diensten",
   "projects": "Realisaties",
   "primes": "Premies & btw",
   "contact": "Contact",
   "cta": "Gratis offerte",
   "ctaShort": "Offerte",
   "call": "Bellen",
   "orCall": "Of bel ons",
   "speaks": "Antwoordt in",
   "hoursShort": "Ma–Za",
   "whatsapp": "WhatsApp",
   "allServices": "Alle diensten →",
   "menuNote": "Een project met meerdere vakgebieden? Dat is onze specialiteit.",
   "phone": "0499 89 60 86"
  },
  "stats": [
   {
    "n": "24u",
    "u": "",
    "l": "antwoord, in uw taal"
   },
   {
    "n": "48u",
    "u": "",
    "l": "gedetailleerde offerte, post per post"
   },
   {
    "n": "0€",
    "u": "",
    "l": "plaatsbezoek en verplaatsing"
   },
   {
    "n": "6",
    "u": " %",
    "l": "btw voor woningen ouder dan 10 jaar"
   }
  ],
  "trust": [
   {
    "label": "★★★★★ 5.0 Google"
   },
   {
    "label": "TrustUp Pro"
   },
   {
    "label": "Batibouw+"
   },
   {
    "label": "AREI · BA verzekerd"
   }
  ],
  "stepsTitle": "Van het eerste telefoontje tot de oplevering.",
  "steps": [
   {
    "n": "1",
    "t": "Gratis plaatsbezoek",
    "d": "We komen ter plaatse om de werf te evalueren, de maten te nemen en uw behoeften te begrijpen."
   },
   {
    "n": "2",
    "t": "Gedetailleerde offerte binnen 48u",
    "d": "Een duidelijke offerte, post per post, zonder verborgen kosten. U weet precies wat u betaalt."
   },
   {
    "n": "3",
    "t": "Verzorgde uitvoering",
    "d": "Ons eigen team voert de werken uit. Eén aanspreekpunt houdt u op de hoogte bij elke stap."
   },
   {
    "n": "4",
    "t": "Oplevering & garantie",
    "d": "Gezamenlijke eindkeuring. Werf opgeruimd, tienjarige garantie, reactieve dienst na verkoop."
   }
  ],
  "cta": {
   "title": "Laten we praten.",
   "sub": "Antwoord binnen 24u, gratis plaatsbezoek, gedetailleerde offerte binnen 48u. Enkele foto's volstaan om te beginnen."
  },
  "footer": {
   "rights": "© 2026 Apollon Group BV (Apollon Construction) — 1700 Dilbeek",
   "vat": "BTW BE 1025.392.245",
   "address": "Oudesmidsestraat 20, 1700 Dilbeek",
   "hours": "Ma–Vr 8u–18u · Za 9u–13u",
   "zone": "Brussel 19 gemeenten, Waals- & Vlaams-Brabant",
   "legal": "Juridische vermeldingen",
   "rgpd": "AVG-beleid"
  },
  "nf": {
   "code": "404",
   "kicker": "Pagina niet gevonden",
   "title": "Deze pagina bestaat niet.",
   "text": "De link is misschien verouderd, of het adres bevat een fout. Hier kunt u verder.",
   "servicesLabel": "Onze diensten",
   "pagesLabel": "Hoofdpagina's",
   "helpLabel": "Meteen een antwoord nodig?",
   "home": "Terug naar de startpagina"
  },
  "home": {
   "seoTitle": "Binnenrenovatie Brussel | Apollon Construction",
   "seoDesc": "Badkamer, elektriciteit AREI, pleisterwerk, schilderwerk: één team, duidelijke offerte binnen 48 u, 6 % btw. Brussel en Brabant. Google 5/5.",
   "kicker": "Binnenrenovatie — Brussel & Brabant",
   "lead": "Badkamer, elektriciteit, pleisterwerk, schilderwerk, vloeren, gevel, dak: één team, een duidelijke offerte post per post, een propere werf.",
   "h1a": "Renoveren",
   "h1b": "zonder compromis.",
   "m1": "Binnenrenovatie, badkamer, elektriciteit, gevel. Vage offertes, vertragingen, vuile werven: we zagen wat er misloopt in de sector, en wij doen ",
   "m2": "het omgekeerde.",
   "servicesIntro": "Acht vakgebieden, één team. Geen verborgen onderaanneming, geen doorgeschoven verantwoordelijkheid: dezelfde hand van ruwbouw tot afwerking, in de 19 Brusselse gemeenten en in Brabant.",
   "worksTitle": "Het werk spreekt.",
   "worksLink": "Al onze realisaties →",
   "quote": "« We beloven niet de grootste te zijn. We beloven de meest serieuze te zijn. »",
   "aboutKicker": "Waarom wij",
   "aboutTitle": "Een jong bedrijf, ervaren professionals.",
   "aboutText": "Apollon Construction is een recent bedrijf, opgericht door professionals met meer dan 5 jaar ervaring in renovatie in Brussel. We creëerden Apollon om dingen anders te doen: propere werven, transparante opvolging en eerlijke prijzen. Elke werf telt. We behandelen de uwe alsof het de onze was — want onze reputatie hangt ervan af.",
   "aboutPoints": [
    [
     "Tweetalig team FR/NL",
     "Twee vaste contactpersonen om u in uw taal te bedienen."
    ],
    [
     "Reactiviteit",
     "Antwoord binnen 24u, offerte binnen 48u."
    ],
    [
     "Totale transparantie",
     "Gedetailleerde offerte post per post. Geen verrassingen op de eindfactuur."
    ],
    [
     "Verzekering & conformiteit",
     "BA beroepsaansprakelijkheid, installaties conform het AREI, toegang tot het beroep in orde."
    ]
   ],
   "archKicker": "Architecten, makelaars & promotoren",
   "archTitle": "Uw betrouwbare onderaannemer in Brussel.",
   "archText": "Nauwgezette naleving van de plannen, regelmatige fotorapportering, snelle opknapbeurt vóór verkoop of verhuur, multi-lot beheer en partnertarieven op volume. Een vast aanspreekpunt, contractuele termijnen die worden nageleefd.",
   "archLink": "Een samenwerking starten →",
   "tvaKicker": "Verlaagde btw",
   "tvaBig": "6",
   "tvaText": "btw op uw werken als uw woning ouder is dan 10 jaar. Het verlaagde tarief wordt rechtstreeks op de factuur toegepast, en we controleren de regionale premies samen met u.",
   "tvaLink": "Premies & btw →",
   "reviewsKicker": "Google beoordelingen",
   "reviewsTitle": "Wat onze klanten zeggen.",
   "reviewLink": "5.0 op Google · alle beoordelingen →",
   "zonesLabel": "Wij werken in:",
   "partnersLabel": "Partners & garanties"
  },
  "sp": {
   "kicker": "Diensten",
   "title": "Acht vakgebieden, één team.",
   "seoTitle": "Renovatiediensten in Brussel | Apollon Construction",
   "seoDesc": "Badkamer, elektriciteit AREI, keuken, pleisterwerk, gevel, dak: acht vakgebieden, één team in Brussel en Brabant. Offerte binnen 48 u.",
   "intro": "Van de badkamer tot het dak, één aanspreekpunt. Particulieren, architecten, vastgoedmakelaars — wij passen onze aanpak aan. Kies een dienst om te ontdekken wat ze omvat.",
   "detailKicker": "Dienst",
   "includesTitle": "Wat deze dienst omvat",
   "galleryTitle": "Realisaties",
   "otherTitle": "Andere diensten",
   "faqTitle": "Veelgestelde vragen",
   "caseKicker": "Recente werf",
   "primesNote": "Deze dienst kan in aanmerking komen voor regionale premies (Wallonië, Vlaanderen). We controleren uw situatie tijdens het gratis plaatsbezoek.",
   "primesLink": "Premies & btw bekijken →",
   "quoteBtn": "Offerte aanvragen voor deze dienst",
   "discover": "Ontdekken →",
   "zonesLabel": "Wij werken in:"
  },
  "projects": {
   "kicker": "Realisaties",
   "title": "Het werk spreekt.",
   "seoTitle": "Realisaties: onze werven in Brussel | Apollon",
   "seoDesc": "Badkamers, keukens, pleisterwerk, vocht, gevels: onze recente werven in Brussel en Brabant, in foto's vóór/na.",
   "intro": "Een selectie van recente werven in Brussel en Brabant. Alleen onze eigen werven, gefotografeerd door ons team. Filter per vakgebied.",
   "all": "Alle"
  },
  "lp": {
   "kicker": "Brussel & Brabant — antwoord binnen 24 u",
   "formTitle": "Ontvang uw gratis offerte",
   "formSub": "We bellen u binnen 24 werkuren terug. Vrijblijvend.",
   "call": "Bellen",
   "quote": "Gratis offerte",
   "orCall": "of bel rechtstreeks",
   "whyTitle": "Waarom klanten voor ons kiezen.",
   "why": [
    {
     "t": "Een duidelijke offerte, post per post",
     "d": "U weet precies wat u betaalt. Geen verrassingen op de eindfactuur."
    },
    {
     "t": "Eén team, van begin tot einde",
     "d": "Sanitair, elektriciteit, tegels, schilderwerk: onze eigen vakmannen, geen onderaanneming in cascade."
    },
    {
     "t": "Propere werf, deadlines gehaald",
     "d": "Afdekking, dagelijkse afvoer van puin, planning vastgelegd voor de start."
    }
   ],
   "photosTitle": "Onze recente werven",
   "faqTitle": "Veelgestelde vragen",
   "finalTitle": "Laten we over uw project praten.",
   "finalSub": "Beschrijf uw werken in twee regels, we bellen u binnen 24 u terug met de juiste vragen.",
   "backToForm": "Offerte aanvragen"
  },
  "consent": {
   "text": "We gebruiken meetcookies (Google Ads) om te weten welke advertenties u hierheen brengen. Geen doorverkoop van gegevens.",
   "accept": "Aanvaarden",
   "refuse": "Weigeren"
  },
  "contact": {
   "kicker": "Contact",
   "title": "Laten we praten.",
   "seoTitle": "Contact & gratis offerte | Apollon Construction Brussel",
   "seoDesc": "Gratis offerte binnen 48 u: badkamer, elektriciteit AREI, renovatie, gevel, dak in Brussel en Brabant. Antwoord binnen 24 u.",
   "intro": "Offerte, technische vraag of vaste samenwerking: we antwoorden u binnen 24 uur.",
   "form": {
    "title": "Aanvraag gratis offerte",
    "sub": "Antwoord binnen 24u — vrijblijvend",
    "name": "Volledige naam",
    "email": "E-mail",
    "phone": "Telefoon",
    "profile": "U bent",
    "profiles": [
     "Particulier",
     "Architect",
     "Vastgoedmakelaar",
     "Vastgoedpromotor",
     "Ingenieur / Studiebureau",
     "Andere"
    ],
    "service": "Type werken",
    "message": "Projectbeschrijving",
    "messagePh": "Beschrijf uw werken: type woning, ruimte(s), oppervlakte, gemeente, gewenste termijn...",
    "send": "Mijn aanvraag versturen",
    "rgpd": "Uw gegevens zijn beschermd en worden nooit doorverkocht (AVG)",
    "photos": "Foto's? Stuur ze na uw aanvraag naar info@apollonconstruction.be: zo wordt de offerte nauwkeuriger.",
    "sentTitle": "Bedankt, verzonden.",
    "sentText": "Aanvraag verzonden! We bellen u binnen 24u terug.",
    "sending": "Bezig met verzenden…",
    "error": "Verzenden mislukt. Probeer opnieuw of bel ons rechtstreeks op 0499 89 60 86.",
    "thanksSteps": [
     "We lezen uw aanvraag en bellen u binnen 24 werkuren terug.",
     "Gratis plaatsbezoek indien nodig, daarna een gedetailleerde offerte post per post binnen 48 u.",
     "Heeft u foto's? Stuur ze naar info@apollonconstruction.be, dan wordt de offerte nog preciezer."
    ],
    "thanksBack": "Terug naar home"
   },
   "labels": {
    "phone": "Telefoon",
    "email": "E-mail",
    "address": "Zetel",
    "zone": "Werkgebied",
    "hours": "Openingsuren"
   }
  }
 },
 "en": {
  "nav": {
   "home": "Home",
   "services": "Services",
   "projects": "Projects",
   "primes": "Grants & VAT",
   "contact": "Contact",
   "cta": "Free quote",
   "ctaShort": "Quote",
   "call": "Call",
   "orCall": "Or call us",
   "speaks": "Speaks",
   "hoursShort": "Mon–Sat",
   "whatsapp": "WhatsApp",
   "allServices": "All services →",
   "menuNote": "A project that combines several trades? That's our specialty.",
   "phone": "0499 89 60 86"
  },
  "stats": [
   {
    "n": "24h",
    "u": "",
    "l": "reply, in your language"
   },
   {
    "n": "48h",
    "u": "",
    "l": "itemised quote, line by line"
   },
   {
    "n": "0€",
    "u": "",
    "l": "site visit and travel"
   },
   {
    "n": "6",
    "u": "%",
    "l": "VAT on homes older than 10 years"
   }
  ],
  "trust": [
   {
    "label": "★★★★★ 5.0 Google"
   },
   {
    "label": "TrustUp Pro"
   },
   {
    "label": "Batibouw+"
   },
   {
    "label": "RGIE · Liability insured"
   }
  ],
  "stepsTitle": "From the first call to handover.",
  "steps": [
   {
    "n": "1",
    "t": "Free site visit",
    "d": "We visit your site to assess the works, take measurements and understand your needs."
   },
   {
    "n": "2",
    "t": "Detailed quote within 48h",
    "d": "A clear quote, line by line, no hidden costs. You know exactly what you pay."
   },
   {
    "n": "3",
    "t": "Quality execution",
    "d": "Our own team carries out the works. One contact keeps you informed at every step."
   },
   {
    "n": "4",
    "t": "Handover & guarantee",
    "d": "Final inspection together. Site cleaned, ten-year guarantee, responsive after-sales service."
   }
  ],
  "cta": {
   "title": "Let's talk.",
   "sub": "Reply within 24h, free site visit, detailed quote within 48h. A few photos are enough to get started."
  },
  "footer": {
   "rights": "© 2026 Apollon Group SRL (Apollon Construction) — 1700 Dilbeek",
   "vat": "VAT BE 1025.392.245",
   "address": "Oudesmidsestraat 20, 1700 Dilbeek",
   "hours": "Mon–Fri 8am–6pm · Sat 9am–1pm",
   "zone": "Brussels 19 municipalities, Walloon & Flemish Brabant",
   "legal": "Legal notices",
   "rgpd": "GDPR Policy"
  },
  "nf": {
   "code": "404",
   "kicker": "Page not found",
   "title": "This page doesn't exist.",
   "text": "The link may be out of date, or the address contains a typo. Here's where to go next.",
   "servicesLabel": "Our services",
   "pagesLabel": "Main pages",
   "helpLabel": "Need an answer right away?",
   "home": "Back to home"
  },
  "home": {
   "seoTitle": "Interior renovation Brussels | Apollon Construction",
   "seoDesc": "Bathroom, RGIE electrics, plastering, painting: one team, a clear quote within 48 h, 6% VAT. Brussels and Brabant. Google rating 5/5.",
   "kicker": "Interior renovation — Brussels & Brabant",
   "lead": "Bathroom, electrics, plastering, painting, flooring, façade, roofing: one team, a clear itemised quote, a clean site.",
   "h1a": "Renovate",
   "h1b": "without compromise.",
   "m1": "Interior renovation, bathrooms, electrics, façades. Vague quotes, delays, messy sites: we've seen what goes wrong in this industry, and we do ",
   "m2": "the opposite.",
   "servicesIntro": "Eight trades, one team. No hidden subcontracting, no passing the buck: the same hands from structural work to finishes, across the 19 municipalities of Brussels and Brabant.",
   "worksTitle": "The work speaks.",
   "worksLink": "All our projects →",
   "quote": "“We don't promise to be the biggest. We promise to be the most serious.”",
   "aboutKicker": "Why us",
   "aboutTitle": "A young company, experienced professionals.",
   "aboutText": "Apollon Construction is a recent company, founded by professionals with over 5 years of renovation experience in Brussels. We created Apollon to do things differently: clean sites, transparent follow-up and fair prices. Every project counts. We treat yours as if it were ours — because our reputation depends on it.",
   "aboutPoints": [
    [
     "Bilingual team FR/NL",
     "Two dedicated contacts to serve you in your language."
    ],
    [
     "Reactivity",
     "Reply within 24h, quote within 48h."
    ],
    [
     "Total transparency",
     "Detailed quote line by line. No surprises on the final invoice."
    ],
    [
     "Insurance & compliance",
     "Professional liability, RGIE-compliant installations, trade access in order."
    ]
   ],
   "archKicker": "Architects, agents & developers",
   "archTitle": "Your trusted subcontractor in Brussels.",
   "archText": "Plans followed to the letter, regular photo reporting, fast refurbishment before sale or letting, multi-unit management and partner rates on volume. A dedicated contact, contractual deadlines kept.",
   "archLink": "Start a collaboration →",
   "tvaKicker": "Reduced VAT",
   "tvaBig": "6",
   "tvaText": "VAT on your works if your home is more than 10 years old. The reduced rate is applied directly on the invoice, and we check the regional grants with you.",
   "tvaLink": "Grants & VAT →",
   "reviewsKicker": "Google reviews",
   "reviewsTitle": "What our clients say.",
   "reviewLink": "5.0 on Google · all reviews →",
   "zonesLabel": "We work in:",
   "partnersLabel": "Partners & guarantees"
  },
  "sp": {
   "kicker": "Services",
   "title": "Eight trades, one team.",
   "seoTitle": "Renovation services in Brussels | Apollon Construction",
   "seoDesc": "Bathroom, RGIE electrics, kitchen, plastering, façade, roofing: eight trades, one team in Brussels and Brabant. Quote within 48 h.",
   "intro": "From the bathroom to the roof, one point of contact. Homeowners, architects, estate agents — we adapt our approach. Choose a service to see what it includes.",
   "detailKicker": "Service",
   "includesTitle": "What this service includes",
   "galleryTitle": "Projects",
   "otherTitle": "Other services",
   "faqTitle": "Frequently asked questions",
   "caseKicker": "Recent project",
   "primesNote": "This service may be eligible for regional grants (Wallonia, Flanders). We check your situation during the free site visit.",
   "primesLink": "See grants & VAT →",
   "quoteBtn": "Request a quote for this service",
   "discover": "Discover →",
   "zonesLabel": "We work in:"
  },
  "projects": {
   "kicker": "Projects",
   "title": "The work speaks.",
   "seoTitle": "Projects: our renovations in Brussels | Apollon",
   "seoDesc": "Bathrooms, kitchens, plastering, damp, façades: our recent projects in Brussels and Brabant, in before/after photos.",
   "intro": "A selection of recent projects in Brussels and Brabant. Only our own sites, photographed by our team. Filter by trade.",
   "all": "All"
  },
  "lp": {
   "kicker": "Brussels & Brabant — reply within 24 h",
   "formTitle": "Get your free quote",
   "formSub": "Call back within 24 working hours. No obligation.",
   "call": "Call",
   "quote": "Free quote",
   "orCall": "or call us directly",
   "whyTitle": "Why clients choose us.",
   "why": [
    {
     "t": "A clear itemised quote",
     "d": "You know exactly what you pay for. No surprises on the final invoice."
    },
    {
     "t": "One team from start to finish",
     "d": "Plumbing, electrics, tiling, painting: our own workers, no chains of subcontractors."
    },
    {
     "t": "Clean site, deadlines kept",
     "d": "Protective sheeting, daily rubble removal, schedule fixed before we start."
    }
   ],
   "photosTitle": "Our recent projects",
   "faqTitle": "Frequently asked questions",
   "finalTitle": "Let's talk about your project.",
   "finalSub": "Describe your works in two lines, we call you back within 24 h with the right questions.",
   "backToForm": "Request a quote"
  },
  "consent": {
   "text": "We use measurement cookies (Google Ads) to know which ads bring you here. No data resale.",
   "accept": "Accept",
   "refuse": "Refuse"
  },
  "contact": {
   "kicker": "Contact",
   "title": "Let's talk.",
   "seoTitle": "Contact & free quote | Apollon Construction Brussels",
   "seoDesc": "Free quote within 48 h: bathroom, RGIE electrics, renovation, façade, roofing in Brussels and Brabant. Reply within 24 h.",
   "intro": "Quote, technical question or ongoing collaboration: we reply within 24 hours.",
   "form": {
    "title": "Free quote request",
    "sub": "Reply within 24h — no commitment",
    "name": "Full name",
    "email": "Email",
    "phone": "Phone",
    "profile": "You are",
    "profiles": [
     "Private individual",
     "Architect",
     "Real estate agent",
     "Property developer",
     "Engineer / Consultancy",
     "Other"
    ],
    "service": "Type of works",
    "message": "Project description",
    "messagePh": "Describe your works: property type, room(s), surface, municipality, desired timing...",
    "send": "Send my request",
    "rgpd": "Your data is protected and will never be sold (GDPR)",
    "photos": "Photos? Send them to info@apollonconstruction.be after your request for a more accurate quote.",
    "sentTitle": "Thank you, it's sent.",
    "sentText": "Request sent! We'll call you back within 24h.",
    "sending": "Sending…",
    "error": "Sending failed. Try again or call us directly on 0499 89 60 86.",
    "thanksSteps": [
     "We read your request and call you back within 24 working hours.",
     "Free site visit if needed, then a detailed itemised quote within 48 h.",
     "Got photos? Send them to info@apollonconstruction.be and the quote will be even more accurate."
    ],
    "thanksBack": "Back to home"
   },
   "labels": {
    "phone": "Phone",
    "email": "Email",
    "address": "Office",
    "zone": "Area covered",
    "hours": "Opening hours"
   }
  }
 }
};
export const AA = {
 "fr": {
  "kicker": "Avant / Après",
  "title": "Glissez pour voir la différence.",
  "before": "Avant",
  "after": "Après",
  "hint": "Glissez le curseur ↔",
  "caseTitle": "Cuisine — plafond, éclairage et peinture",
  "caseText": "Nouveau plafond avec caisson lumineux intégré, spots encastrés, corniches, climatisation encastrée et mise en peinture complète des murs. Mobilier et plans de travail protégés du premier au dernier jour.",
  "videos": "Le chantier en vidéo — avant / après",
  "videosText": "Deux chantiers filmés par notre équipe, du premier coup de burin aux finitions.",
  "view1": "Vue vers la fenêtre",
  "view2": "Vue vers le mur de fond",
  "view3": "Vue depuis la porte"
 },
 "nl": {
  "kicker": "Voor / Na",
  "title": "Schuif om het verschil te zien.",
  "before": "Voor",
  "after": "Na",
  "hint": "Verschuif de cursor ↔",
  "caseTitle": "Keuken — plafond, verlichting en schilderwerk",
  "caseText": "Nieuw plafond met geïntegreerde lichtkoof, inbouwspots, sierlijsten, ingebouwde airco en volledig schilderwerk van de muren. Meubels en werkbladen beschermd van de eerste tot de laatste dag.",
  "videos": "De werf in beeld — voor / na",
  "videosText": "Twee werven gefilmd door ons team, van de eerste beitelslag tot de afwerking.",
  "view1": "Zicht naar het raam",
  "view2": "Zicht naar de achterwand",
  "view3": "Zicht vanaf de deur"
 },
 "en": {
  "kicker": "Before / After",
  "title": "Drag to see the difference.",
  "before": "Before",
  "after": "After",
  "hint": "Drag the slider ↔",
  "caseTitle": "Kitchen — ceiling, lighting and painting",
  "caseText": "New ceiling with integrated light box, recessed spots, cornices, built-in air conditioning and full repainting of the walls. Units and worktops protected from the first day to the last.",
  "videos": "The site on video — before / after",
  "videosText": "Two projects filmed by our team, from the first chisel blow to the finishing touches.",
  "view1": "View towards the window",
  "view2": "View towards the back wall",
  "view3": "View from the door"
 }
};
export const CASES = [{"before":"/uploads/avant3.jpg","after":"/uploads/apres1.jpg"},{"before":"/uploads/avant2.jpg","after":"/uploads/apres2.jpg"},{"before":"/uploads/avant4.jpg","after":"/uploads/apres3.jpg"}];
export const VIDEOS = [
 {
  "src": "/uploads/video-sdb.mp4",
  "poster": "/uploads/video-sdb-poster.jpg",
  "label": {
   "fr": "Salle de bain",
   "nl": "Badkamer",
   "en": "Bathroom"
  },
  "title": {
   "fr": "Salle de bain — avant, pendant, après",
   "nl": "Badkamer — voor, tijdens, na",
   "en": "Bathroom — before, during, after"
  },
  "text": {
   "fr": "Murs mis à nu et plomberie refaite, puis douche à l'italienne avec paroi vitrée, carrelage effet marbre du sol au plafond, meuble-vasque suspendu et sèche-serviettes.",
   "nl": "Muren tot op de steen gestript en sanitair vernieuwd, daarna een inloopdouche met glazen wand, tegels in marmerlook van vloer tot plafond, hangend wastafelmeubel en handdoekradiator.",
   "en": "Walls stripped back and plumbing redone, then a walk-in shower with glass screen, marble-look tiles from floor to ceiling, wall-hung basin unit and towel radiator."
  }
 },
 {
  "src": "/uploads/video-sejour.mp4",
  "poster": "/uploads/video-sejour-poster.jpg",
  "label": {
   "fr": "Séjour",
   "nl": "Woonkamer",
   "en": "Living room"
  },
  "title": {
   "fr": "Séjour — murs remis à neuf et nouveau sol",
   "nl": "Woonkamer — muren vernieuwd en nieuwe vloer",
   "en": "Living room — walls renewed and new floor"
  },
  "text": {
   "fr": "Anciens revêtements arrachés, murs replâtrés et repeints, plinthes et pose d'un sol en bois neuf. Un séjour prêt à vivre, livré propre.",
   "nl": "Oude bekleding verwijderd, muren opnieuw gepleisterd en geschilderd, plinten en een nieuwe houten vloer. Een woonkamer klaar om in te leven, proper opgeleverd.",
   "en": "Old coverings stripped, walls re-plastered and repainted, skirting boards and a new wooden floor. A living room ready to live in, handed over clean."
  }
 }
];
export const BA_UI = {
 "fr": {
  "photos": "Le chantier en photos",
  "photosVideo": "Le chantier en photos et en vidéo",
  "during": "Pendant",
  "all": "Voir toutes les réalisations"
 },
 "nl": {
  "photos": "De werf in beeld",
  "photosVideo": "De werf in foto's en video",
  "during": "Tijdens",
  "all": "Bekijk alle realisaties"
 },
 "en": {
  "photos": "The job in pictures",
  "photosVideo": "The job in pictures and on video",
  "during": "During",
  "all": "See all projects"
 }
};
export const BA_GROUPS = [
 {
  "id": "escalier-zaventem",
  "title": {
   "fr": "Hall et escalier remis à neuf, sur deux niveaux",
   "nl": "Hal en trap vernieuwd, over twee verdiepingen",
   "en": "Hall and staircase renewed, over two storeys"
  },
  "place": {
   "fr": "Maison à Zaventem",
   "nl": "Woning in Zaventem",
   "en": "House in Zaventem"
  },
  "text": {
   "fr": "Un hall ouvert sur deux niveaux, où tout a été repris : murs refaits depuis un échafaudage monté dans la cage d'escalier, nouveau sol, suspension en cascade au-dessus de l'entrée. L'escalier tournant, dont le vernis sombre s'écaillait dès les premières marches, a été poncé à blanc puis remis en teinte bois naturel ; contremarches, limons, rampe et balustres sont passés en noir mat.",
   "nl": "Een hal die over twee verdiepingen open is en waar alles is aangepakt: muren vernieuwd vanop een stelling in het trappenhuis, een nieuwe vloer en een trapsgewijze hanglamp boven de inkom. De houten draaitrap, waarvan de donkere vernis al vanaf de eerste treden afbladderde, is kaal geschuurd en opnieuw afgewerkt in een natuurlijke houttint; stootborden, trapbomen, leuning en spijlen kregen een matzwarte afwerking.",
   "en": "A hall open over two storeys, where everything was redone: walls renewed from a scaffold set up in the stairwell, new flooring and a cascading pendant light above the entrance. The winding timber staircase, whose dark varnish was flaking from the very first steps, was sanded back to bare wood and refinished in a natural wood tone; risers, strings, handrail and balusters were painted matt black."
  },
  "ratio": "4/5",
  "sliders": [
   {
    "id": "hall",
    "before": "/uploads/realisations/esc-hall-avant.jpg",
    "after": "/uploads/realisations/esc-hall-apres.jpg",
    "view": {
     "fr": "Le hall et l'escalier",
     "nl": "De hal en de trap",
     "en": "The hall and the staircase"
    }
   },
   {
    "id": "depart",
    "before": "/uploads/realisations/esc-depart-avant.jpg",
    "after": "/uploads/realisations/esc-depart-apres.jpg",
    "view": {
     "fr": "Les premières marches",
     "nl": "De eerste treden",
     "en": "The first steps"
    }
   }
  ],
  "photos": [
   {
    "img": "/uploads/realisations/esc-t-poteau.jpg",
    "cap": {
     "fr": "Avant : vernis écaillé",
     "nl": "Voor: afgebladderde vernis",
     "en": "Before: flaking varnish"
    }
   },
   {
    "img": "/uploads/realisations/esc-t-echafaudage.jpg",
    "cap": {
     "fr": "Pendant : échafaudage pour les murs",
     "nl": "Tijdens: stelling voor de muren",
     "en": "During: scaffold for the walls"
    }
   },
   {
    "img": "/uploads/realisations/esc-t-poncage.jpg",
    "cap": {
     "fr": "Marches poncées à blanc",
     "nl": "Treden kaal geschuurd",
     "en": "Treads sanded to bare wood"
    }
   },
   {
    "img": "/uploads/realisations/esc-t-limon.jpg",
    "cap": {
     "fr": "Première marche et nouveau sol",
     "nl": "Eerste trede en nieuwe vloer",
     "en": "First step and new floor"
    }
   },
   {
    "img": "/uploads/realisations/esc-t-palier.jpg",
    "cap": {
     "fr": "Depuis le palier : rampe et suspension",
     "nl": "Vanop de overloop: leuning en hanglamp",
     "en": "From the landing: handrail and pendant light"
    }
   },
   {
    "img": "/uploads/realisations/esc-t-porte.jpg",
    "cap": {
     "fr": "Le hall vu depuis la porte d'entrée",
     "nl": "De hal gezien vanaf de voordeur",
     "en": "The hall seen from the front door"
    }
   }
  ]
 },
 {
  "id": "salle-de-bain-recomposee",
  "title": {
   "fr": "Salle de bain entièrement recomposée",
   "nl": "Badkamer volledig heringericht",
   "en": "Bathroom completely rearranged"
  },
  "text": {
   "fr": "La douche d'angle à rideau et le lave-linge coincé entre la douche et le lavabo ont laissé place à une autre disposition : une douche en niche, carrelée de carreaux sombres posés à la verticale et fermée par une porte coulissante à cadre doré, un meuble-vasque en bois avec miroir et appliques, un nouveau sol, et une niche séparée pour le lave-linge, raccordements prêts.",
   "nl": "De hoekdouche met gordijn en de wasmachine tussen douche en wastafel hebben plaatsgemaakt voor een andere indeling: een douche in een nis, betegeld met donkere, verticaal geplaatste tegels en afgesloten met een schuifdeur met goudkleurig kader, een houten wastafelmeubel met spiegel en wandlampen, een nieuwe vloer en een aparte nis voor de wasmachine, met de aansluitingen klaar.",
   "en": "The corner shower with its curtain and the washing machine squeezed between shower and basin have given way to a new layout: a shower set in a niche, tiled with dark tiles laid vertically and closed by a sliding door with a gold-finish frame, a timber vanity unit with mirror and wall lights, new flooring, and a separate niche for the washing machine with its connections ready."
  },
  "ratio": "4/5",
  "thumbRatio": "4/5",
  "cols": 3,
  "sliders": [
   {
    "id": "avant-apres",
    "before": "/uploads/realisations/sdb2-avant.jpg",
    "after": "/uploads/realisations/sdb2-apres.jpg",
    "view": {
     "fr": "Avant et après, vus depuis la porte",
     "nl": "Voor en na, gezien vanaf de deur",
     "en": "Before and after, seen from the door"
    }
   },
   {
    "id": "pendant-apres",
    "before": "/uploads/realisations/sdb2-pendant.jpg",
    "after": "/uploads/realisations/sdb2-apres2.jpg",
    "view": {
     "fr": "La douche : carrelage posé, puis terminée",
     "nl": "De douche: tegels geplaatst, daarna afgewerkt",
     "en": "The shower: tiles laid, then finished"
    },
    "during": true
   }
  ],
  "photos": [
   {
    "img": "/uploads/realisations/sdb2-t-carrelage.jpg",
    "cap": {
     "fr": "Pendant : carrelage posé, arrivées d'eau en attente",
     "nl": "Tijdens: tegels geplaatst, wateraansluitingen klaar",
     "en": "During: tiles laid, water feeds waiting"
    }
   },
   {
    "img": "/uploads/realisations/sdb2-t-sol.jpg",
    "cap": {
     "fr": "Pendant : sol préparé, niche du lave-linge",
     "nl": "Tijdens: vloer voorbereid, nis voor de wasmachine",
     "en": "During: floor prepared, washing-machine niche"
    }
   },
   {
    "img": "/uploads/realisations/sdb2-t-meuble.jpg",
    "cap": {
     "fr": "Meuble-vasque, miroir et applique",
     "nl": "Wastafelmeubel, spiegel en wandlamp",
     "en": "Vanity unit, mirror and wall light"
    }
   },
   {
    "img": "/uploads/realisations/sdb2-t-machine.jpg",
    "cap": {
     "fr": "Niche du lave-linge, raccordements prêts",
     "nl": "Nis voor de wasmachine, aansluitingen klaar",
     "en": "Washing-machine niche, connections ready"
    }
   }
  ]
 },
 {
  "id": "appartement-a-z",
  "title": {
   "fr": "Appartement rénové de A à Z",
   "nl": "Appartement gerenoveerd van A tot Z",
   "en": "Apartment renovated from A to Z"
  },
  "place": {
   "fr": "Bruxelles",
   "nl": "Brussel",
   "en": "Brussels"
  },
  "text": {
   "fr": "Cuisine équipée, salle de bain avec douche à la place de l'ancienne baignoire, carrelage grand format dans le couloir, sol stratifié dans le salon et les chambres, et peinture de tout l'appartement.",
   "nl": "Ingerichte keuken, badkamer met douche in plaats van het oude bad, grootformaattegels in de gang, laminaat in de woonkamer en de slaapkamers, en schilderwerk in het hele appartement.",
   "en": "Fitted kitchen, bathroom with a shower replacing the old bathtub, large-format tiles in the hallway, laminate flooring in the living room and bedrooms, and the whole apartment repainted."
  },
  "ratio": "8/7",
  "sliders": [
   {
    "id": "sdb",
    "before": "/uploads/realisations/az-sdb-avant.jpg",
    "after": "/uploads/realisations/az-sdb-apres.jpg",
    "view": {
     "fr": "Salle de bain",
     "nl": "Badkamer",
     "en": "Bathroom"
    }
   },
   {
    "id": "cuisine",
    "before": "/uploads/realisations/az-cuisine-avant.jpg",
    "after": "/uploads/realisations/az-cuisine-apres.jpg",
    "view": {
     "fr": "Cuisine",
     "nl": "Keuken",
     "en": "Kitchen"
    }
   },
   {
    "id": "couloir",
    "before": "/uploads/realisations/az-couloir-pendant.jpg",
    "after": "/uploads/realisations/az-couloir-apres.jpg",
    "view": {
     "fr": "Couloir",
     "nl": "Gang",
     "en": "Hallway"
    },
    "during": true
   },
   {
    "id": "salon",
    "before": "/uploads/realisations/az-salon-pendant.jpg",
    "after": "/uploads/realisations/az-salon-apres.jpg",
    "view": {
     "fr": "Salon",
     "nl": "Woonkamer",
     "en": "Living room"
    },
    "during": true
   }
  ],
  "photos": [
   {
    "img": "/uploads/realisations/az-t-sdb-carrelage.jpg",
    "cap": {
     "fr": "Salle de bain : carrelage posé",
     "nl": "Badkamer: tegels geplaatst",
     "en": "Bathroom: tiles laid"
    }
   },
   {
    "img": "/uploads/realisations/az-t-cuisine-nu.jpg",
    "cap": {
     "fr": "Cuisine : mise à nu",
     "nl": "Keuken: gestript",
     "en": "Kitchen: stripped out"
    }
   },
   {
    "img": "/uploads/realisations/az-t-cuisine-fenetre.jpg",
    "cap": {
     "fr": "Cuisine : côté fenêtre",
     "nl": "Keuken: raamzijde",
     "en": "Kitchen: window side"
    }
   },
   {
    "img": "/uploads/realisations/az-t-couloir-dalles.jpg",
    "cap": {
     "fr": "Couloir : premières dalles",
     "nl": "Gang: de eerste tegels",
     "en": "Hallway: first tiles down"
    }
   },
   {
    "img": "/uploads/realisations/az-t-couloir-peinture.jpg",
    "cap": {
     "fr": "Couloir : peinture en cours",
     "nl": "Gang: schilderwerk bezig",
     "en": "Hallway: painting in progress"
    }
   },
   {
    "img": "/uploads/realisations/az-t-entree.jpg",
    "cap": {
     "fr": "Entrée : deux teintes",
     "nl": "Inkom: twee tinten",
     "en": "Entrance: two tones"
    }
   }
  ]
 },
 {
  "id": "sous-les-toits-molenbeek",
  "title": {
   "fr": "Sous les toits : séjour, chambre et combles de rangement",
   "nl": "Onder het dak: woonkamer, slaapkamer en bergzolder",
   "en": "Under the roof: living room, bedroom and storage loft"
  },
  "place": {
   "fr": "Molenbeek-Saint-Jean",
   "nl": "Sint-Jans-Molenbeek",
   "en": "Molenbeek-Saint-Jean"
  },
  "text": {
   "fr": "Séjour sous la pente : plancher refait sur lambourdes, pente et muret replaqués, sol neuf et peinture. Chambre : plafond isolé et refermé avec spots encastrés, murs et sol refaits, dressing sur toute la longueur du mur. Au-dessus, les combles ont été isolés, plaqués et équipés d'un plancher pour servir de rangement, avec une échelle escamotable dans le hall.",
   "nl": "Woonkamer onder de dakhelling: vloer vernieuwd op balkjes, schuine wand en kniemuur opnieuw bekleed, nieuwe vloer en schilderwerk. Slaapkamer: plafond geïsoleerd en dichtgemaakt met inbouwspots, muren en vloer vernieuwd, kleerkast over de volledige lengte van de muur. Daarboven is de zolder geïsoleerd, met platen afgewerkt en van een vloer voorzien om als berging te dienen, met een vlizotrap in de hal.",
   "en": "Living room under the slope: floor rebuilt on battens, sloping wall and knee wall re-boarded, new flooring and paint. Bedroom: ceiling insulated and closed up with recessed spotlights, walls and floor redone, wardrobe along the full length of the wall. Above, the loft was insulated, boarded and given a floor to serve as storage, with a fold-away ladder in the hall."
  },
  "ratio": "1/1",
  "thumbRatio": "6/5",
  "sliders": [
   {
    "id": "sejour",
    "before": "/uploads/realisations/mb-sejour-pendant.jpg",
    "after": "/uploads/realisations/mb-sejour-apres.jpg",
    "view": {
     "fr": "Séjour sous les toits",
     "nl": "Woonkamer onder het dak",
     "en": "Living room under the roof"
    },
    "during": true
   },
   {
    "id": "chambre",
    "before": "/uploads/realisations/mb-chambre-pendant.jpg",
    "after": "/uploads/realisations/mb-chambre-apres.jpg",
    "view": {
     "fr": "Chambre et dressing",
     "nl": "Slaapkamer en kleerkast",
     "en": "Bedroom and wardrobe"
    },
    "during": true
   },
   {
    "id": "combles",
    "before": "/uploads/realisations/mb-combles-pendant.jpg",
    "after": "/uploads/realisations/mb-combles-apres.jpg",
    "view": {
     "fr": "Combles de rangement",
     "nl": "Bergzolder",
     "en": "Storage loft"
    },
    "tagB": {
     "fr": "Isolation",
     "nl": "Isolatie",
     "en": "Insulation"
    },
    "tagA": {
     "fr": "Plaques et plancher",
     "nl": "Platen en vloer",
     "en": "Boards and floor"
    }
   }
  ],
  "photos": [
   {
    "img": "/uploads/realisations/mb-t-sejour-vide.jpg",
    "cap": {
     "fr": "Séjour terminé, encore vide",
     "nl": "Woonkamer klaar, nog leeg",
     "en": "Living room finished, still empty"
    }
   },
   {
    "img": "/uploads/realisations/mb-t-chambre-plafond.jpg",
    "cap": {
     "fr": "Chambre : plafond ouvert et isolé",
     "nl": "Slaapkamer: plafond open en geïsoleerd",
     "en": "Bedroom: ceiling opened up and insulated"
    }
   },
   {
    "img": "/uploads/realisations/mb-t-chambre-meublee.jpg",
    "cap": {
     "fr": "Chambre meublée : le dressing",
     "nl": "Slaapkamer ingericht: de kleerkast",
     "en": "Bedroom furnished: the wardrobe"
    }
   },
   {
    "img": "/uploads/realisations/mb-t-hall-echelle.jpg",
    "cap": {
     "fr": "Hall : l'échelle vers les combles",
     "nl": "Hal: de ladder naar de zolder",
     "en": "Hall: the ladder to the loft"
    }
   }
  ]
 },
 {
  "id": "tableaux-electriques",
  "title": {
   "fr": "Électricité : quatre tableaux refaits, dans deux maisons",
   "nl": "Elektriciteit: vier verdeelborden vernieuwd, in twee woningen",
   "en": "Electrics: four consumer units replaced, in two houses"
  },
  "place": {
   "fr": "Zaventem et Etterbeek",
   "nl": "Zaventem en Etterbeek",
   "en": "Zaventem and Etterbeek"
  },
  "text": {
   "fr": "À Zaventem, les deux anciens tableaux posés côte à côte laissent place à deux tableaux neufs, l'un de quatre rangées, l'autre de trois, où chaque circuit est repéré. À Etterbeek, dans une autre maison, deux tableaux sont refaits : le tableau principal, où des disjoncteurs compacts tiennent en deux rangées dans leur caisson, et le tableau du haut, qui regroupe les circuits d'une partie de la maison.",
   "nl": "In Zaventem maken de twee oude verdeelborden die naast elkaar hingen plaats voor twee nieuwe borden, één van vier rijen en één van drie, waarop elke kring gemarkeerd is. In Etterbeek, in een andere woning, zijn twee borden vernieuwd: het hoofdbord, waar compacte automaten in twee rijen in hun kast passen, en het bord op de verdieping, dat de kringen van een deel van de woning groepeert.",
   "en": "In Zaventem, the two old boards that hung side by side give way to two new consumer units, one with four rows and one with three, with every circuit labelled. In Etterbeek, in another house, two boards were replaced: the main board, where compact breakers fit in two rows inside their casing, and the upstairs board, which groups the circuits for part of the house."
  },
  "ratio": "4/5",
  "thumbRatio": "4/5",
  "sliders": [
   {
    "id": "zaventem",
    "before": "/uploads/realisations/el-zav2-avant.jpg",
    "after": "/uploads/realisations/el-zav2-apres.jpg",
    "view": {
     "fr": "Zaventem : les deux anciens tableaux, puis les deux nouveaux (deux photos réunies)",
     "nl": "Zaventem: de twee oude borden, daarna de twee nieuwe (twee foto's samengevoegd)",
     "en": "Zaventem: the two old boards, then the two new ones (two photos joined)"
    },
    "ratio": "1500/918",
    "span": 8
   },
   {
    "id": "etterbeek",
    "before": "/uploads/realisations/el-ett-avant.jpg",
    "after": "/uploads/realisations/el-ett-apres.jpg",
    "view": {
     "fr": "Etterbeek : tableau principal",
     "nl": "Etterbeek: hoofdbord",
     "en": "Etterbeek: main board"
    },
    "span": 4
   }
  ],
  "photos": [
   {
    "img": "/uploads/realisations/el-t-zav-quatre.jpg",
    "cap": {
     "fr": "Zaventem : le tableau de quatre rangées",
     "nl": "Zaventem: het bord met vier rijen",
     "en": "Zaventem: the four-row unit"
    }
   },
   {
    "img": "/uploads/realisations/el-t-zav-second.jpg",
    "cap": {
     "fr": "Zaventem : le second tableau, trois rangées",
     "nl": "Zaventem: het tweede bord, drie rijen",
     "en": "Zaventem: the second unit, three rows"
    }
   },
   {
    "img": "/uploads/realisations/el-t-zav-cablage.jpg",
    "cap": {
     "fr": "Zaventem : le câblage, capot retiré",
     "nl": "Zaventem: de bedrading, zonder afdekkap",
     "en": "Zaventem: the wiring, cover removed"
    }
   },
   {
    "img": "/uploads/realisations/el-t-ett-cablage.jpg",
    "cap": {
     "fr": "Etterbeek : le câblage du tableau principal",
     "nl": "Etterbeek: de bedrading van het hoofdbord",
     "en": "Etterbeek: wiring of the main board"
    }
   },
   {
    "img": "/uploads/realisations/el-t-haut-avant.jpg",
    "cap": {
     "fr": "Etterbeek, tableau du haut : avant",
     "nl": "Etterbeek, bord op de verdieping: voor",
     "en": "Etterbeek, upstairs board: before"
    }
   },
   {
    "img": "/uploads/realisations/el-t-haut-nouveau.jpg",
    "cap": {
     "fr": "Etterbeek, tableau du haut : le nouveau, en cours de pose",
     "nl": "Etterbeek, bord op de verdieping: het nieuwe, in opbouw",
     "en": "Etterbeek, upstairs board: the new one, being fitted"
    }
   }
  ]
 },
 {
  "id": "chassis-imitation-bois",
  "title": {
   "fr": "Châssis remplacés : imitation bois dehors, blanc dedans",
   "nl": "Ramen vervangen: houtlook buiten, wit binnen",
   "en": "Windows replaced: wood look outside, white inside"
  },
  "text": {
   "fr": "Dans cette maison en briques, les anciens châssis foncés ont été déposés et remplacés par des châssis neufs, avec volets roulants assortis : imitation bois côté extérieur, blanc côté pièce. La teinte se choisit avec le client.",
   "nl": "In deze bakstenen woning zijn de oude donkere ramen uitgebroken en vervangen door nieuwe ramen met bijpassende rolluiken: houtlook aan de buitenkant, wit aan de binnenkant. De kleur wordt samen met de klant gekozen.",
   "en": "In this brick house, the old dark frames were taken out and replaced with new windows and matching roller shutters: wood look on the outside, white on the room side. The colour is chosen with the client."
  },
  "ratio": "4/5",
  "thumbRatio": "4/5",
  "sliders": [
   {
    "id": "facade",
    "img": "/uploads/realisations/ch-facade.jpg",
    "view": {
     "fr": "Côté extérieur : châssis imitation bois et volet assorti",
     "nl": "Buitenkant: ramen in houtlook met bijpassend rolluik",
     "en": "Outside: wood-look frames and matching shutter"
    },
    "ratio": "1500/918",
    "span": 8
   },
   {
    "id": "angle",
    "before": "/uploads/realisations/ch-angle-avant.jpg",
    "after": "/uploads/realisations/ch-angle-apres.jpg",
    "view": {
     "fr": "Dans l'angle de la pièce : les anciens châssis, puis les nouveaux posés",
     "nl": "In de hoek van de kamer: de oude ramen, daarna de nieuwe geplaatst",
     "en": "In the corner of the room: the old frames, then the new ones fitted"
    },
    "span": 4,
    "tagA": {
     "fr": "Posés",
     "nl": "Geplaatst",
     "en": "Fitted"
    }
   }
  ],
  "photos": [
   {
    "img": "/uploads/realisations/ch-t-baie-avant.jpg",
    "cap": {
     "fr": "Avant : l'ancienne baie",
     "nl": "Voor: het oude raam",
     "en": "Before: the old bay"
    }
   },
   {
    "img": "/uploads/realisations/ch-t-pose.jpg",
    "cap": {
     "fr": "Pendant la pose : un ouvrant mis en place",
     "nl": "Tijdens de plaatsing: een raamvleugel wordt geplaatst",
     "en": "During fitting: a sash going in"
    }
   },
   {
    "img": "/uploads/realisations/ch-t-baie.jpg",
    "cap": {
     "fr": "La nouvelle baie en trois parties, volet intégré",
     "nl": "Het nieuwe driedelige raam met ingebouwd rolluik",
     "en": "The new three-part window with built-in shutter"
    }
   },
   {
    "img": "/uploads/realisations/ch-t-simple.jpg",
    "cap": {
     "fr": "Fenêtre simple, côté intérieur",
     "nl": "Enkel raam, binnenzijde",
     "en": "Single window, room side"
    }
   },
   {
    "img": "/uploads/realisations/ch-t-teinte.jpg",
    "cap": {
     "fr": "Détail : la finition imitation bois",
     "nl": "Detail: de afwerking in houtlook",
     "en": "Detail: the wood-look finish"
    }
   }
  ],
  "video": {
   "src": "/uploads/realisations/ch-v-ouverture.mp4",
   "poster": "/uploads/realisations/ch-v-ouverture-poster.jpg",
   "cap": {
    "fr": "En vidéo : essai d'ouverture après la pose",
    "nl": "In beeld: het raam getest na plaatsing",
    "en": "On video: testing the opening after fitting"
   }
  }
 },
 {
  "id": "cuisine-zaventem",
  "title": {
   "fr": "Cuisine — plafond, éclairage et peinture",
   "nl": "Keuken — plafond, verlichting en schilderwerk",
   "en": "Kitchen — ceiling, lighting and painting"
  },
  "place": {
   "fr": "Maison à Zaventem",
   "nl": "Woning in Zaventem",
   "en": "House in Zaventem"
  },
  "text": {
   "fr": "Nouveau plafond avec caisson lumineux intégré, spots encastrés, corniches, climatisation encastrée et mise en peinture complète des murs. Mobilier et plans de travail protégés du premier au dernier jour.",
   "nl": "Nieuw plafond met geïntegreerde lichtkoof, inbouwspots, sierlijsten, ingebouwde airco en volledig schilderwerk van de muren. Meubels en werkbladen beschermd van de eerste tot de laatste dag.",
   "en": "New ceiling with integrated light box, recessed spots, cornices, built-in air conditioning and full repainting of the walls. Units and worktops protected from the first day to the last."
  },
  "ratio": "4/3",
  "sliders": [
   {
    "id": "fenetre",
    "before": "/uploads/avant3.jpg",
    "after": "/uploads/apres1.jpg",
    "view": {
     "fr": "Vue vers la fenêtre",
     "nl": "Zicht naar het raam",
     "en": "View towards the window"
    }
   },
   {
    "id": "fond",
    "before": "/uploads/avant2.jpg",
    "after": "/uploads/apres2.jpg",
    "view": {
     "fr": "Vue vers le mur de fond",
     "nl": "Zicht naar de achterwand",
     "en": "View towards the back wall"
    }
   },
   {
    "id": "porte",
    "before": "/uploads/avant4.jpg",
    "after": "/uploads/apres3.jpg",
    "view": {
     "fr": "Vue depuis la porte",
     "nl": "Zicht vanaf de deur",
     "en": "View from the door"
    }
   }
  ],
  "photos": []
 }
];
export const BA_SERVICE = {
 "cuisine": {
  "title": {
   "fr": "Nos cuisines, avant et après.",
   "nl": "Onze keukens, voor en na.",
   "en": "Our kitchens, before and after."
  },
  "replaceGallery": true,
  "groups": [
   {
    "id": "a-z-cuisine",
    "title": {
     "fr": "Appartement rénové de A à Z : la cuisine",
     "nl": "Appartement gerenoveerd van A tot Z: de keuken",
     "en": "Apartment renovated from A to Z: the kitchen"
    },
    "place": {
     "fr": "Bruxelles",
     "nl": "Brussel",
     "en": "Brussels"
    },
    "ratio": "8/7",
    "sliders": [
     {
      "id": "cuisine",
      "before": "/uploads/realisations/az-cuisine-avant.jpg",
      "after": "/uploads/realisations/az-cuisine-apres.jpg",
      "view": {
       "fr": "Avant et après : glissez pour comparer",
       "nl": "Voor en na: schuif om te vergelijken",
       "en": "Before and after: drag to compare"
      }
     }
    ],
    "photos": [
     {
      "img": "/uploads/realisations/az-t-cuisine-nu.jpg",
      "cap": {
       "fr": "Mise à nu, avant la pose",
       "nl": "Gestript, voor de plaatsing",
       "en": "Stripped out, before fitting"
      }
     },
     {
      "img": "/uploads/realisations/az-t-cuisine-fenetre.jpg",
      "cap": {
       "fr": "Côté fenêtre : colonnes et four",
       "nl": "Raamzijde: kolomkasten en oven",
       "en": "Window side: tall units and oven"
      }
     },
     {
      "img": "/uploads/realisations/az-t-cuisine-evier.jpg",
      "cap": {
       "fr": "Évier, plan de travail et crédence",
       "nl": "Spoelbak, werkblad en spatwand",
       "en": "Sink, worktop and splashback"
      }
     }
    ],
    "video": {
     "src": "/uploads/realisations/az-cuisine.mp4",
     "poster": "/uploads/realisations/az-cuisine-poster.jpg",
     "cap": {
      "fr": "En vidéo : la cuisine terminée",
      "nl": "In beeld: de afgewerkte keuken",
      "en": "On video: the finished kitchen"
     }
    }
   },
   {
    "id": "sous-les-toits-cuisine",
    "title": {
     "fr": "Sous les toits, à Molenbeek : la cuisine sous pente",
     "nl": "Onder het dak in Molenbeek: de keuken onder de dakhelling",
     "en": "Under the roof in Molenbeek: the kitchen under the slope"
    },
    "place": {
     "fr": "Molenbeek-Saint-Jean",
     "nl": "Sint-Jans-Molenbeek",
     "en": "Molenbeek-Saint-Jean"
    },
    "text": {
     "fr": "Une cuisine en L logée sous la pente du toit et sa fenêtre : meubles bas et hauts, plan de travail sombre et crédence carrelée dans le même ton.",
     "nl": "Een L-vormige keuken onder de dakhelling en het dakraam: onder- en bovenkasten, een donker werkblad en een betegelde spatwand in dezelfde tint.",
     "en": "An L-shaped kitchen tucked under the roof slope and its skylight: base and wall units, a dark worktop and a tiled splashback in the same tone."
    },
    "ratio": "8/7",
    "sliders": [
     {
      "id": "cuisine",
      "img": "/uploads/realisations/mb-cuisine-grand.jpg",
      "view": {
       "fr": "La cuisine terminée",
       "nl": "De afgewerkte keuken",
       "en": "The finished kitchen"
      }
     }
    ],
    "photos": [
     {
      "img": "/uploads/realisations/mb-t-cuisine-avant.jpg",
      "cap": {
       "fr": "Avant la pose des meubles",
       "nl": "Voor de plaatsing van de kasten",
       "en": "Before the units went in"
      }
     },
     {
      "img": "/uploads/realisations/mb-t-cuisine-pose.jpg",
      "cap": {
       "fr": "Crédence en cours de pose",
       "nl": "Spatwand wordt geplaatst",
       "en": "Splashback going up"
      }
     }
    ],
    "video": {
     "src": "/uploads/realisations/mb-v-cuisine-pose.mp4",
     "poster": "/uploads/realisations/mb-v-cuisine-pose-poster.jpg",
     "cap": {
      "fr": "En vidéo : la cuisine en cours de pose",
      "nl": "In beeld: de keuken in opbouw",
      "en": "On video: the kitchen being fitted"
     }
    }
   }
  ],
  "othersTitle": {
   "fr": "D'autres cuisines réalisées",
   "nl": "Andere gerealiseerde keukens",
   "en": "More kitchens we have fitted"
  },
  "others": [
   {
    "img": "/uploads/realisations/cui-chene-marbre.jpg",
    "cap": {
     "fr": "Décor chêne et blanc, crédence effet marbre",
     "nl": "Eikdecor en wit, spatwand in marmerlook",
     "en": "Oak finish and white, marble-look splashback"
    }
   },
   {
    "img": "/uploads/realisations/cui-blanche-ilot.jpg",
    "cap": {
     "fr": "Cuisine blanche à cadres, avec îlot central",
     "nl": "Witte kaderkeuken met kookeiland",
     "en": "White framed-front kitchen with a central island"
    }
   },
   {
    "img": "/uploads/realisations/cui-blanc-chene.jpg",
    "cap": {
     "fr": "Cuisine en longueur, blanc et décor chêne, colonnes hautes",
     "nl": "Rechte keuken in wit en eikdecor, met hoge kasten",
     "en": "Single-wall kitchen in white and oak finish, with tall units"
    }
   },
   {
    "img": "/uploads/realisations/cui-grege-angle.jpg",
    "cap": {
     "fr": "Cuisine d'angle grège, étagères noires",
     "nl": "Hoekkeuken in greige met zwarte open kast",
     "en": "Greige corner kitchen with black open shelving"
    }
   },
   {
    "img": "/uploads/realisations/cui-gris-u.jpg",
    "cap": {
     "fr": "Cuisine en U sans poignées, gris mat",
     "nl": "Greeploze U-keuken in mat grijs",
     "en": "Handleless U-shaped kitchen in matt grey"
    }
   }
  ]
 },
 "salle-de-bain": {
  "title": {
   "fr": "Nos salles de bain, avant et après.",
   "nl": "Onze badkamers, voor en na.",
   "en": "Our bathrooms, before and after."
  },
  "replaceGallery": true,
  "groups": [
   {
    "id": "salle-de-bain-marbre",
    "title": {
     "fr": "Salle de bain effet marbre : avant, pendant, après",
     "nl": "Badkamer in marmerlook: voor, tijdens, na",
     "en": "Marble-look bathroom: before, during, after"
    },
    "text": {
     "fr": "Murs mis à nu et plomberie refaite, puis douche à l'italienne avec paroi vitrée, carrelage effet marbre du sol au plafond, meuble-vasque suspendu et sèche-serviettes.",
     "nl": "Muren tot op de steen gestript en sanitair vernieuwd, daarna een inloopdouche met glazen wand, tegels in marmerlook van vloer tot plafond, hangend wastafelmeubel en handdoekradiator.",
     "en": "Walls stripped back and plumbing redone, then a walk-in shower with glass screen, marble-look tiles from floor to ceiling, wall-hung basin unit and towel radiator."
    },
    "ratio": "4/5",
    "thumbRatio": "4/5",
    "cols": 3,
    "sliders": [
     {
      "id": "video",
      "video": "/uploads/video-sdb.mp4",
      "poster": "/uploads/video-sdb-poster.jpg",
      "view": {
       "fr": "En vidéo : avant, pendant, après",
       "nl": "In beeld: voor, tijdens, na",
       "en": "On video: before, during, after"
      },
      "ratio": "9/16"
     },
     {
      "id": "avant-apres",
      "before": "/uploads/realisations/sdbm-avant.jpg",
      "after": "/uploads/realisations/sdbm-apres.jpg",
      "view": {
       "fr": "Avant et après (images tirées de la vidéo)",
       "nl": "Voor en na (beelden uit de video)",
       "en": "Before and after (stills from the video)"
      }
     }
    ],
    "photos": [
     {
      "img": "/uploads/realisations/sdbm-t-plaques.jpg",
      "cap": {
       "fr": "Pendant : plaques hydrofuges posées",
       "nl": "Tijdens: vochtwerende platen geplaatst",
       "en": "During: moisture-resistant boards fitted"
      }
     },
     {
      "img": "/uploads/realisations/sdbm-t-primaire.jpg",
      "cap": {
       "fr": "Pendant : murs préparés avant le carrelage",
       "nl": "Tijdens: muren voorbereid voor het tegelwerk",
       "en": "During: walls prepared before tiling"
      }
     },
     {
      "img": "/uploads/realisations/sdbm-t-apres1.jpg",
      "cap": {
       "fr": "Après : douche, plan vasque et lave-linge",
       "nl": "Na: douche, wastafelblad en wasmachine",
       "en": "After: shower, basin shelf and washing machine"
      }
     },
     {
      "img": "/uploads/realisations/sdbm-t-apres2.jpg",
      "cap": {
       "fr": "Après : vue depuis la porte",
       "nl": "Na: gezien vanaf de deur",
       "en": "After: seen from the door"
      }
     }
    ]
   },
   {
    "id": "salle-de-bain-recomposee",
    "title": {
     "fr": "Salle de bain entièrement recomposée",
     "nl": "Badkamer volledig heringericht",
     "en": "Bathroom completely rearranged"
    },
    "text": {
     "fr": "La douche d'angle à rideau et le lave-linge coincé entre la douche et le lavabo ont laissé place à une autre disposition : une douche en niche, carrelée de carreaux sombres posés à la verticale et fermée par une porte coulissante à cadre doré, un meuble-vasque en bois avec miroir et appliques, un nouveau sol, et une niche séparée pour le lave-linge, raccordements prêts.",
     "nl": "De hoekdouche met gordijn en de wasmachine tussen douche en wastafel hebben plaatsgemaakt voor een andere indeling: een douche in een nis, betegeld met donkere, verticaal geplaatste tegels en afgesloten met een schuifdeur met goudkleurig kader, een houten wastafelmeubel met spiegel en wandlampen, een nieuwe vloer en een aparte nis voor de wasmachine, met de aansluitingen klaar.",
     "en": "The corner shower with its curtain and the washing machine squeezed between shower and basin have given way to a new layout: a shower set in a niche, tiled with dark tiles laid vertically and closed by a sliding door with a gold-finish frame, a timber vanity unit with mirror and wall lights, new flooring, and a separate niche for the washing machine with its connections ready."
    },
    "ratio": "4/5",
    "thumbRatio": "4/5",
    "cols": 3,
    "sliders": [
     {
      "id": "avant-apres",
      "before": "/uploads/realisations/sdb2-avant.jpg",
      "after": "/uploads/realisations/sdb2-apres.jpg",
      "view": {
       "fr": "Avant et après, vus depuis la porte",
       "nl": "Voor en na, gezien vanaf de deur",
       "en": "Before and after, seen from the door"
      }
     },
     {
      "id": "pendant-apres",
      "before": "/uploads/realisations/sdb2-pendant.jpg",
      "after": "/uploads/realisations/sdb2-apres2.jpg",
      "view": {
       "fr": "La douche : carrelage posé, puis terminée",
       "nl": "De douche: tegels geplaatst, daarna afgewerkt",
       "en": "The shower: tiles laid, then finished"
      },
      "during": true
     }
    ],
    "photos": [
     {
      "img": "/uploads/realisations/sdb2-t-carrelage.jpg",
      "cap": {
       "fr": "Pendant : carrelage posé, arrivées d'eau en attente",
       "nl": "Tijdens: tegels geplaatst, wateraansluitingen klaar",
       "en": "During: tiles laid, water feeds waiting"
      }
     },
     {
      "img": "/uploads/realisations/sdb2-t-sol.jpg",
      "cap": {
       "fr": "Pendant : sol préparé, niche du lave-linge",
       "nl": "Tijdens: vloer voorbereid, nis voor de wasmachine",
       "en": "During: floor prepared, washing-machine niche"
      }
     },
     {
      "img": "/uploads/realisations/sdb2-t-meuble.jpg",
      "cap": {
       "fr": "Meuble-vasque, miroir et applique",
       "nl": "Wastafelmeubel, spiegel en wandlamp",
       "en": "Vanity unit, mirror and wall light"
      }
     },
     {
      "img": "/uploads/realisations/sdb2-t-machine.jpg",
      "cap": {
       "fr": "Niche du lave-linge, raccordements prêts",
       "nl": "Nis voor de wasmachine, aansluitingen klaar",
       "en": "Washing-machine niche, connections ready"
      }
     }
    ]
   },
   {
    "id": "a-z-salle-de-bain",
    "title": {
     "fr": "Appartement rénové de A à Z : la salle de bain",
     "nl": "Appartement gerenoveerd van A tot Z: de badkamer",
     "en": "Apartment renovated from A to Z: the bathroom"
    },
    "place": {
     "fr": "Bruxelles",
     "nl": "Brussel",
     "en": "Brussels"
    },
    "ratio": "8/7",
    "sliders": [
     {
      "id": "sdb",
      "before": "/uploads/realisations/az-sdb-avant.jpg",
      "after": "/uploads/realisations/az-sdb-apres.jpg",
      "view": {
       "fr": "Avant et après : la baignoire laisse place à la douche",
       "nl": "Voor en na: het bad maakt plaats voor de douche",
       "en": "Before and after: the bathtub gives way to the shower"
      }
     }
    ],
    "photos": [
     {
      "img": "/uploads/realisations/az-t-sdb-mural.jpg",
      "cap": {
       "fr": "Pose du carrelage mural",
       "nl": "Plaatsing van de wandtegels",
       "en": "Wall tiles going up"
      }
     },
     {
      "img": "/uploads/realisations/az-t-sdb-carrelage.jpg",
      "cap": {
       "fr": "Carrelage posé, receveur protégé",
       "nl": "Tegels geplaatst, douchebak afgeschermd",
       "en": "Tiles laid, shower tray protected"
      }
     },
     {
      "img": "/uploads/realisations/az-t-sdb-porte.jpg",
      "cap": {
       "fr": "Terminée, vue depuis le couloir",
       "nl": "Afgewerkt, gezien vanuit de gang",
       "en": "Finished, seen from the hallway"
      }
     },
     {
      "img": "/uploads/realisations/az-t-sdb-douche.jpg",
      "cap": {
       "fr": "Douche et meuble-vasque",
       "nl": "Douche en badkamermeubel",
       "en": "Shower and vanity unit"
      }
     }
    ]
   }
  ],
  "othersTitle": {
   "fr": "Une autre salle de bain",
   "nl": "Nog een badkamer",
   "en": "Another bathroom"
  },
  "others": [
   {
    "img": "/uploads/realisations/mb-sdb.jpg",
    "cap": {
     "fr": "Sous les toits, à Molenbeek : marbre veiné et douche d'angle",
     "nl": "Onder het dak in Molenbeek: geaderd marmer en hoekdouche",
     "en": "Under the roof in Molenbeek: veined marble and corner shower"
    }
   }
  ]
 },
 "electricite-rgie": {
  "title": {
   "fr": "Nos tableaux électriques, avant et après.",
   "nl": "Onze verdeelborden, voor en na.",
   "en": "Our consumer units, before and after."
  },
  "groups": [
   {
    "id": "tableaux-electriques",
    "title": {
     "fr": "Électricité : quatre tableaux refaits, dans deux maisons",
     "nl": "Elektriciteit: vier verdeelborden vernieuwd, in twee woningen",
     "en": "Electrics: four consumer units replaced, in two houses"
    },
    "place": {
     "fr": "Zaventem et Etterbeek",
     "nl": "Zaventem en Etterbeek",
     "en": "Zaventem and Etterbeek"
    },
    "text": {
     "fr": "À Zaventem, les deux anciens tableaux posés côte à côte laissent place à deux tableaux neufs, l'un de quatre rangées, l'autre de trois, où chaque circuit est repéré. À Etterbeek, dans une autre maison, deux tableaux sont refaits : le tableau principal, où des disjoncteurs compacts tiennent en deux rangées dans leur caisson, et le tableau du haut, qui regroupe les circuits d'une partie de la maison.",
     "nl": "In Zaventem maken de twee oude verdeelborden die naast elkaar hingen plaats voor twee nieuwe borden, één van vier rijen en één van drie, waarop elke kring gemarkeerd is. In Etterbeek, in een andere woning, zijn twee borden vernieuwd: het hoofdbord, waar compacte automaten in twee rijen in hun kast passen, en het bord op de verdieping, dat de kringen van een deel van de woning groepeert.",
     "en": "In Zaventem, the two old boards that hung side by side give way to two new consumer units, one with four rows and one with three, with every circuit labelled. In Etterbeek, in another house, two boards were replaced: the main board, where compact breakers fit in two rows inside their casing, and the upstairs board, which groups the circuits for part of the house."
    },
    "ratio": "4/5",
    "thumbRatio": "4/5",
    "sliders": [
     {
      "id": "zaventem",
      "before": "/uploads/realisations/el-zav2-avant.jpg",
      "after": "/uploads/realisations/el-zav2-apres.jpg",
      "view": {
       "fr": "Zaventem : les deux anciens tableaux, puis les deux nouveaux (deux photos réunies)",
       "nl": "Zaventem: de twee oude borden, daarna de twee nieuwe (twee foto's samengevoegd)",
       "en": "Zaventem: the two old boards, then the two new ones (two photos joined)"
      },
      "ratio": "1500/918",
      "span": 8
     },
     {
      "id": "etterbeek",
      "before": "/uploads/realisations/el-ett-avant.jpg",
      "after": "/uploads/realisations/el-ett-apres.jpg",
      "view": {
       "fr": "Etterbeek : tableau principal",
       "nl": "Etterbeek: hoofdbord",
       "en": "Etterbeek: main board"
      },
      "span": 4
     }
    ],
    "photos": [
     {
      "img": "/uploads/realisations/el-t-zav-quatre.jpg",
      "cap": {
       "fr": "Zaventem : le tableau de quatre rangées",
       "nl": "Zaventem: het bord met vier rijen",
       "en": "Zaventem: the four-row unit"
      }
     },
     {
      "img": "/uploads/realisations/el-t-zav-second.jpg",
      "cap": {
       "fr": "Zaventem : le second tableau, trois rangées",
       "nl": "Zaventem: het tweede bord, drie rijen",
       "en": "Zaventem: the second unit, three rows"
      }
     },
     {
      "img": "/uploads/realisations/el-t-zav-cablage.jpg",
      "cap": {
       "fr": "Zaventem : le câblage, capot retiré",
       "nl": "Zaventem: de bedrading, zonder afdekkap",
       "en": "Zaventem: the wiring, cover removed"
      }
     },
     {
      "img": "/uploads/realisations/el-t-ett-cablage.jpg",
      "cap": {
       "fr": "Etterbeek : le câblage du tableau principal",
       "nl": "Etterbeek: de bedrading van het hoofdbord",
       "en": "Etterbeek: wiring of the main board"
      }
     },
     {
      "img": "/uploads/realisations/el-t-haut-avant.jpg",
      "cap": {
       "fr": "Etterbeek, tableau du haut : avant",
       "nl": "Etterbeek, bord op de verdieping: voor",
       "en": "Etterbeek, upstairs board: before"
      }
     },
     {
      "img": "/uploads/realisations/el-t-haut-nouveau.jpg",
      "cap": {
       "fr": "Etterbeek, tableau du haut : le nouveau, en cours de pose",
       "nl": "Etterbeek, bord op de verdieping: het nieuwe, in opbouw",
       "en": "Etterbeek, upstairs board: the new one, being fitted"
      }
     }
    ]
   }
  ]
 },
 "renovation-interieure": {
  "title": {
   "fr": "Nos rénovations intérieures, avant et après.",
   "nl": "Onze binnenrenovaties, voor en na.",
   "en": "Our interior renovations, before and after."
  },
  "groups": [
   {
    "id": "escalier-zaventem",
    "title": {
     "fr": "Hall et escalier remis à neuf, sur deux niveaux",
     "nl": "Hal en trap vernieuwd, over twee verdiepingen",
     "en": "Hall and staircase renewed, over two storeys"
    },
    "place": {
     "fr": "Maison à Zaventem",
     "nl": "Woning in Zaventem",
     "en": "House in Zaventem"
    },
    "text": {
     "fr": "Un hall ouvert sur deux niveaux, où tout a été repris : murs refaits depuis un échafaudage monté dans la cage d'escalier, nouveau sol, suspension en cascade au-dessus de l'entrée. L'escalier tournant, dont le vernis sombre s'écaillait dès les premières marches, a été poncé à blanc puis remis en teinte bois naturel ; contremarches, limons, rampe et balustres sont passés en noir mat.",
     "nl": "Een hal die over twee verdiepingen open is en waar alles is aangepakt: muren vernieuwd vanop een stelling in het trappenhuis, een nieuwe vloer en een trapsgewijze hanglamp boven de inkom. De houten draaitrap, waarvan de donkere vernis al vanaf de eerste treden afbladderde, is kaal geschuurd en opnieuw afgewerkt in een natuurlijke houttint; stootborden, trapbomen, leuning en spijlen kregen een matzwarte afwerking.",
     "en": "A hall open over two storeys, where everything was redone: walls renewed from a scaffold set up in the stairwell, new flooring and a cascading pendant light above the entrance. The winding timber staircase, whose dark varnish was flaking from the very first steps, was sanded back to bare wood and refinished in a natural wood tone; risers, strings, handrail and balusters were painted matt black."
    },
    "ratio": "4/5",
    "sliders": [
     {
      "id": "hall",
      "before": "/uploads/realisations/esc-hall-avant.jpg",
      "after": "/uploads/realisations/esc-hall-apres.jpg",
      "view": {
       "fr": "Le hall et l'escalier",
       "nl": "De hal en de trap",
       "en": "The hall and the staircase"
      }
     },
     {
      "id": "depart",
      "before": "/uploads/realisations/esc-depart-avant.jpg",
      "after": "/uploads/realisations/esc-depart-apres.jpg",
      "view": {
       "fr": "Les premières marches",
       "nl": "De eerste treden",
       "en": "The first steps"
      }
     }
    ],
    "photos": [
     {
      "img": "/uploads/realisations/esc-t-poteau.jpg",
      "cap": {
       "fr": "Avant : vernis écaillé",
       "nl": "Voor: afgebladderde vernis",
       "en": "Before: flaking varnish"
      }
     },
     {
      "img": "/uploads/realisations/esc-t-echafaudage.jpg",
      "cap": {
       "fr": "Pendant : échafaudage pour les murs",
       "nl": "Tijdens: stelling voor de muren",
       "en": "During: scaffold for the walls"
      }
     },
     {
      "img": "/uploads/realisations/esc-t-poncage.jpg",
      "cap": {
       "fr": "Marches poncées à blanc",
       "nl": "Treden kaal geschuurd",
       "en": "Treads sanded to bare wood"
      }
     },
     {
      "img": "/uploads/realisations/esc-t-limon.jpg",
      "cap": {
       "fr": "Première marche et nouveau sol",
       "nl": "Eerste trede en nieuwe vloer",
       "en": "First step and new floor"
      }
     },
     {
      "img": "/uploads/realisations/esc-t-palier.jpg",
      "cap": {
       "fr": "Depuis le palier : rampe et suspension",
       "nl": "Vanop de overloop: leuning en hanglamp",
       "en": "From the landing: handrail and pendant light"
      }
     },
     {
      "img": "/uploads/realisations/esc-t-porte.jpg",
      "cap": {
       "fr": "Le hall vu depuis la porte d'entrée",
       "nl": "De hal gezien vanaf de voordeur",
       "en": "The hall seen from the front door"
      }
     }
    ]
   },
   {
    "id": "sous-les-toits-interieur",
    "title": {
     "fr": "Sous les toits : séjour, chambre et combles de rangement",
     "nl": "Onder het dak: woonkamer, slaapkamer en bergzolder",
     "en": "Under the roof: living room, bedroom and storage loft"
    },
    "place": {
     "fr": "Molenbeek-Saint-Jean",
     "nl": "Sint-Jans-Molenbeek",
     "en": "Molenbeek-Saint-Jean"
    },
    "text": {
     "fr": "Séjour sous la pente : plancher refait sur lambourdes, pente et muret replaqués, sol neuf et peinture. Chambre : plafond isolé et refermé avec spots encastrés, murs et sol refaits, dressing sur toute la longueur du mur. Au-dessus, les combles ont été isolés, plaqués et équipés d'un plancher pour servir de rangement, avec une échelle escamotable dans le hall.",
     "nl": "Woonkamer onder de dakhelling: vloer vernieuwd op balkjes, schuine wand en kniemuur opnieuw bekleed, nieuwe vloer en schilderwerk. Slaapkamer: plafond geïsoleerd en dichtgemaakt met inbouwspots, muren en vloer vernieuwd, kleerkast over de volledige lengte van de muur. Daarboven is de zolder geïsoleerd, met platen afgewerkt en van een vloer voorzien om als berging te dienen, met een vlizotrap in de hal.",
     "en": "Living room under the slope: floor rebuilt on battens, sloping wall and knee wall re-boarded, new flooring and paint. Bedroom: ceiling insulated and closed up with recessed spotlights, walls and floor redone, wardrobe along the full length of the wall. Above, the loft was insulated, boarded and given a floor to serve as storage, with a fold-away ladder in the hall."
    },
    "ratio": "1/1",
    "thumbRatio": "6/5",
    "sliders": [
     {
      "id": "sejour",
      "before": "/uploads/realisations/mb-sejour-pendant.jpg",
      "after": "/uploads/realisations/mb-sejour-apres.jpg",
      "view": {
       "fr": "Séjour sous les toits",
       "nl": "Woonkamer onder het dak",
       "en": "Living room under the roof"
      },
      "during": true
     },
     {
      "id": "chambre",
      "before": "/uploads/realisations/mb-chambre-pendant.jpg",
      "after": "/uploads/realisations/mb-chambre-apres.jpg",
      "view": {
       "fr": "Chambre et dressing",
       "nl": "Slaapkamer en kleerkast",
       "en": "Bedroom and wardrobe"
      },
      "during": true
     },
     {
      "id": "combles",
      "before": "/uploads/realisations/mb-combles-pendant.jpg",
      "after": "/uploads/realisations/mb-combles-apres.jpg",
      "view": {
       "fr": "Combles de rangement",
       "nl": "Bergzolder",
       "en": "Storage loft"
      },
      "tagB": {
       "fr": "Isolation",
       "nl": "Isolatie",
       "en": "Insulation"
      },
      "tagA": {
       "fr": "Plaques et plancher",
       "nl": "Platen en vloer",
       "en": "Boards and floor"
      }
     }
    ],
    "photos": [],
    "mediaRatio": "9/16",
    "media": [
     {
      "img": "/uploads/realisations/mb-s-sejour-pente.jpg",
      "cap": {
       "fr": "Séjour, pendant : pente replaquée, muret mis à nu",
       "nl": "Woonkamer, tijdens: dakhelling opnieuw beplaat, kniemuur blootgelegd",
       "en": "Living room, during: slope re-boarded, knee wall stripped back"
      }
     },
     {
      "img": "/uploads/realisations/mb-s-sejour-vide.jpg",
      "cap": {
       "fr": "Séjour terminé, encore vide",
       "nl": "Woonkamer klaar, nog leeg",
       "en": "Living room finished, still empty"
      }
     },
     {
      "video": "/uploads/realisations/mb-v-chambre-pendant.mp4",
      "poster": "/uploads/realisations/mb-v-chambre-pendant-poster.jpg",
      "cap": {
       "fr": "Chambre, pendant : plafond ouvert et isolé",
       "nl": "Slaapkamer, tijdens: plafond open en geïsoleerd",
       "en": "Bedroom, during: ceiling opened up and insulated"
      }
     },
     {
      "video": "/uploads/realisations/mb-v-chambre-apres.mp4",
      "poster": "/uploads/realisations/mb-v-chambre-apres-poster.jpg",
      "cap": {
       "fr": "Chambre, après : peinture et sol neuf",
       "nl": "Slaapkamer, na: schilderwerk en nieuwe vloer",
       "en": "Bedroom, after: fresh paint and new floor"
      }
     },
     {
      "img": "/uploads/realisations/mb-s-chambre-meublee.jpg",
      "cap": {
       "fr": "Chambre meublée : le dressing",
       "nl": "Slaapkamer ingericht: de kleerkast",
       "en": "Bedroom furnished: the wardrobe"
      }
     },
     {
      "img": "/uploads/realisations/mb-s-hall-echelle.jpg",
      "cap": {
       "fr": "Hall : l'échelle vers les combles",
       "nl": "Hal: de ladder naar de zolder",
       "en": "Hall: the ladder to the loft"
      }
     }
    ]
   }
  ]
 },
 "isolation-facade": {
  "title": {
   "fr": "Nouveaux châssis : avant et après la pose.",
   "nl": "Nieuwe ramen: voor en na de plaatsing.",
   "en": "New windows: before and after fitting."
  },
  "groups": [
   {
    "id": "chassis-imitation-bois",
    "title": {
     "fr": "Châssis remplacés : imitation bois dehors, blanc dedans",
     "nl": "Ramen vervangen: houtlook buiten, wit binnen",
     "en": "Windows replaced: wood look outside, white inside"
    },
    "text": {
     "fr": "Dans cette maison en briques, les anciens châssis foncés ont été déposés et remplacés par des châssis neufs, avec volets roulants assortis : imitation bois côté extérieur, blanc côté pièce. La teinte se choisit avec le client.",
     "nl": "In deze bakstenen woning zijn de oude donkere ramen uitgebroken en vervangen door nieuwe ramen met bijpassende rolluiken: houtlook aan de buitenkant, wit aan de binnenkant. De kleur wordt samen met de klant gekozen.",
     "en": "In this brick house, the old dark frames were taken out and replaced with new windows and matching roller shutters: wood look on the outside, white on the room side. The colour is chosen with the client."
    },
    "ratio": "4/5",
    "thumbRatio": "4/5",
    "sliders": [
     {
      "id": "facade",
      "img": "/uploads/realisations/ch-facade.jpg",
      "view": {
       "fr": "Côté extérieur : châssis imitation bois et volet assorti",
       "nl": "Buitenkant: ramen in houtlook met bijpassend rolluik",
       "en": "Outside: wood-look frames and matching shutter"
      },
      "ratio": "1500/918",
      "span": 8
     },
     {
      "id": "angle",
      "before": "/uploads/realisations/ch-angle-avant.jpg",
      "after": "/uploads/realisations/ch-angle-apres.jpg",
      "view": {
       "fr": "Dans l'angle de la pièce : les anciens châssis, puis les nouveaux posés",
       "nl": "In de hoek van de kamer: de oude ramen, daarna de nieuwe geplaatst",
       "en": "In the corner of the room: the old frames, then the new ones fitted"
      },
      "span": 4,
      "tagA": {
       "fr": "Posés",
       "nl": "Geplaatst",
       "en": "Fitted"
      }
     }
    ],
    "photos": [
     {
      "img": "/uploads/realisations/ch-t-baie-avant.jpg",
      "cap": {
       "fr": "Avant : l'ancienne baie",
       "nl": "Voor: het oude raam",
       "en": "Before: the old bay"
      }
     },
     {
      "img": "/uploads/realisations/ch-t-pose.jpg",
      "cap": {
       "fr": "Pendant la pose : un ouvrant mis en place",
       "nl": "Tijdens de plaatsing: een raamvleugel wordt geplaatst",
       "en": "During fitting: a sash going in"
      }
     },
     {
      "img": "/uploads/realisations/ch-t-baie.jpg",
      "cap": {
       "fr": "La nouvelle baie en trois parties, volet intégré",
       "nl": "Het nieuwe driedelige raam met ingebouwd rolluik",
       "en": "The new three-part window with built-in shutter"
      }
     },
     {
      "img": "/uploads/realisations/ch-t-simple.jpg",
      "cap": {
       "fr": "Fenêtre simple, côté intérieur",
       "nl": "Enkel raam, binnenzijde",
       "en": "Single window, room side"
      }
     },
     {
      "img": "/uploads/realisations/ch-t-teinte.jpg",
      "cap": {
       "fr": "Détail : la finition imitation bois",
       "nl": "Detail: de afwerking in houtlook",
       "en": "Detail: the wood-look finish"
      }
     }
    ],
    "video": {
     "src": "/uploads/realisations/ch-v-ouverture.mp4",
     "poster": "/uploads/realisations/ch-v-ouverture-poster.jpg",
     "cap": {
      "fr": "En vidéo : essai d'ouverture après la pose",
      "nl": "In beeld: het raam getest na plaatsing",
      "en": "On video: testing the opening after fitting"
     }
    }
   }
  ]
 },
 "renovation-complete": {
  "title": {
   "fr": "Une rénovation complète, avant et après.",
   "nl": "Een volledige renovatie, voor en na.",
   "en": "A full renovation, before and after."
  },
  "groups": [
   {
    "id": "appartement-a-z",
    "title": {
     "fr": "Appartement rénové de A à Z",
     "nl": "Appartement gerenoveerd van A tot Z",
     "en": "Apartment renovated from A to Z"
    },
    "place": {
     "fr": "Bruxelles",
     "nl": "Brussel",
     "en": "Brussels"
    },
    "text": {
     "fr": "Cuisine équipée, salle de bain avec douche à la place de l'ancienne baignoire, carrelage grand format dans le couloir, sol stratifié dans le salon et les chambres, et peinture de tout l'appartement.",
     "nl": "Ingerichte keuken, badkamer met douche in plaats van het oude bad, grootformaattegels in de gang, laminaat in de woonkamer en de slaapkamers, en schilderwerk in het hele appartement.",
     "en": "Fitted kitchen, bathroom with a shower replacing the old bathtub, large-format tiles in the hallway, laminate flooring in the living room and bedrooms, and the whole apartment repainted."
    },
    "ratio": "8/7",
    "sliders": [
     {
      "id": "sdb",
      "before": "/uploads/realisations/az-sdb-avant.jpg",
      "after": "/uploads/realisations/az-sdb-apres.jpg",
      "view": {
       "fr": "Salle de bain",
       "nl": "Badkamer",
       "en": "Bathroom"
      }
     },
     {
      "id": "cuisine",
      "before": "/uploads/realisations/az-cuisine-avant.jpg",
      "after": "/uploads/realisations/az-cuisine-apres.jpg",
      "view": {
       "fr": "Cuisine",
       "nl": "Keuken",
       "en": "Kitchen"
      }
     },
     {
      "id": "couloir",
      "before": "/uploads/realisations/az-couloir-pendant.jpg",
      "after": "/uploads/realisations/az-couloir-apres.jpg",
      "view": {
       "fr": "Couloir",
       "nl": "Gang",
       "en": "Hallway"
      },
      "during": true
     },
     {
      "id": "salon",
      "before": "/uploads/realisations/az-salon-pendant.jpg",
      "after": "/uploads/realisations/az-salon-apres.jpg",
      "view": {
       "fr": "Salon",
       "nl": "Woonkamer",
       "en": "Living room"
      },
      "during": true
     }
    ],
    "photos": [
     {
      "img": "/uploads/realisations/az-t-sdb-carrelage.jpg",
      "cap": {
       "fr": "Salle de bain : carrelage posé",
       "nl": "Badkamer: tegels geplaatst",
       "en": "Bathroom: tiles laid"
      }
     },
     {
      "img": "/uploads/realisations/az-t-cuisine-nu.jpg",
      "cap": {
       "fr": "Cuisine : mise à nu",
       "nl": "Keuken: gestript",
       "en": "Kitchen: stripped out"
      }
     },
     {
      "img": "/uploads/realisations/az-t-cuisine-fenetre.jpg",
      "cap": {
       "fr": "Cuisine : côté fenêtre",
       "nl": "Keuken: raamzijde",
       "en": "Kitchen: window side"
      }
     },
     {
      "img": "/uploads/realisations/az-t-couloir-dalles.jpg",
      "cap": {
       "fr": "Couloir : premières dalles",
       "nl": "Gang: de eerste tegels",
       "en": "Hallway: first tiles down"
      }
     },
     {
      "img": "/uploads/realisations/az-t-couloir-peinture.jpg",
      "cap": {
       "fr": "Couloir : peinture en cours",
       "nl": "Gang: schilderwerk bezig",
       "en": "Hallway: painting in progress"
      }
     },
     {
      "img": "/uploads/realisations/az-t-entree.jpg",
      "cap": {
       "fr": "Entrée : deux teintes",
       "nl": "Inkom: twee tinten",
       "en": "Entrance: two tones"
      }
     }
    ]
   },
   {
    "id": "sous-les-toits-complet",
    "title": {
     "fr": "Appartement sous les toits, pièce par pièce",
     "nl": "Appartement onder het dak, kamer per kamer",
     "en": "Apartment under the roof, room by room"
    },
    "place": {
     "fr": "Molenbeek-Saint-Jean",
     "nl": "Sint-Jans-Molenbeek",
     "en": "Molenbeek-Saint-Jean"
    },
    "text": {
     "fr": "Séjour, chambre, cuisine, salle de bain et combles de rangement : les pièces de cet appartement sous les toits ont été refaites une à une, du plancher du séjour à l'isolation des combles.",
     "nl": "Woonkamer, slaapkamer, keuken, badkamer en bergzolder: de kamers van dit appartement onder het dak zijn één voor één vernieuwd, van de vloer van de woonkamer tot de isolatie van de zolder.",
     "en": "Living room, bedroom, kitchen, bathroom and storage loft: the rooms of this apartment under the roof were redone one by one, from the living-room floor to the loft insulation."
    },
    "ratio": "1/1",
    "sliders": [
     {
      "id": "sejour",
      "before": "/uploads/realisations/mb-sejour-pendant.jpg",
      "after": "/uploads/realisations/mb-sejour-apres.jpg",
      "view": {
       "fr": "Séjour sous les toits",
       "nl": "Woonkamer onder het dak",
       "en": "Living room under the roof"
      },
      "during": true
     },
     {
      "id": "chambre",
      "before": "/uploads/realisations/mb-chambre-pendant.jpg",
      "after": "/uploads/realisations/mb-chambre-apres.jpg",
      "view": {
       "fr": "Chambre et dressing",
       "nl": "Slaapkamer en kleerkast",
       "en": "Bedroom and wardrobe"
      },
      "during": true
     }
    ],
    "photos": [],
    "mediaRatio": "9/16",
    "media": [
     {
      "img": "/uploads/realisations/mb-s-cuisine.jpg",
      "cap": {
       "fr": "Cuisine sous la pente, terminée",
       "nl": "Keuken onder de dakhelling, afgewerkt",
       "en": "Kitchen under the slope, finished"
      }
     },
     {
      "video": "/uploads/realisations/mb-v-cuisine-pose.mp4",
      "poster": "/uploads/realisations/mb-v-cuisine-pose-poster.jpg",
      "cap": {
       "fr": "Cuisine en cours de pose",
       "nl": "Keuken in opbouw",
       "en": "Kitchen being fitted"
      }
     },
     {
      "video": "/uploads/realisations/mb-v-chambre-pendant.mp4",
      "poster": "/uploads/realisations/mb-v-chambre-pendant-poster.jpg",
      "cap": {
       "fr": "Chambre, pendant : plafond ouvert et isolé",
       "nl": "Slaapkamer, tijdens: plafond open en geïsoleerd",
       "en": "Bedroom, during: ceiling opened up and insulated"
      }
     },
     {
      "video": "/uploads/realisations/mb-v-chambre-apres.mp4",
      "poster": "/uploads/realisations/mb-v-chambre-apres-poster.jpg",
      "cap": {
       "fr": "Chambre, après : peinture et sol neuf",
       "nl": "Slaapkamer, na: schilderwerk en nieuwe vloer",
       "en": "Bedroom, after: fresh paint and new floor"
      }
     },
     {
      "img": "/uploads/realisations/mb-s-sdb.jpg",
      "cap": {
       "fr": "Salle de bain : marbre veiné et douche d'angle",
       "nl": "Badkamer: geaderd marmer en hoekdouche",
       "en": "Bathroom: veined marble and corner shower"
      }
     },
     {
      "img": "/uploads/realisations/mb-s-combles.jpg",
      "cap": {
       "fr": "Combles de rangement",
       "nl": "Bergzolder",
       "en": "Storage loft"
      }
     }
    ]
   }
  ]
 }
};
export const PRIMES = {
 "fr": {
  "seoTitle": "Primes rénovation 2026 et TVA 6 % en Belgique | Apollon",
  "seoDesc": "TVA à 6 %, fin des primes RENOLUTION à Bruxelles, prêts wallons Rénopack, Mijn VerbouwPremie en Flandre : la situation à jour, sources officielles.",
  "kicker": "Primes & TVA — situation au 25 novembre 2026",
  "title": "Ce que la Belgique finance. Et ce qu'on gère pour vous.",
  "intro": "La TVA à 6 % reste l'aide la plus sûre : elle s'applique directement sur notre facture. Pour les primes, 2026 a tout changé : plus de prime RENOLUTION à Bruxelles pour les factures 2025 et 2026, des prêts à la place des primes en Wallonie depuis le 1er octobre, une prime réformée en Flandre. Voici où on en est, sources officielles à l'appui.",
  "update": "Mis à jour le 25 novembre 2026",
  "button": "Vérifier ma situation avec un expert",
  "tva": {
   "kicker": "Pour tous, dans les trois Régions",
   "title": "TVA à 6 % sur la rénovation",
   "text": "Si votre habitation a au moins 10 ans et reste utilisée à plus de 50 % comme logement privé, les travaux de transformation, de rénovation, de réparation et d'entretien sont facturés à 6 % au lieu de 21 %. Les matériaux suivent le même taux quand c'est nous qui les fournissons et les facturons avec les travaux. Pas de dossier à introduire : le taux figure sur notre facture, avec les mentions obligatoires.",
   "note": "Restent à 21 % : les matériaux que vous achetez vous-même, la démolition qui n'est pas suivie de rénovation, les études d'architecte ou d'ingénieur, et les travaux si lourds qu'ils deviennent une nouvelle construction (par exemple un agrandissement plus grand que la partie conservée).",
   "link": {
    "label": "Source : SPF Finances — Rénover, taux de TVA",
    "href": "https://fin.belgium.be/fr/particuliers/habitation/construire-renover/renover/renover-taux-de-tva"
   },
   "guide": {
    "label": "Toutes les conditions de la TVA à 6 %, expliquées →",
    "href": "/conseils/tva-6-renovation"
   }
  },
  "regionsTitle": "Situation par Région.",
  "regions": [
   {
    "prog": "Bruxelles",
    "status": "Pas de prime 2025-2026",
    "active": false,
    "amount": "Suspendues",
    "desc": "Aucune demande de prime RENOLUTION n'est possible pour des travaux dont la facture de solde date de 2025 ou de 2026. Seuls les dossiers 2024 sont encore traités."
   },
   {
    "prog": "Wallonie",
    "status": "Prêts depuis le 1er octobre",
    "active": true,
    "amount": "Prêt à 0 %",
    "desc": "Les primes Habitation se sont arrêtées le 30 septembre 2026. Depuis le 1er octobre, l'aide passe par deux prêts à 0 %, réservés aux logements à faible label PEB."
   },
   {
    "prog": "Flandre",
    "status": "Prime active",
    "active": true,
    "amount": "Selon revenus",
    "desc": "Mijn VerbouwPremie existe toujours, mais elle a été réformée le 1er mars 2026, surtout pour les revenus les plus élevés."
   }
  ],
  "details": [
   {
    "h": "Bruxelles — primes RENOLUTION",
    "p": [
     "Le portail officiel le dit clairement : à ce jour, aucune demande de prime RENOLUTION ne peut être introduite pour des travaux dont la facture de solde est datée de 2025 ou de 2026. Le gouvernement bruxellois n'a pris aucune décision sur une nouvelle forme de soutien.",
     "Ce qui reste valable à Bruxelles : la TVA à 6 %, et les aides communales, qui existent dans certaines communes et se cumulent souvent avec le reste. On regarde celles de votre commune pendant la visite.",
     "Un dossier 2024 en cours se suit sur IRISbox."
    ],
    "alert": "Méfiez-vous d'un devis qui promet une prime RENOLUTION pour des travaux faits en 2025 ou 2026 : elle n'existe pas à ce jour.",
    "link": {
     "label": "Source : renolution.brussels — Primes et soutiens financiers",
     "href": "https://renolution.brussels/fr/primes-et-soutiens-financiers"
    }
   },
   {
    "h": "Wallonie — Rénopack et Rénoprêt",
    "p": [
     "Les primes Habitation imposaient d'introduire toute demande, facture finale comprise, au plus tard le 30 septembre 2026. Depuis le 1er octobre 2026, la Région ne verse plus de primes : elle prête.",
     "Ces prêts visent les logements de label PEB G ou F qui atteignent au moins le label D après travaux, et ceux de label E qui atteignent au moins le label C. Un audit logement de moins d'un an est demandé. On peut emprunter jusqu'à 75.000 € pour une maison unifamiliale, et l'aide est calculée sur l'ensemble du projet (toiture, isolation, châssis, chauffage…), plus poste par poste."
    ],
    "ok": "Le Rénopack (catégories C1 à C3) est un prêt à 0 % dont une partie n'est pas à rembourser. Le Rénoprêt s'adresse notamment à la catégorie C4, aux propriétaires-bailleurs et aux copropriétés.",
    "th": [
     "Revenus du ménage",
     "Taux",
     "Réduction du montant à rembourser"
    ],
    "rows": [
     [
      "C1 — jusqu'à 28.900 €",
      "0 %",
      "50 %"
     ],
     [
      "C2 — 28.900 à 41.100 €",
      "0 %",
      "40 %"
     ],
     [
      "C3 — 41.100 à 67.100 €",
      "0 %",
      "15 %"
     ],
     [
      "C4 — 67.100 à 122.800 €",
      "Variable",
      "0 %"
     ]
    ],
    "note": "Revenus imposables indexés au 1er janvier 2026, diminués de 5.000 € par personne à charge. Les pourcentages incluent une majoration de 5 % pour l'utilisation d'écomatériaux. Des dérogations au label visé sont possibles pour des raisons techniques, fonctionnelles ou économiques justifiées.",
    "link": {
     "label": "Source : wallonie.be — nouveau régime en vigueur le 1er octobre 2026",
     "href": "https://www.wallonie.be/fr/actualites/renovation-energetique-le-nouveau-regime-de-soutien-entre-en-vigueur-le-1er-octobre"
    }
   },
   {
    "h": "Flandre — Mijn VerbouwPremie",
    "p": [
     "La prime flamande existe toujours. Sa réforme du 1er mars 2026 touche surtout les propriétaires-occupants des deux catégories de revenus les plus élevées, les autres investisseurs et les bâtiments non résidentiels.",
     "Le montant dépend de votre catégorie de revenus et des travaux : le simulateur officiel Mijn VerbouwPremie 2026 donne le chiffre exact. En complément, Mijn VerbouwLening permet d'emprunter jusqu'à 60.000 € à conditions avantageuses."
    ],
    "alert": "Pour 2027, la Flandre prépare des changements pour les propriétaires-bailleurs. Ils ne sont pas encore définitifs (au plus tôt le 1er février 2027).",
    "steps": [
     [
      "Simulez votre prime",
      "Avec le simulateur officiel Mijn VerbouwPremie 2026, sur vlaanderen.be."
     ],
     [
      "Confiez les travaux à une entreprise",
      "On vous remet les attestations de l'entrepreneur demandées pour la prime."
     ],
     [
      "Introduisez la demande sur Mijn VerbouwLoket",
      "Toute la démarche se fait en ligne."
     ]
    ],
    "link": {
     "label": "Source : vlaanderen.be — Mijn VerbouwPremie",
     "href": "https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies-voor-renovatie/mijn-verbouwpremie"
    }
   }
  ],
  "covered": "Travaux couverts :",
  "note": "Ce résumé reprend les pages officielles consultées le 25 novembre 2026. Les règles changent souvent : vérifiez votre cas sur le site officiel, ou posez-nous la question pendant la visite gratuite. Nous ne promettons jamais de prime dans un devis.",
  "stepsTitle": "Notre accompagnement, inclus dans chaque chantier.",
  "steps": [
   {
    "n": "1",
    "t": "Analyse d'éligibilité",
    "d": "Lors de la visite gratuite, on identifie la TVA applicable et les primes possibles pour votre bien et votre situation."
   },
   {
    "n": "2",
    "t": "Devis conforme",
    "d": "Nos devis détaillés poste par poste répondent aux exigences des administrations régionales."
   },
   {
    "n": "3",
    "t": "Constitution du dossier",
    "d": "On rassemble avec vous les documents, attestations et photos exigés pour la demande."
   },
   {
    "n": "4",
    "t": "Suivi jusqu'au paiement",
    "d": "On reste votre contact jusqu'au versement de la prime, y compris en cas de demande de complément."
   }
  ],
  "ctaTitle": "On vous aide à obtenir vos primes.",
  "ctaSub": "Apollon Construction vous accompagne dans les démarches et s'assure que vos travaux répondent aux critères d'éligibilité."
 },
 "nl": {
  "seoTitle": "Renovatiepremies 2026 en 6 % btw in België | Apollon",
  "seoDesc": "6 % btw, geen RENOLUTION-premies in Brussel, Waalse leningen Rénopack, Mijn VerbouwPremie in Vlaanderen: de actuele stand, met officiële bronnen.",
  "kicker": "Premies & btw — stand op 25 november 2026",
  "title": "Wat België financiert. En wat wij voor u regelen.",
  "intro": "6 % btw blijft de zekerste steun: het staat gewoon op onze factuur. Bij de premies is in 2026 alles veranderd: geen RENOLUTION-premie meer in Brussel voor facturen uit 2025 en 2026, leningen in plaats van premies in Wallonië sinds 1 oktober, een hervormde premie in Vlaanderen. Hier staat het, met de officiële bronnen erbij.",
  "update": "Bijgewerkt op 25 november 2026",
  "button": "Mijn situatie nakijken met een expert",
  "tva": {
   "kicker": "Voor iedereen, in de drie Gewesten",
   "title": "6 % btw op renovatie",
   "text": "Is uw woning minstens 10 jaar oud en wordt ze voor meer dan 50 % als privéwoning gebruikt, dan worden verbouwings-, renovatie-, herstel- en onderhoudswerken aan 6 % gefactureerd in plaats van 21 %. Materialen volgen hetzelfde tarief als wij ze leveren en samen met de werken factureren. Geen dossier nodig: het tarief en de verplichte vermeldingen staan op onze factuur.",
   "note": "Blijven aan 21 %: materialen die u zelf koopt, afbraak die niet door renovatie wordt gevolgd, studies van architect of ingenieur, en werken die zo ingrijpend zijn dat ze als nieuwbouw gelden (bijvoorbeeld een uitbreiding die groter is dan het behouden deel).",
   "link": {
    "label": "Bron: FOD Financiën — Renoveren, btw-tarief",
    "href": "https://fin.belgium.be/nl/particulieren/woning/bouwen-verbouwen/verbouwen/verbouwen-btw-tarief"
   },
   "guide": {
    "label": "Alle voorwaarden van 6 % btw uitgelegd →",
    "href": "/conseils/tva-6-renovation"
   }
  },
  "regionsTitle": "Situatie per Gewest.",
  "regions": [
   {
    "prog": "Brussel",
    "status": "Geen premie 2025-2026",
    "active": false,
    "amount": "Opgeschort",
    "desc": "Voor werken met een eindfactuur uit 2025 of 2026 kan geen RENOLUTION-premie worden aangevraagd. Enkel dossiers van 2024 worden nog behandeld."
   },
   {
    "prog": "Wallonië",
    "status": "Leningen sinds 1 oktober",
    "active": true,
    "amount": "Lening aan 0 %",
    "desc": "De Primes Habitation zijn op 30 september 2026 gestopt. Sinds 1 oktober loopt de steun via twee leningen aan 0 %, voorbehouden aan woningen met een laag EPB-label."
   },
   {
    "prog": "Vlaanderen",
    "status": "Premie actief",
    "active": true,
    "amount": "Volgens inkomen",
    "desc": "Mijn VerbouwPremie bestaat nog, maar werd op 1 maart 2026 hervormd, vooral voor de hoogste inkomens."
   }
  ],
  "details": [
   {
    "h": "Brussel — RENOLUTION-premies",
    "p": [
     "Het officiële portaal is duidelijk: op dit moment kan geen RENOLUTION-premie worden aangevraagd voor werken waarvan de eindfactuur uit 2025 of 2026 dateert. De Brusselse regering heeft nog niets beslist over een nieuwe vorm van steun.",
     "Wat in Brussel wel blijft: 6 % btw, en gemeentelijke premies, die in sommige gemeenten bestaan en vaak cumuleerbaar zijn. Tijdens het plaatsbezoek bekijken we wat uw gemeente biedt.",
     "Een lopend dossier van 2024 volgt u op via IRISbox."
    ],
    "alert": "Wees op uw hoede voor een offerte die een RENOLUTION-premie belooft voor werken uit 2025 of 2026: die bestaat op dit moment niet.",
    "link": {
     "label": "Bron: renolution.brussels — Financiële steun en RENOLUTION-premies",
     "href": "https://renolution.brussels/nl/financiele-steun-en-renolution-premies"
    }
   },
   {
    "h": "Wallonië — Rénopack en Rénoprêt",
    "p": [
     "Voor de Primes Habitation moest elke aanvraag, eindfactuur inbegrepen, uiterlijk op 30 september 2026 binnen zijn. Sinds 1 oktober 2026 geeft het Gewest geen premies meer, maar leningen.",
     "Die leningen zijn bedoeld voor woningen met EPB-label G of F die na de werken minstens label D halen, en woningen met label E die minstens label C halen. Een woningaudit van minder dan een jaar oud is nodig. U kunt tot 75.000 € lenen voor een eengezinswoning, en de steun wordt berekend op het hele project (dak, isolatie, ramen, verwarming…), niet meer per post."
    ],
    "ok": "De Rénopack (categorieën C1 tot C3) is een lening aan 0 % waarvan een deel niet moet worden terugbetaald. De Rénoprêt is onder meer bedoeld voor categorie C4, verhuurders en mede-eigendommen.",
    "th": [
     "Gezinsinkomen",
     "Rente",
     "Korting op het terug te betalen bedrag"
    ],
    "rows": [
     [
      "C1 — tot 28.900 €",
      "0 %",
      "50 %"
     ],
     [
      "C2 — 28.900 tot 41.100 €",
      "0 %",
      "40 %"
     ],
     [
      "C3 — 41.100 tot 67.100 €",
      "0 %",
      "15 %"
     ],
     [
      "C4 — 67.100 tot 122.800 €",
      "Variabel",
      "0 %"
     ]
    ],
    "note": "Belastbaar inkomen geïndexeerd op 1 januari 2026, verminderd met 5.000 € per persoon ten laste. De percentages bevatten een verhoging van 5 % voor het gebruik van ecomaterialen. Afwijkingen van het beoogde label zijn mogelijk om gegronde technische, functionele of economische redenen.",
    "link": {
     "label": "Bron: wallonie.be — nieuwe regeling sinds 1 oktober 2026 (Frans)",
     "href": "https://www.wallonie.be/fr/actualites/renovation-energetique-le-nouveau-regime-de-soutien-entre-en-vigueur-le-1er-octobre"
    }
   },
   {
    "h": "Vlaanderen — Mijn VerbouwPremie",
    "p": [
     "De Vlaamse premie bestaat nog. De hervorming van 1 maart 2026 treft vooral eigenaar-bewoners uit de twee hoogste inkomenscategorieën, andere investeerders en niet-woongebouwen.",
     "Het bedrag hangt af van uw inkomenscategorie en de werken: de officiële simulator Mijn VerbouwPremie 2026 geeft het exacte cijfer. Daarnaast kunt u met Mijn VerbouwLening tot 60.000 € lenen aan voordelige voorwaarden."
    ],
    "alert": "Voor 2027 bereidt Vlaanderen wijzigingen voor verhuurders voor. Die zijn nog niet definitief (ten vroegste vanaf 1 februari 2027).",
    "steps": [
     [
      "Simuleer uw premie",
      "Met de officiële simulator Mijn VerbouwPremie 2026 op vlaanderen.be."
     ],
     [
      "Laat de werken uitvoeren door een aannemer",
      "Wij bezorgen u de attesten van de aannemer die voor de premie nodig zijn."
     ],
     [
      "Vraag de premie aan via Mijn VerbouwLoket",
      "Alles gebeurt online."
     ]
    ],
    "link": {
     "label": "Bron: vlaanderen.be — Mijn VerbouwPremie",
     "href": "https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies-voor-renovatie/mijn-verbouwpremie"
    }
   }
  ],
  "covered": "Gedekte werken:",
  "note": "Deze samenvatting volgt de officiële pagina's zoals geraadpleegd op 25 november 2026. De regels veranderen vaak: controleer uw situatie op de officiële website, of vraag het ons tijdens het gratis plaatsbezoek. Wij beloven nooit een premie in een offerte.",
  "stepsTitle": "Onze begeleiding, inbegrepen bij elke werf.",
  "steps": [
   {
    "n": "1",
    "t": "Analyse van uw recht",
    "d": "Tijdens het gratis plaatsbezoek bepalen we de toepasselijke btw en de mogelijke premies voor uw pand en situatie."
   },
   {
    "n": "2",
    "t": "Conforme offerte",
    "d": "Onze gedetailleerde offertes beantwoorden aan de eisen van de gewestelijke administraties."
   },
   {
    "n": "3",
    "t": "Samenstelling van het dossier",
    "d": "We verzamelen samen met u de documenten, attesten en foto's die vereist zijn voor de aanvraag."
   },
   {
    "n": "4",
    "t": "Opvolging tot uitbetaling",
    "d": "We blijven uw contact tot de premie is uitbetaald, ook bij een vraag om aanvullende stukken."
   }
  ],
  "ctaTitle": "Wij helpen u uw premies te verkrijgen.",
  "ctaSub": "Apollon Construction begeleidt u bij de administratieve procedures en zorgt dat uw werken voldoen aan de premievoorwaarden."
 },
 "en": {
  "seoTitle": "Renovation grants 2026 and 6% VAT in Belgium | Apollon",
  "seoDesc": "6% VAT, no RENOLUTION grants in Brussels, Walloon Rénopack loans, Mijn VerbouwPremie in Flanders: the current situation, with official sources.",
  "kicker": "Grants & VAT — situation on 25 November 2026",
  "title": "What Belgium funds. And what we handle for you.",
  "intro": "6% VAT remains the safest support: it is applied directly on our invoice. For grants, 2026 changed everything: no more RENOLUTION grant in Brussels for 2025 and 2026 invoices, loans instead of grants in Wallonia since 1 October, a reformed grant in Flanders. Here is where things stand, with the official sources.",
  "update": "Updated on 25 November 2026",
  "button": "Check my situation with an expert",
  "tva": {
   "kicker": "For everyone, in all three Regions",
   "title": "6% VAT on renovation",
   "text": "If your home is at least 10 years old and remains used for more than 50% as a private dwelling, conversion, renovation, repair and maintenance work is invoiced at 6% instead of 21%. Materials follow the same rate when we supply them and invoice them with the work. No application needed: the rate and the mandatory wording appear on our invoice.",
   "note": "Still at 21%: materials you buy yourself, demolition not followed by renovation, architect or engineer studies, and works so extensive that they count as new construction (for example an extension larger than the part kept).",
   "link": {
    "label": "Source: FPS Finance — Renovating, VAT rate (French)",
    "href": "https://fin.belgium.be/fr/particuliers/habitation/construire-renover/renover/renover-taux-de-tva"
   },
   "guide": {
    "label": "All the conditions for 6% VAT, explained →",
    "href": "/conseils/tva-6-renovation"
   }
  },
  "regionsTitle": "Situation by Region.",
  "regions": [
   {
    "prog": "Brussels",
    "status": "No grant for 2025-2026",
    "active": false,
    "amount": "Suspended",
    "desc": "No RENOLUTION grant can be requested for works whose final invoice is dated 2025 or 2026. Only 2024 files are still being processed."
   },
   {
    "prog": "Wallonia",
    "status": "Loans since 1 October",
    "active": true,
    "amount": "0% loan",
    "desc": "The Primes Habitation ended on 30 September 2026. Since 1 October, support takes the form of two 0% loans, reserved for homes with a poor EPC label."
   },
   {
    "prog": "Flanders",
    "status": "Grant active",
    "active": true,
    "amount": "Income-based",
    "desc": "Mijn VerbouwPremie still exists, but it was reformed on 1 March 2026, mainly for the highest incomes."
   }
  ],
  "details": [
   {
    "h": "Brussels — RENOLUTION grants",
    "p": [
     "The official portal is clear: at this stage, no RENOLUTION grant can be requested for works whose final invoice is dated 2025 or 2026. The Brussels government has not decided on any new form of support.",
     "What still applies in Brussels: 6% VAT, and municipal grants, which exist in some municipalities and can often be combined. We check what your municipality offers during the visit.",
     "A 2024 file in progress can be followed on IRISbox."
    ],
    "alert": "Be wary of a quote promising a RENOLUTION grant for works carried out in 2025 or 2026: it does not exist at this stage.",
    "link": {
     "label": "Source: renolution.brussels — Grants and financial support (French)",
     "href": "https://renolution.brussels/fr/primes-et-soutiens-financiers"
    }
   },
   {
    "h": "Wallonia — Rénopack and Rénoprêt",
    "p": [
     "Under the Primes Habitation, every application, final invoice included, had to be filed by 30 September 2026. Since 1 October 2026, the Region no longer pays grants: it lends.",
     "These loans target homes with EPC label G or F reaching at least label D after the works, and homes with label E reaching at least label C. A home audit less than one year old is required. You can borrow up to €75,000 for a single-family house, and support is calculated on the whole project (roof, insulation, windows, heating…), no longer item by item."
    ],
    "ok": "The Rénopack (categories C1 to C3) is a 0% loan part of which does not have to be repaid. The Rénoprêt is intended in particular for category C4, landlords and co-ownerships.",
    "th": [
     "Household income",
     "Rate",
     "Reduction of the amount to repay"
    ],
    "rows": [
     [
      "C1 — up to €28,900",
      "0%",
      "50%"
     ],
     [
      "C2 — €28,900 to €41,100",
      "0%",
      "40%"
     ],
     [
      "C3 — €41,100 to €67,100",
      "0%",
      "15%"
     ],
     [
      "C4 — €67,100 to €122,800",
      "Variable",
      "0%"
     ]
    ],
    "note": "Taxable income indexed on 1 January 2026, reduced by €5,000 per dependant. The percentages include a 5% increase for the use of eco-materials. Exemptions from the target label are possible for justified technical, functional or economic reasons.",
    "link": {
     "label": "Source: wallonie.be — new scheme in force on 1 October 2026 (French)",
     "href": "https://www.wallonie.be/fr/actualites/renovation-energetique-le-nouveau-regime-de-soutien-entre-en-vigueur-le-1er-octobre"
    }
   },
   {
    "h": "Flanders — Mijn VerbouwPremie",
    "p": [
     "The Flemish grant still exists. Its reform of 1 March 2026 mainly affects owner-occupiers in the two highest income categories, other investors and non-residential buildings.",
     "The amount depends on your income category and the works: the official Mijn VerbouwPremie 2026 simulator gives the exact figure. Mijn VerbouwLening also lets you borrow up to €60,000 on favourable terms."
    ],
    "alert": "For 2027, Flanders is preparing changes for landlords. They are not final yet (1 February 2027 at the earliest).",
    "steps": [
     [
      "Simulate your grant",
      "With the official Mijn VerbouwPremie 2026 simulator on vlaanderen.be."
     ],
     [
      "Have the works done by a contractor",
      "We provide the contractor certificates required for the grant."
     ],
     [
      "Apply on Mijn VerbouwLoket",
      "The whole procedure is online."
     ]
    ],
    "link": {
     "label": "Source: vlaanderen.be — Mijn VerbouwPremie",
     "href": "https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/premies-voor-renovatie/mijn-verbouwpremie"
    }
   }
  ],
  "covered": "Works covered:",
  "note": "This summary follows the official pages as consulted on 25 November 2026. The rules change often: check your case on the official website, or ask us during the free site visit. We never promise a grant in a quote.",
  "stepsTitle": "Our support, included with every project.",
  "steps": [
   {
    "n": "1",
    "t": "Eligibility analysis",
    "d": "During the free site visit we identify the applicable VAT and the possible grants for your property and situation."
   },
   {
    "n": "2",
    "t": "Compliant quote",
    "d": "Our itemised quotes meet the requirements of the regional administrations."
   },
   {
    "n": "3",
    "t": "Building the application",
    "d": "We gather the documents, certificates and photos required for the application with you."
   },
   {
    "n": "4",
    "t": "Follow-up until payment",
    "d": "We remain your contact until the grant is paid, including any requests for additional documents."
   }
  ],
  "ctaTitle": "We help you obtain your grants.",
  "ctaSub": "Apollon Construction guides you through the administrative process and ensures your works meet grant eligibility criteria."
 }
};
export const PRIMES_UPDATED = "2026-11-25";
export const GUIDES = [
 {
  "slug": "renovation-salle-de-bain-bruxelles",
  "img": "/images/chantier-sdb-2.jpg",
  "gallery": [
   "/images/chantier-sdb-1.jpg",
   "/images/chantier-sdb-2.jpg"
  ],
  "related": [
   "salle-de-bain",
   "electricite-rgie",
   "renovation-interieure"
  ],
  "date": "2026-11-25",
  "fr": {
   "title": "Rénover une salle de bain à Bruxelles : les étapes, et ce qui fait la différence",
   "card": "Rénover une salle de bain : les étapes",
   "seoTitle": "Rénovation salle de bain Bruxelles : étapes et conseils",
   "seoDesc": "Démolition, plomberie, électricité, étanchéité, carrelage : comment se passe une rénovation de salle de bain à Bruxelles, et quoi vérifier avant de signer.",
   "lead": "Une salle de bain réunit presque tous les métiers du bâtiment sur quelques mètres carrés : plomberie, électricité, étanchéité, carrelage, menuiserie. C'est aussi la pièce où une erreur cachée coûte le plus cher, parce qu'on la découvre sous le carrelage neuf. Voici comment on s'y prend chez Apollon, étape par étape.",
   "sections": [
    {
     "h2": "1. La visite et le devis",
     "p": [
      "Tout commence chez vous. On mesure, on regarde l'état des arrivées d'eau et des évacuations, le tableau électrique, la ventilation, et le support des murs et du sol. Ce sont ces points, plus que la surface, qui font le prix d'une salle de bain.",
      "Le devis arrive sous 48 heures. Il est forfaitaire et détaillé poste par poste : vous savez ce qui est compris, et ce qui ne l'est pas."
     ]
    },
    {
     "h2": "2. Démolition et préparation",
     "p": [
      "On protège les sols et le passage jusqu'à la salle de bain, puis on dépose l'ancien équipement, le carrelage et, si nécessaire, les enduits.",
      "C'est à ce moment qu'on découvre l'état réel : tuyaux corrodés, ancienne fuite, support humide. Mieux vaut le traiter maintenant que sous un carrelage neuf."
     ]
    },
    {
     "h2": "3. Plomberie et électricité, avant de refermer",
     "p": [
      "Les alimentations et les évacuations sont refaites ou adaptées au nouvel aménagement. Pour une douche de plain-pied, l'évacuation doit garder une pente suffisante : c'est souvent elle qui décide si une douche à l'italienne est possible.",
      "Pour le RGIE, la salle de bain est un local à part : l'emplacement des prises, des luminaires et des appareils dépend de leur distance à la douche ou à la baignoire, et les circuits sont protégés par un différentiel à haute sensibilité (30 mA). Si le tableau électrique doit évoluer, c'est le moment de le faire."
     ]
    },
    {
     "h2": "4. L'étanchéité, l'étape qu'on ne voit plus",
     "p": [
      "Le carrelage et les joints ne sont pas étanches à eux seuls. Dans la zone de douche, on pose sous le carrelage une étanchéité continue (nous utilisons le système Schlüter-KERDI), avec des bandes dans les angles et des manchettes autour des tuyaux qui traversent la paroi.",
      "C'est l'étape qui fait durer une salle de bain. Nous garantissons nos travaux d'étanchéité dix ans."
     ]
    },
    {
     "h2": "5. Carrelage et finitions",
     "p": [
      "Le format du carrelage change la pose : un grand format demande un support parfaitement plan et plus de temps. Notre prix de pose standard couvre les formats jusqu'à 60 × 120 cm ; les très grands formats (90 × 90, 120 × 120) et les très petits sont chiffrés à part.",
      "Vous pouvez choisir votre carrelage dans le showroom de notre fournisseur à Bruxelles, et vos sanitaires où vous le souhaitez. Bon à savoir : un matériel que vous achetez vous-même est toujours à 21 % de TVA, alors qu'il peut passer à 6 % quand c'est nous qui le fournissons avec les travaux."
     ]
    },
    {
     "h2": "6. En appartement, prévenez le syndic",
     "p": [
      "En copropriété, les travaux bruyants, l'accès aux colonnes d'eau communes et l'évacuation des gravats dépendent souvent du syndic ou du règlement d'ordre intérieur. On vous dit quoi lui demander avant de fixer une date."
     ]
    },
    {
     "h2": "7. Le planning",
     "p": [
      "On réserve une date de chantier une fois le devis signé et l'acompte versé, au plus tard trois semaines avant le début : c'est ce qui nous permet de commander le matériel et de bloquer l'équipe. La durée dépend de l'ampleur des travaux, elle est fixée avant le début du chantier."
     ]
    }
   ],
   "faq": [
    {
     "q": "La TVA est-elle à 6 % pour une rénovation de salle de bain ?",
     "a": "Oui, si le logement a au moins 10 ans et reste principalement une habitation privée. Le taux réduit couvre la main-d'œuvre et le matériel fourni par l'entreprise ; le matériel que vous achetez vous-même reste à 21 %."
    },
    {
     "q": "Puis-je acheter mes sanitaires moi-même ?",
     "a": "Oui. On vous donne les dimensions et les contraintes à respecter avant l'achat. La TVA sera simplement de 21 % sur ce matériel, et sa garantie passera par votre vendeur."
    },
    {
     "q": "Une douche à l'italienne est-elle toujours possible ?",
     "a": "Pas toujours de plain-pied : tout dépend de la pente possible vers l'évacuation et de l'épaisseur du plancher. On le vérifie pendant la visite. Si le plain-pied est impossible, un receveur extra-plat donne un résultat proche."
    },
    {
     "q": "Quelle garantie sur l'étanchéité ?",
     "a": "Nous garantissons nos travaux d'étanchéité de douche dix ans."
    },
    {
     "q": "Parlez-vous néerlandais ?",
     "a": "Oui. L'équipe répond en français, en néerlandais et en anglais, au téléphone comme sur chantier."
    }
   ],
   "sources": [
    {
     "label": "SPF Finances — Rénover, taux de TVA",
     "href": "https://fin.belgium.be/fr/particuliers/habitation/construire-renover/renover/renover-taux-de-tva"
    }
   ]
  },
  "nl": {
   "title": "Een badkamer renoveren in Brussel: de stappen, en wat het verschil maakt",
   "card": "Een badkamer renoveren: de stappen",
   "seoTitle": "Badkamerrenovatie Brussel: stappen en tips | Apollon",
   "seoDesc": "Afbraak, sanitair, elektriciteit, waterdichting, tegels: hoe een badkamerrenovatie in Brussel verloopt, en wat u nakijkt voor u tekent.",
   "lead": "Een badkamer brengt bijna alle bouwvakken samen op een paar vierkante meter: sanitair, elektriciteit, waterdichting, tegels, schrijnwerk. Het is ook de ruimte waar een verborgen fout het duurst uitvalt, omdat ze pas onder de nieuwe tegels opduikt. Zo pakken we het bij Apollon aan, stap voor stap.",
   "sections": [
    {
     "h2": "1. Het plaatsbezoek en de offerte",
     "p": [
      "Alles begint bij u thuis. We meten op en bekijken de wateraansluitingen en afvoeren, de elektrische kast, de ventilatie en de ondergrond van muren en vloer. Die punten, meer dan de oppervlakte, bepalen de prijs van een badkamer.",
      "De offerte volgt binnen 48 uur. Ze is forfaitair en per post uitgesplitst: u weet wat erin zit, en wat niet."
     ]
    },
    {
     "h2": "2. Afbraak en voorbereiding",
     "p": [
      "We beschermen de vloeren en de doorgang naar de badkamer en verwijderen daarna de oude uitrusting, de tegels en zo nodig het pleisterwerk.",
      "Op dat moment ziet u de echte toestand: verroeste leidingen, een oud lek, een vochtige ondergrond. Dat pakt u beter nu aan dan onder nieuwe tegels."
     ]
    },
    {
     "h2": "3. Sanitair en elektriciteit, voor alles dichtgaat",
     "p": [
      "Toevoer en afvoer worden vernieuwd of aangepast aan de nieuwe indeling. Voor een inloopdouche moet de afvoer voldoende afschot houden: vaak bepaalt die of een vloerdouche mogelijk is.",
      "Voor het AREI is een badkamer een aparte ruimte: de plaats van stopcontacten, verlichting en toestellen hangt af van hun afstand tot douche of bad, en de kringen worden beveiligd met een hooggevoelige differentieelschakelaar (30 mA). Moet de elektrische kast mee aangepast worden, dan is dit het moment."
     ]
    },
    {
     "h2": "4. Waterdichting, de stap die u daarna niet meer ziet",
     "p": [
      "Tegels en voegen zijn op zich niet waterdicht. In de douchezone leggen we onder de tegels een doorlopende waterdichting (we werken met het systeem Schlüter-KERDI), met banden in de hoeken en manchetten rond de leidingen die door de wand gaan.",
      "Deze stap bepaalt hoe lang een badkamer meegaat. Op onze waterdichtingswerken geven we tien jaar garantie."
     ]
    },
    {
     "h2": "5. Tegels en afwerking",
     "p": [
      "Het tegelformaat verandert de plaatsing: een groot formaat vraagt een perfect vlakke ondergrond en meer tijd. Onze standaardprijs voor plaatsing geldt tot 60 × 120 cm; zeer grote formaten (90 × 90, 120 × 120) en heel kleine formaten rekenen we apart.",
      "U kunt uw tegels kiezen in de showroom van onze leverancier in Brussel, en uw sanitair waar u wilt. Goed om weten: materiaal dat u zelf koopt, kost altijd 21 % btw, terwijl het aan 6 % kan als wij het samen met de werken leveren."
     ]
    },
    {
     "h2": "6. In een appartement: verwittig de syndicus",
     "p": [
      "In een mede-eigendom hangen lawaaierige werken, de toegang tot de gemeenschappelijke waterkolommen en de afvoer van puin vaak af van de syndicus of het huishoudelijk reglement. We zeggen u wat u hem moet vragen voor we een datum vastleggen."
     ]
    },
    {
     "h2": "7. De planning",
     "p": [
      "We reserveren een werfdatum zodra de offerte getekend is en het voorschot betaald, uiterlijk drie weken voor de start: zo kunnen we het materiaal bestellen en de ploeg vastleggen. De duur hangt af van de omvang van de werken en ligt vast voor de werf begint."
     ]
    }
   ],
   "faq": [
    {
     "q": "Geldt 6 % btw voor een badkamerrenovatie?",
     "a": "Ja, als de woning minstens 10 jaar oud is en hoofdzakelijk als privéwoning dient. Het verlaagde tarief geldt voor het werk en het materiaal dat de aannemer levert; materiaal dat u zelf koopt, blijft aan 21 %."
    },
    {
     "q": "Mag ik mijn sanitair zelf kopen?",
     "a": "Ja. We geven u vooraf de afmetingen en aandachtspunten. Op dat materiaal betaalt u wel 21 % btw, en de garantie loopt via uw verkoper."
    },
    {
     "q": "Is een inloopdouche altijd mogelijk?",
     "a": "Niet altijd gelijkvloers: dat hangt af van het mogelijke afschot naar de afvoer en de dikte van de vloer. We controleren het tijdens het plaatsbezoek. Lukt gelijkvloers niet, dan geeft een extra platte douchebak een vergelijkbaar resultaat."
    },
    {
     "q": "Welke garantie geeft u op de waterdichting?",
     "a": "Op onze waterdichtingswerken in de douche geven we tien jaar garantie."
    },
    {
     "q": "Spreekt u Nederlands?",
     "a": "Ja. Het team antwoordt in het Nederlands, Frans en Engels, aan de telefoon en op de werf."
    }
   ],
   "sources": [
    {
     "label": "FOD Financiën — Verbouwen, btw-tarief",
     "href": "https://fin.belgium.be/nl/particulieren/woning/bouwen-verbouwen/verbouwen/verbouwen-btw-tarief"
    }
   ]
  },
  "en": {
   "title": "Renovating a bathroom in Brussels: the steps, and what makes the difference",
   "card": "Renovating a bathroom: the steps",
   "seoTitle": "Bathroom renovation in Brussels: steps and tips | Apollon",
   "seoDesc": "Demolition, plumbing, electrics, waterproofing, tiling: how a bathroom renovation in Brussels works, and what to check before you sign.",
   "lead": "A bathroom brings almost every building trade together in a few square metres: plumbing, electrics, waterproofing, tiling, joinery. It is also the room where a hidden mistake costs the most, because you find it under brand-new tiles. Here is how we go about it at Apollon, step by step.",
   "sections": [
    {
     "h2": "1. The visit and the quote",
     "p": [
      "It all starts at your home. We measure up and check the water supply and drainage, the fuse box, the ventilation and the condition of walls and floor. These points, more than the floor area, set the price of a bathroom.",
      "The quote follows within 48 hours. It is a fixed price, itemised line by line: you know what is included, and what is not."
     ]
    },
    {
     "h2": "2. Demolition and preparation",
     "p": [
      "We protect the floors and the route to the bathroom, then remove the old fittings, the tiles and, where needed, the plaster.",
      "This is when the real condition shows: corroded pipes, an old leak, a damp substrate. Better to deal with it now than under new tiles."
     ]
    },
    {
     "h2": "3. Plumbing and electrics, before closing up",
     "p": [
      "Supply and waste pipes are renewed or adapted to the new layout. For a level-access shower, the waste must keep enough fall: it often decides whether a walk-in shower is possible.",
      "Under the Belgian electrical code (RGIE), a bathroom is a special location: where sockets, lights and appliances go depends on their distance from the shower or bath, and the circuits are protected by a high-sensitivity residual current device (30 mA). If the fuse box needs upgrading, now is the time."
     ]
    },
    {
     "h2": "4. Waterproofing, the step you no longer see",
     "p": [
      "Tiles and grout are not waterproof on their own. In the shower area we lay a continuous waterproofing membrane under the tiles (we use the Schlüter-KERDI system), with tapes in the corners and collars around the pipes going through the wall.",
      "This is the step that makes a bathroom last. We guarantee our waterproofing work for ten years."
     ]
    },
    {
     "h2": "5. Tiling and finishes",
     "p": [
      "Tile size changes the laying: a large format needs a perfectly flat substrate and more time. Our standard laying price covers sizes up to 60 × 120 cm; very large formats (90 × 90, 120 × 120) and very small ones are priced separately.",
      "You can choose your tiles in our supplier's showroom in Brussels, and your sanitary ware wherever you like. Worth knowing: materials you buy yourself always carry 21% VAT, whereas they can drop to 6% when we supply them with the work."
     ]
    },
    {
     "h2": "6. In a flat, tell the building manager",
     "p": [
      "In a co-ownership, noisy works, access to the shared water risers and rubble removal often depend on the managing agent (syndic) or the house rules. We tell you what to ask before setting a date."
     ]
    },
    {
     "h2": "7. The schedule",
     "p": [
      "We book a start date once the quote is signed and the deposit paid, at the latest three weeks before the start: that lets us order the materials and reserve the team. The duration depends on the scope of the works and is set before the project starts."
     ]
    }
   ],
   "faq": [
    {
     "q": "Is a bathroom renovation charged at 6% VAT?",
     "a": "Yes, if the home is at least 10 years old and remains mainly a private dwelling. The reduced rate covers labour and materials supplied by the contractor; materials you buy yourself stay at 21%."
    },
    {
     "q": "Can I buy my own sanitary ware?",
     "a": "Yes. We give you the dimensions and constraints before you buy. VAT on those items will simply be 21%, and their warranty goes through your seller."
    },
    {
     "q": "Is a walk-in shower always possible?",
     "a": "Not always at floor level: it depends on the fall available to the waste and on the floor depth. We check during the visit. If level access is impossible, an ultra-slim shower tray gives a similar result."
    },
    {
     "q": "What guarantee do you give on waterproofing?",
     "a": "We guarantee our shower waterproofing work for ten years."
    },
    {
     "q": "Do you speak English?",
     "a": "Yes. The team answers in English, French and Dutch, on the phone and on site."
    }
   ],
   "sources": [
    {
     "label": "FPS Finance — Renovating, VAT rate (French)",
     "href": "https://fin.belgium.be/fr/particuliers/habitation/construire-renover/renover/renover-taux-de-tva"
    }
   ]
  }
 },
 {
  "slug": "tva-6-renovation",
  "img": "/uploads/apres1.jpg",
  "gallery": [],
  "related": [
   "renovation-interieure",
   "renovation-complete",
   "salle-de-bain"
  ],
  "date": "2026-11-25",
  "fr": {
   "title": "TVA à 6 % sur une rénovation : les conditions, sans jargon",
   "card": "TVA à 6 % : les conditions",
   "seoTitle": "TVA 6 % rénovation : les conditions en Belgique (2026)",
   "seoDesc": "Logement de plus de 10 ans, usage privé, matériaux fournis par l'entreprise, agrandissement : les conditions de la TVA à 6 % selon le SPF Finances.",
   "lead": "En rénovation, la différence entre 6 % et 21 % de TVA pèse souvent plus lourd que n'importe quelle prime. Les conditions sont simples, mais quelques détails font basculer un chantier à 21 %. Voici les règles du SPF Finances, et la façon dont nous les appliquons dans nos devis.",
   "sections": [
    {
     "h2": "Les quatre conditions",
     "list": [
      "Le logement a au moins 10 ans. On compte entre l'année de première occupation, qui compte pour une année entière, et la date de la première facture des travaux, acompte compris.",
      "Après les travaux, il sert à plus de 50 % de logement privé. Un bureau à domicile ne pose pas de problème, tant que les travaux touchent au moins en partie la partie privée.",
      "Les travaux sont de la transformation, de la rénovation, de la réparation ou de l'entretien. Le simple nettoyage est exclu.",
      "Ils sont fournis et facturés directement à la personne qui occupe le logement : propriétaire, locataire ou usufruitier."
     ]
    },
    {
     "h2": "Ce qui reste à 21 %",
     "list": [
      "Les matériaux de construction que vous achetez vous-même, dans tous les cas.",
      "La démolition qui n'est pas suivie de travaux de rénovation, de réparation ou d'entretien.",
      "Les études et contrôles des architectes, géomètres et ingénieurs.",
      "Les travaux si importants qu'ils deviennent une nouvelle construction (voir ci-dessous)."
     ]
    },
    {
     "h2": "Agrandissement : la règle de la moitié",
     "p": [
      "Si vous agrandissez, la partie ancienne conservée doit représenter au moins la moitié de la surface totale après travaux, et la nouvelle partie doit former un tout avec l'ancienne. Les caves, greniers et garages intégrés entrent dans le calcul, pas une cave comblée ni une partie démolie.",
      "Même logique pour la structure : au moins 50 % de la longueur des éléments porteurs doit être conservée. Sinon, le chantier est considéré comme une nouvelle construction, à 21 %."
     ]
    },
    {
     "h2": "Ce que dit la facture",
     "p": [
      "Depuis le 1er juillet 2022, l'entrepreneur doit indiquer sur la facture les éléments qui justifient le taux de 6 %, avec une mention légale : sans contestation écrite dans le mois, vous êtes présumé reconnaître que les conditions sont remplies. Si elles ne le sont pas, c'est vous qui devez la différence de TVA, avec les intérêts et les amendes.",
      "Si vous remarquez un taux incorrect, signalez-le par écrit à l'entrepreneur dans le mois qui suit la facture, de préférence par recommandé. Il doit vous remettre une facture corrigée."
     ]
    },
    {
     "h2": "Comment nous l'appliquons",
     "p": [
      "Nos devis indiquent le taux applicable. Pour la TVA à 6 %, une clause reprend les conditions : en acceptant le devis, vous déclarez qu'elles sont remplies. En cas de doute (logement récent, gros agrandissement, usage mixte), on en parle avant de signer. Le SPF Finances répond aussi au 02 572 57 57."
     ]
    }
   ],
   "faq": [
    {
     "q": "Un locataire peut-il bénéficier de la TVA à 6 % ?",
     "a": "Oui. Les travaux doivent être fournis et facturés à la personne qui occupe le logement comme résidence privée : propriétaire, locataire ou usufruitier."
    },
    {
     "q": "Les matériaux que j'achète moi-même sont-ils à 6 % ?",
     "a": "Non. Les matériaux de construction que vous achetez vous-même sont toujours à 21 %. Ils peuvent passer à 6 % quand l'entreprise les fournit et les facture avec les travaux."
    },
    {
     "q": "La démolition est-elle à 6 % ?",
     "a": "Seulement si elle précède des travaux de rénovation, de réparation ou d'entretien. Une démolition seule est à 21 %."
    },
    {
     "q": "Mon logement a presque 10 ans : dois-je attendre ?",
     "a": "Le délai se calcule entre l'année de première occupation, comptée comme une année entière, et la date de la première facture, acompte compris. Selon les dates, il suffit parfois de décaler la première facture de quelques semaines. Vérifiez votre cas avec nous ou avec le SPF Finances."
    }
   ],
   "sources": [
    {
     "label": "SPF Finances — Rénover, taux de TVA",
     "href": "https://fin.belgium.be/fr/particuliers/habitation/construire-renover/renover/renover-taux-de-tva"
    }
   ]
  },
  "nl": {
   "title": "6 % btw op een renovatie: de voorwaarden, zonder vakjargon",
   "card": "6 % btw: de voorwaarden",
   "seoTitle": "6 % btw renovatie: de voorwaarden in België (2026)",
   "seoDesc": "Woning ouder dan 10 jaar, privégebruik, materiaal via de aannemer, uitbreiding: de voorwaarden voor 6 % btw bij renovatie, volgens de FOD Financiën.",
   "lead": "Bij een renovatie weegt het verschil tussen 6 % en 21 % btw vaak zwaarder dan eender welke premie. De voorwaarden zijn eenvoudig, maar enkele details doen een werf naar 21 % kantelen. Dit zijn de regels van de FOD Financiën, en zo passen wij ze toe in onze offertes.",
   "sections": [
    {
     "h2": "De vier voorwaarden",
     "list": [
      "De woning is minstens 10 jaar oud. U telt van het jaar van eerste ingebruikname, dat als een volledig jaar telt, tot de datum van de eerste factuur voor de werken, voorschot inbegrepen.",
      "Na de werken wordt ze voor meer dan 50 % als privéwoning gebruikt. Een thuiskantoor is geen probleem, zolang de werken minstens gedeeltelijk het privégedeelte betreffen.",
      "Het gaat om verbouwing, renovatie, herstelling of onderhoud. Gewone schoonmaak valt erbuiten.",
      "De werken worden rechtstreeks geleverd en gefactureerd aan wie de woning bewoont: eigenaar, huurder of vruchtgebruiker."
     ]
    },
    {
     "h2": "Wat aan 21 % blijft",
     "list": [
      "Bouwmaterialen die u zelf koopt, in alle gevallen.",
      "Afbraak die niet gevolgd wordt door renovatie, herstelling of onderhoud.",
      "Studies en controles door architecten, landmeters en ingenieurs.",
      "Werken die zo ingrijpend zijn dat ze als nieuwbouw gelden (zie hieronder)."
     ]
    },
    {
     "h2": "Uitbreiding: de helftregel",
     "p": [
      "Breidt u uit, dan moet het behouden oude deel minstens de helft van de totale oppervlakte na de werken uitmaken, en moet het nieuwe deel één geheel vormen met het oude. Ingebouwde kelders, zolders en garages tellen mee, een opgevulde kelder of een afgebroken deel niet.",
      "Voor de structuur geldt dezelfde logica: minstens 50 % van de lengte van de dragende elementen moet behouden blijven. Anders geldt de werf als nieuwbouw, aan 21 %."
     ]
    },
    {
     "h2": "Wat er op de factuur staat",
     "p": [
      "Sinds 1 juli 2022 moet de aannemer op de factuur vermelden wat het tarief van 6 % rechtvaardigt, met een wettelijke vermelding: zonder schriftelijke betwisting binnen een maand wordt u geacht te erkennen dat aan de voorwaarden is voldaan. Is dat niet zo, dan betaalt u het btw-verschil, met intresten en boetes.",
      "Ziet u een fout tarief, meld het dan schriftelijk aan de aannemer binnen een maand na de factuur, liefst aangetekend. Hij moet u een verbeterde factuur bezorgen."
     ]
    },
    {
     "h2": "Hoe wij het toepassen",
     "p": [
      "Onze offertes vermelden het toepasselijke tarief. Voor 6 % btw herneemt een clausule de voorwaarden: door de offerte te aanvaarden, verklaart u dat eraan voldaan is. Bij twijfel (recente woning, grote uitbreiding, gemengd gebruik) bespreken we het voor u tekent. De FOD Financiën antwoordt ook op 02 572 57 57."
     ]
    }
   ],
   "faq": [
    {
     "q": "Kan een huurder 6 % btw krijgen?",
     "a": "Ja. De werken moeten geleverd en gefactureerd worden aan wie de woning als privéwoning bewoont: eigenaar, huurder of vruchtgebruiker."
    },
    {
     "q": "Zijn materialen die ik zelf koop aan 6 %?",
     "a": "Nee. Bouwmaterialen die u zelf koopt, zijn altijd aan 21 %. Ze kunnen aan 6 % als de aannemer ze levert en samen met de werken factureert."
    },
    {
     "q": "Is afbraak aan 6 %?",
     "a": "Alleen als ze voorafgaat aan renovatie-, herstel- of onderhoudswerken. Afbraak alleen is aan 21 %."
    },
    {
     "q": "Mijn woning is bijna 10 jaar oud: moet ik wachten?",
     "a": "De termijn loopt van het jaar van eerste ingebruikname, als volledig jaar geteld, tot de datum van de eerste factuur, voorschot inbegrepen. Soms volstaat het de eerste factuur enkele weken op te schuiven. Bekijk uw geval met ons of met de FOD Financiën."
    }
   ],
   "sources": [
    {
     "label": "FOD Financiën — Verbouwen, btw-tarief",
     "href": "https://fin.belgium.be/nl/particulieren/woning/bouwen-verbouwen/verbouwen/verbouwen-btw-tarief"
    }
   ]
  },
  "en": {
   "title": "6% VAT on a renovation: the conditions, without the jargon",
   "card": "6% VAT: the conditions",
   "seoTitle": "6% VAT on renovation: the conditions in Belgium (2026)",
   "seoDesc": "Home over 10 years old, private use, materials supplied by the contractor, extensions: the conditions for 6% VAT on renovation, per the FPS Finance.",
   "lead": "In a renovation, the difference between 6% and 21% VAT often weighs more than any grant. The conditions are simple, but a few details tip a project into 21%. Here are the rules of the Belgian FPS Finance, and how we apply them in our quotes.",
   "sections": [
    {
     "h2": "The four conditions",
     "list": [
      "The home is at least 10 years old. You count from the year of first occupation, which counts as a full year, to the date of the first invoice for the works, deposit included.",
      "After the works, it is used for more than 50% as a private dwelling. A home office is fine, as long as the works concern at least part of the private area.",
      "The works are conversion, renovation, repair or maintenance. Mere cleaning is excluded.",
      "They are supplied and invoiced directly to the person living in the home: owner, tenant or usufructuary."
     ]
    },
    {
     "h2": "What stays at 21%",
     "list": [
      "Building materials you buy yourself, in every case.",
      "Demolition not followed by renovation, repair or maintenance work.",
      "Studies and inspections by architects, surveyors and engineers.",
      "Works so extensive that they count as new construction (see below)."
     ]
    },
    {
     "h2": "Extensions: the half rule",
     "p": [
      "If you extend, the old part kept must make up at least half of the total floor area after the works, and the new part must form a single whole with the old one. Integrated cellars, lofts and garages count; a filled-in cellar or a demolished part does not.",
      "The same logic applies to the structure: at least 50% of the length of the load-bearing elements must be kept. Otherwise the project counts as new construction, at 21%."
     ]
    },
    {
     "h2": "What the invoice says",
     "p": [
      "Since 1 July 2022, the contractor must state on the invoice what justifies the 6% rate, with a legal notice: without a written objection within one month, you are deemed to confirm that the conditions are met. If they are not, you owe the VAT difference, with interest and fines.",
      "If you spot a wrong rate, tell the contractor in writing within one month of the invoice, preferably by registered letter. They must issue a corrected invoice."
     ]
    },
    {
     "h2": "How we apply it",
     "p": [
      "Our quotes state the applicable rate. For 6% VAT, a clause sets out the conditions: by accepting the quote, you declare that they are met. When in doubt (recent home, large extension, mixed use), we discuss it before you sign. The FPS Finance also answers on 02 572 57 57."
     ]
    }
   ],
   "faq": [
    {
     "q": "Can a tenant benefit from 6% VAT?",
     "a": "Yes. The works must be supplied and invoiced to the person living in the home as a private residence: owner, tenant or usufructuary."
    },
    {
     "q": "Are materials I buy myself at 6%?",
     "a": "No. Building materials you buy yourself are always at 21%. They can be at 6% when the contractor supplies them and invoices them with the work."
    },
    {
     "q": "Is demolition at 6%?",
     "a": "Only if it precedes renovation, repair or maintenance work. Demolition alone is at 21%."
    },
    {
     "q": "My home is almost 10 years old: should I wait?",
     "a": "The period runs from the year of first occupation, counted as a full year, to the date of the first invoice, deposit included. Sometimes moving the first invoice by a few weeks is enough. Check your case with us or with the FPS Finance."
    }
   ],
   "sources": [
    {
     "label": "FPS Finance — Renovating, VAT rate (French)",
     "href": "https://fin.belgium.be/fr/particuliers/habitation/construire-renover/renover/renover-taux-de-tva"
    }
   ]
  }
 },
 {
  "slug": "humidite-mur-interieur",
  "img": "/images/humidite-02-diagnostic.jpg",
  "gallery": [
   "/images/humidite-01-avant-apres.jpg",
   "/images/humidite-03-sechage.jpg",
   "/images/humidite-04-enduit.jpg"
  ],
  "related": [
   "renovation-interieure",
   "toiture",
   "isolation-facade"
  ],
  "date": "2026-11-25",
  "fr": {
   "title": "Mur humide à l'intérieur : trouver la cause avant de refaire l'enduit",
   "card": "Mur humide : trouver la cause",
   "seoTitle": "Mur humide intérieur : causes et remise en état | Apollon",
   "seoDesc": "Taches, salpêtre, peinture qui cloque : d'où vient l'humidité d'un mur intérieur, comment on la diagnostique et comment on remet le mur en état.",
   "lead": "L'humidité dans un mur est un problème courant dans les maisons anciennes. L'erreur classique : repeindre ou réenduire sans traiter la cause. Quelques mois plus tard, la tache revient. Voici la méthode qu'on applique, avec un chantier réel en photos.",
   "sections": [
    {
     "h2": "D'où vient l'eau ?",
     "p": [
      "Quatre causes reviennent le plus souvent, et elles ne se traitent pas de la même façon."
     ],
     "list": [
      "Une infiltration : l'eau vient de l'extérieur, par la toiture, une corniche, une façade fissurée, un joint de châssis ou un balcon. La tache grandit souvent après la pluie, près du plafond ou autour d'une fenêtre.",
      "Une fuite : une conduite d'eau ou une évacuation encastrée qui fuit. La tache s'étend même par temps sec.",
      "Des remontées capillaires : l'eau du sol monte dans le bas des murs. Elles laissent une bande humide en pied de mur, souvent avec des sels blancs (salpêtre).",
      "La condensation : l'humidité de l'air intérieur se dépose sur les parois froides. Elle se voit dans les angles, derrière les meubles et dans les pièces mal ventilées, souvent avec des moisissures."
     ]
    },
    {
     "h2": "Le diagnostic décide de tout",
     "p": [
      "On regarde où et quand la tache apparaît, on contrôle l'humidité du mur à différentes hauteurs, puis on vérifie l'extérieur : toiture, corniche, façade, descentes d'eau. Réenduire un mur alimenté par une fuite ou une infiltration ne sert à rien."
     ]
    },
    {
     "h2": "Traiter la cause d'abord",
     "p": [
      "Une infiltration se règle à l'extérieur : toiture, corniche, façade ou joints. Une fuite, en réparant la conduite. La condensation, par une meilleure ventilation et, si le mur est froid, par l'isolation. Les remontées capillaires demandent un traitement spécifique du pied de mur.",
      "Comme nous faisons aussi la toiture et la façade, la même équipe peut traiter la cause et refaire la finition intérieure."
     ]
    },
    {
     "h2": "Remettre le mur en état",
     "p": [
      "Sur le chantier en photo, l'enduit abîmé a été retiré jusqu'à la maçonnerie, le mur a séché, puis il a été réenduit et repeint. Le séchage est l'étape qu'on ne raccourcit pas : un enduit posé sur un mur encore humide cloque et se fissure.",
      "Pour la finition, on choisit un enduit et une peinture qui laissent respirer le mur."
     ]
    },
    {
     "h2": "Et les primes ?",
     "p": [
      "À Bruxelles, la prime RENOLUTION pour les problèmes d'humidité n'est plus accessible pour des factures de 2025 ou de 2026. La TVA à 6 % s'applique en revanche si le logement a au moins 10 ans."
     ]
    }
   ],
   "faq": [
    {
     "q": "Une peinture anti-humidité suffit-elle ?",
     "a": "Non, pas seule : une peinture n'arrête pas l'arrivée d'eau, elle la masque quelques mois. On traite d'abord la cause, puis on finit avec des produits qui laissent respirer le mur."
    },
    {
     "q": "Combien de temps faut-il laisser sécher le mur ?",
     "a": "Ça dépend de l'épaisseur du mur, de la quantité d'eau et de la saison. On contrôle l'humidité avant de réenduire plutôt que de fixer un délai à l'avance."
    },
    {
     "q": "La cause est dans les parties communes : que faire ?",
     "a": "En copropriété, quand l'eau vient de la toiture, de la façade ou des colonnes communes, le syndic doit être associé. On peut lui transmettre notre constat et un devis."
    }
   ],
   "sources": [
    {
     "label": "renolution.brussels — Primes et soutiens financiers",
     "href": "https://renolution.brussels/fr/primes-et-soutiens-financiers"
    },
    {
     "label": "SPF Finances — Rénover, taux de TVA",
     "href": "https://fin.belgium.be/fr/particuliers/habitation/construire-renover/renover/renover-taux-de-tva"
    }
   ]
  },
  "nl": {
   "title": "Vochtige binnenmuur: eerst de oorzaak, dan pas het pleisterwerk",
   "card": "Vochtige muur: de oorzaak vinden",
   "seoTitle": "Vochtige binnenmuur: oorzaken en herstel | Apollon",
   "seoDesc": "Vlekken, salpeter, bladderende verf: waar het vocht in een binnenmuur vandaan komt, hoe we het opsporen en hoe we de muur herstellen.",
   "lead": "Vocht in een muur is een vaak voorkomend probleem in oudere woningen. De klassieke fout: overschilderen of opnieuw pleisteren zonder de oorzaak aan te pakken. Een paar maanden later is de vlek terug. Zo werken wij, met een echte werf in beeld.",
   "sections": [
    {
     "h2": "Waar komt het water vandaan?",
     "p": [
      "Vier oorzaken komen het vaakst voor, en ze vragen elk een andere aanpak."
     ],
     "list": [
      "Insijpeling: het water komt van buiten, via het dak, een kroonlijst, een gebarsten gevel, een raamvoeg of een balkon. De vlek groeit vaak na regen, bij het plafond of rond een raam.",
      "Een lek: een ingebouwde waterleiding of afvoer die lekt. De vlek groeit ook bij droog weer.",
      "Opstijgend vocht: water uit de grond trekt in de onderkant van de muren. Het laat een vochtige strook onderaan de muur na, vaak met witte zouten (salpeter).",
      "Condensatie: vocht uit de binnenlucht slaat neer op koude wanden. U ziet het in hoeken, achter meubels en in slecht geventileerde ruimtes, vaak met schimmel."
     ]
    },
    {
     "h2": "De diagnose bepaalt alles",
     "p": [
      "We kijken waar en wanneer de vlek verschijnt, controleren het vocht in de muur op verschillende hoogtes, en bekijken dan de buitenkant: dak, kroonlijst, gevel, regenpijpen. Een muur opnieuw pleisteren terwijl een lek of insijpeling hem blijft voeden, heeft geen zin."
     ]
    },
    {
     "h2": "Eerst de oorzaak aanpakken",
     "p": [
      "Insijpeling los je buiten op: dak, kroonlijst, gevel of voegen. Een lek door de leiding te herstellen. Condensatie met betere ventilatie en, als de muur koud is, met isolatie. Opstijgend vocht vraagt een specifieke behandeling van de muurvoet.",
      "Omdat we ook dak- en gevelwerken doen, kan hetzelfde team de oorzaak aanpakken en de binnenafwerking herstellen."
     ]
    },
    {
     "h2": "De muur herstellen",
     "p": [
      "Op de werf in beeld werd het beschadigde pleisterwerk tot op het metselwerk verwijderd, liet men de muur drogen, en werd hij daarna opnieuw gepleisterd en geschilderd. Het drogen korten we nooit in: pleister op een nog vochtige muur gaat bladderen en scheuren.",
      "Voor de afwerking kiezen we pleister en verf die de muur laten ademen."
     ]
    },
    {
     "h2": "En de premies?",
     "p": [
      "In Brussel is de RENOLUTION-premie voor vochtproblemen niet meer beschikbaar voor facturen uit 2025 of 2026. Het btw-tarief van 6 % geldt wel als de woning minstens 10 jaar oud is."
     ]
    }
   ],
   "faq": [
    {
     "q": "Volstaat een vochtwerende verf?",
     "a": "Nee, niet alleen: verf houdt het water niet tegen, ze verbergt het enkele maanden. We pakken eerst de oorzaak aan en werken daarna af met producten die de muur laten ademen."
    },
    {
     "q": "Hoe lang moet de muur drogen?",
     "a": "Dat hangt af van de dikte van de muur, de hoeveelheid water en het seizoen. We meten het vocht voor we opnieuw pleisteren, in plaats van vooraf een termijn vast te leggen."
    },
    {
     "q": "De oorzaak zit in de gemeenschappelijke delen: wat nu?",
     "a": "In een mede-eigendom moet de syndicus betrokken worden als het water van het dak, de gevel of de gemeenschappelijke kolommen komt. We kunnen hem onze vaststelling en een offerte bezorgen."
    }
   ],
   "sources": [
    {
     "label": "renolution.brussels — Premies en financiële steun",
     "href": "https://renolution.brussels/nl/financiele-steun-en-renolution-premies"
    },
    {
     "label": "FOD Financiën — Verbouwen, btw-tarief",
     "href": "https://fin.belgium.be/nl/particulieren/woning/bouwen-verbouwen/verbouwen/verbouwen-btw-tarief"
    }
   ]
  },
  "en": {
   "title": "Damp interior wall: find the cause before replastering",
   "card": "Damp wall: finding the cause",
   "seoTitle": "Damp interior wall: causes and repair | Apollon",
   "seoDesc": "Stains, salt deposits, blistering paint: where the damp in an interior wall comes from, how we diagnose it and how we restore the wall.",
   "lead": "Damp walls are a common problem in older houses. The classic mistake: repainting or replastering without dealing with the cause. A few months later, the stain is back. Here is our method, with a real project in pictures.",
   "sections": [
    {
     "h2": "Where does the water come from?",
     "p": [
      "Four causes come up most often, and each needs a different fix."
     ],
     "list": [
      "Penetrating damp: water comes in from outside, through the roof, a gutter, a cracked façade, a window joint or a balcony. The stain often grows after rain, near the ceiling or around a window.",
      "A leak: a concealed water or waste pipe that leaks. The stain spreads even in dry weather.",
      "Rising damp: ground water climbs into the base of the walls. It leaves a damp band at the bottom of the wall, often with white salts.",
      "Condensation: moisture from the indoor air settles on cold surfaces. It shows in corners, behind furniture and in poorly ventilated rooms, often with mould."
     ]
    },
    {
     "h2": "The diagnosis decides everything",
     "p": [
      "We look at where and when the stain appears, check the moisture in the wall at different heights, then inspect the outside: roof, gutter, façade, downpipes. Replastering a wall still fed by a leak or by penetrating water is pointless."
     ]
    },
    {
     "h2": "Fix the cause first",
     "p": [
      "Penetrating damp is solved outside: roof, gutter, façade or joints. A leak, by repairing the pipe. Condensation, with better ventilation and, if the wall is cold, insulation. Rising damp needs a specific treatment at the base of the wall.",
      "Because we also do roofing and façades, the same team can deal with the cause and redo the interior finish."
     ]
    },
    {
     "h2": "Restoring the wall",
     "p": [
      "On the project pictured, the damaged plaster was stripped back to the masonry, the wall was left to dry, then replastered and repainted. Drying is the step we never cut short: plaster on a wall that is still damp blisters and cracks.",
      "For the finish, we use plaster and paint that let the wall breathe."
     ]
    },
    {
     "h2": "What about grants?",
     "p": [
      "In Brussels, the RENOLUTION grant for damp problems is no longer available for 2025 or 2026 invoices. 6% VAT does apply if the home is at least 10 years old."
     ]
    }
   ],
   "faq": [
    {
     "q": "Is anti-damp paint enough?",
     "a": "No, not on its own: paint does not stop the water, it hides it for a few months. We fix the cause first, then finish with products that let the wall breathe."
    },
    {
     "q": "How long does the wall need to dry?",
     "a": "It depends on the wall thickness, the amount of water and the season. We measure the moisture before replastering rather than setting a deadline in advance."
    },
    {
     "q": "The cause is in the common parts: what now?",
     "a": "In a co-ownership, when the water comes from the roof, the façade or the shared risers, the managing agent (syndic) must be involved. We can send them our findings and a quote."
    }
   ],
   "sources": [
    {
     "label": "renolution.brussels — Grants and financial support (French)",
     "href": "https://renolution.brussels/fr/primes-et-soutiens-financiers"
    },
    {
     "label": "FPS Finance — Renovating, VAT rate (French)",
     "href": "https://fin.belgium.be/fr/particuliers/habitation/construire-renover/renover/renover-taux-de-tva"
    }
   ]
  }
 }
];
export const GUIDES_UI = {
 "fr": {
  "nav": "Conseils",
  "kicker": "Conseils",
  "title": "Avant de rénover, les bonnes questions.",
  "intro": "Ce qu'on explique à nos clients pendant la visite, écrit une fois pour toutes : les étapes d'un chantier, les règles de TVA, les pièges à éviter. Sans jargon, et sources officielles à l'appui quand il s'agit de règles.",
  "seoTitle": "Conseils rénovation à Bruxelles | Apollon Construction",
  "seoDesc": "Salle de bain, humidité, TVA à 6 %, primes : nos guides pour préparer une rénovation à Bruxelles et en Brabant, écrits par l'équipe d'Apollon Construction.",
  "read": "Lire le guide →",
  "updated": "Mis à jour le",
  "faqTitle": "Questions fréquentes",
  "sources": "Sources",
  "related": "Les services liés",
  "others": "Autres conseils",
  "ctaTitle": "Un projet ? On vient voir.",
  "ctaText": "Visite et devis gratuits, réponse sous 48 heures. En français, en néerlandais ou en anglais.",
  "sectionLabel": "Nos conseils",
  "sectionTitle": "Préparer votre chantier."
 },
 "nl": {
  "nav": "Advies",
  "kicker": "Advies",
  "title": "Voor u verbouwt: de juiste vragen.",
  "intro": "Wat we onze klanten tijdens het plaatsbezoek uitleggen, één keer op papier gezet: de stappen van een werf, de btw-regels, de valkuilen. Zonder vakjargon, en met officiële bronnen waar het om regels gaat.",
  "seoTitle": "Renovatieadvies in Brussel | Apollon Construction",
  "seoDesc": "Badkamer, vocht, 6 % btw, premies: onze gidsen om een renovatie in Brussel en Brabant voor te bereiden, geschreven door het team van Apollon Construction.",
  "read": "Lees de gids →",
  "updated": "Bijgewerkt op",
  "faqTitle": "Veelgestelde vragen",
  "sources": "Bronnen",
  "related": "Verwante diensten",
  "others": "Meer advies",
  "ctaTitle": "Een project? We komen kijken.",
  "ctaText": "Gratis plaatsbezoek en offerte, antwoord binnen 48 uur. In het Nederlands, Frans of Engels.",
  "sectionLabel": "Ons advies",
  "sectionTitle": "Uw werf voorbereiden."
 },
 "en": {
  "nav": "Advice",
  "kicker": "Advice",
  "title": "Before you renovate, the right questions.",
  "intro": "What we explain to our clients during the site visit, written down once and for all: the steps of a project, the VAT rules, the pitfalls. No jargon, and official sources when it comes to rules.",
  "seoTitle": "Renovation advice in Brussels | Apollon Construction",
  "seoDesc": "Bathroom, damp, 6% VAT, grants: our guides to prepare a renovation in Brussels and Brabant, written by the Apollon Construction team.",
  "read": "Read the guide →",
  "updated": "Updated on",
  "faqTitle": "Frequently asked questions",
  "sources": "Sources",
  "related": "Related services",
  "others": "More advice",
  "ctaTitle": "A project? We'll come and see.",
  "ctaText": "Free site visit and quote, answer within 48 hours. In English, French or Dutch.",
  "sectionLabel": "Our advice",
  "sectionTitle": "Preparing your project."
 }
};
export const GUIDES_UPDATED = "2026-11-25";
export const LEGAL_UPDATED = "2027-01-02";
export const LEGAL = {
 "fr": {
  "mentions": {
   "slug": "mentions-legales",
   "seoTitle": "Mentions légales | Apollon Construction",
   "seoDesc": "Mentions légales d'Apollon Construction (Apollon Group SRL) : éditeur, siège social, numéro d'entreprise, hébergement et droit applicable.",
   "kicker": "Informations légales",
   "title": "Mentions légales",
   "intro": "Qui édite ce site, qui l'héberge, et à quoi vous engagent les informations qu'il contient.",
   "updatedLabel": "Dernière mise à jour",
   "sections": [
    {
     "h2": "Éditeur du site",
     "p": [
      "Apollon Group SRL, exerçant sous le nom commercial Apollon Construction.",
      "Siège social : Oudesmidsestraat 20, 1700 Dilbeek, Belgique.",
      "Numéro d'entreprise (BCE) et TVA : BE 1025.392.245.",
      "Téléphone : 0499 89 60 86 (FR · NL · EN). E-mail : info@apollonconstruction.be.",
      "Responsable de la publication : la direction d'Apollon Group SRL."
     ]
    },
    {
     "h2": "Hébergement",
     "p": [
      "Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com).",
      "La messagerie qui reçoit les demandes de devis est hébergée par Hostinger."
     ]
    },
    {
     "h2": "Propriété intellectuelle",
     "p": [
      "L'ensemble du site — textes, mise en page, logo, marque Apollon Construction — est la propriété d'Apollon Group SRL.",
      "Les photographies publiées sont celles de nos propres chantiers, prises par notre équipe. Elles ne sont pas issues de banques d'images.",
      "Toute reproduction, totale ou partielle, sans accord écrit préalable est interdite."
     ]
    },
    {
     "h2": "Valeur des informations publiées",
     "p": [
      "Les descriptions de services, délais, taux de TVA et montants de primes sont donnés à titre indicatif. Les aides régionales et les taux applicables évoluent et dépendent de votre Région, de votre situation et de l'âge du logement.",
      "Seul un devis daté et signé engage Apollon Group SRL sur un prix, un périmètre de travaux et un délai."
     ]
    },
    {
     "h2": "Liens vers d'autres sites",
     "p": [
      "Ce site renvoie vers des sites tiers (réseaux sociaux, portails régionaux de primes, fiche d'avis Google). Nous n'avons aucun contrôle sur leur contenu et n'en assumons pas la responsabilité."
     ]
    },
    {
     "h2": "Droit applicable et litiges",
     "p": [
      "Le présent site et nos prestations sont régis par le droit belge.",
      "En cas de litige, une solution amiable sera recherchée en priorité : écrivez-nous à info@apollonconstruction.be.",
      "À défaut d'accord, un consommateur peut saisir le Service de Médiation pour le Consommateur, boulevard du Roi Albert II 8 boîte 1, 1000 Bruxelles (consumerombudsman.be). À défaut, les tribunaux belges compétents pour le siège de la société sont seuls compétents."
     ]
    }
   ]
  },
  "privacy": {
   "slug": "confidentialite",
   "seoTitle": "Politique de confidentialité (RGPD) | Apollon Construction",
   "seoDesc": "Quelles données Apollon Construction collecte via le formulaire de devis, pourquoi, combien de temps on les garde et comment exercer vos droits RGPD.",
   "kicker": "Vie privée & RGPD",
   "title": "Politique de confidentialité",
   "intro": "Nous ne collectons que ce qui sert à vous répondre. Pas de revente, pas de profilage, pas de cookie publicitaire avant votre accord.",
   "updatedLabel": "Dernière mise à jour",
   "sections": [
    {
     "h2": "Responsable du traitement",
     "p": [
      "Apollon Group SRL (Apollon Construction), Oudesmidsestraat 20, 1700 Dilbeek, Belgique — BE 1025.392.245.",
      "Pour toute question relative à vos données : info@apollonconstruction.be."
     ]
    },
    {
     "h2": "Données que nous collectons",
     "p": [
      "Quand vous remplissez le formulaire de devis : votre nom, votre numéro de téléphone, votre adresse e-mail, votre profil (particulier, architecte, agent immobilier…), le service concerné et le message que vous rédigez.",
      "Automatiquement, avec l'envoi du formulaire : la page depuis laquelle vous l'avez envoyé, le site qui vous a amené ici, les identifiants de campagne publicitaire éventuels (gclid, utm) et votre adresse IP.",
      "Nous ne demandons jamais de données sensibles. Le formulaire ne crée aucun compte et n'exige aucun mot de passe."
     ]
    },
    {
     "h2": "Pourquoi, et sur quelle base légale",
     "p": [
      "Vous répondre, organiser la visite et établir le devis : mesures précontractuelles prises à votre demande (art. 6.1.b du RGPD).",
      "L'adresse IP et la limitation du nombre d'envois : protéger le formulaire contre les envois automatisés — notre intérêt légitime (art. 6.1.f).",
      "Les identifiants de campagne et la mesure d'audience publicitaire : uniquement avec votre consentement (art. 6.1.a), que vous pouvez retirer à tout moment."
     ]
    },
    {
     "h2": "Qui reçoit vos données",
     "p": [
      "Votre demande arrive par e-mail dans la boîte info@apollonconstruction.be, hébergée par Hostinger. Elle est lue par l'équipe d'Apollon Construction, et par personne d'autre.",
      "Le site est hébergé par Vercel Inc. (États-Unis), qui traite les données techniques nécessaires à l'affichage des pages dans le cadre des clauses contractuelles types de la Commission européenne.",
      "Si vous avez accepté la mesure d'audience, Google Ireland Limited reçoit des données de mesure publicitaire.",
      "Nous ne vendons, ne louons et n'échangeons aucune donnée."
     ]
    },
    {
     "h2": "Combien de temps nous les gardons",
     "p": [
      "Demande sans suite : 12 mois, puis suppression.",
      "Devis accepté et chantier réalisé : les pièces du dossier sont conservées 7 ans, conformément à l'obligation comptable belge."
     ]
    },
    {
     "h2": "Cookies et mesure d'audience",
     "p": [
      "Le site ne dépose aucun cookie publicitaire tant que vous n'avez pas répondu au bandeau de consentement.",
      "Nous comptons les visites du site avec Vercel Web Analytics, sans cookie : page vue, site de provenance, pays et ville approximatifs, type d'appareil et navigateur. Ces chiffres servent uniquement à des statistiques globales ; les visiteurs sont distingués par un code technique supprimé après 24 heures. Base légale : notre intérêt légitime (art. 6.1.f).",
      "Avant votre réponse, les balises fonctionnent en mode « refusé » (Consent Mode v2 de Google) : aucune donnée identifiante n'est stockée.",
      "Votre choix est conservé dans la mémoire locale de votre navigateur, sur votre appareil. Pour le modifier, videz les données du site dans votre navigateur.",
      "Si aucun identifiant de mesure n'est configuré, aucune balise n'est chargée du tout."
     ]
    },
    {
     "h2": "Vos droits",
     "p": [
      "Vous pouvez demander l'accès à vos données, leur rectification, leur effacement, la limitation du traitement, vous opposer à celui-ci, et recevoir vos données dans un format portable.",
      "Écrivez à info@apollonconstruction.be : nous répondons dans un délai d'un mois.",
      "Si notre réponse ne vous satisfait pas, vous pouvez introduire une réclamation auprès de l'Autorité de protection des données, rue de la Presse 35, 1000 Bruxelles (autoriteprotectiondonnees.be)."
     ]
    }
   ]
  }
 },
 "nl": {
  "mentions": {
   "slug": "mentions-legales",
   "seoTitle": "Juridische vermeldingen | Apollon Construction",
   "seoDesc": "Juridische vermeldingen van Apollon Construction (Apollon Group BV): uitgever, maatschappelijke zetel, ondernemingsnummer, hosting en toepasselijk recht.",
   "kicker": "Juridische informatie",
   "title": "Juridische vermeldingen",
   "intro": "Wie deze website uitgeeft, wie ze host, en waartoe de informatie erop u verbindt.",
   "updatedLabel": "Laatst bijgewerkt",
   "sections": [
    {
     "h2": "Uitgever van de website",
     "p": [
      "Apollon Group BV, handelend onder de handelsnaam Apollon Construction.",
      "Maatschappelijke zetel: Oudesmidsestraat 20, 1700 Dilbeek, België.",
      "Ondernemingsnummer (KBO) en btw: BE 1025.392.245.",
      "Telefoon: 0499 89 60 86 (FR · NL · EN). E-mail: info@apollonconstruction.be.",
      "Verantwoordelijke uitgever: de directie van Apollon Group BV."
     ]
    },
    {
     "h2": "Hosting",
     "p": [
      "De website wordt gehost door Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, Verenigde Staten (vercel.com).",
      "De mailbox die de offerteaanvragen ontvangt, wordt gehost door Hostinger."
     ]
    },
    {
     "h2": "Intellectuele eigendom",
     "p": [
      "De volledige website — teksten, vormgeving, logo, merk Apollon Construction — is eigendom van Apollon Group BV.",
      "De gepubliceerde foto's tonen onze eigen werven en zijn door ons team gemaakt. Ze komen niet uit beeldbanken.",
      "Elke gehele of gedeeltelijke reproductie zonder voorafgaand schriftelijk akkoord is verboden."
     ]
    },
    {
     "h2": "Waarde van de gepubliceerde informatie",
     "p": [
      "Beschrijvingen van diensten, termijnen, btw-tarieven en premiebedragen zijn indicatief. Regionale steun en tarieven wijzigen en hangen af van uw Gewest, uw situatie en de ouderdom van de woning.",
      "Alleen een gedateerde en ondertekende offerte verbindt Apollon Group BV tot een prijs, een omvang van de werken en een termijn."
     ]
    },
    {
     "h2": "Links naar andere websites",
     "p": [
      "Deze website verwijst naar websites van derden (sociale media, regionale premieportalen, Google-recensies). Wij hebben geen controle over hun inhoud en dragen daarvoor geen verantwoordelijkheid."
     ]
    },
    {
     "h2": "Toepasselijk recht en geschillen",
     "p": [
      "Deze website en onze diensten vallen onder het Belgisch recht.",
      "Bij een geschil zoeken we eerst een minnelijke oplossing: schrijf ons op info@apollonconstruction.be.",
      "Komt er geen akkoord, dan kan een consument terecht bij de Consumentenombudsdienst, Koning Albert II-laan 8 bus 1, 1000 Brussel (consumentenombudsdienst.be). Zo niet zijn uitsluitend de Belgische rechtbanken van de maatschappelijke zetel bevoegd."
     ]
    }
   ]
  },
  "privacy": {
   "slug": "confidentialite",
   "seoTitle": "Privacybeleid (AVG) | Apollon Construction",
   "seoDesc": "Welke gegevens Apollon Construction via het offerteformulier verzamelt, waarom, hoelang ze bewaard worden en hoe u uw AVG-rechten uitoefent.",
   "kicker": "Privacy & AVG",
   "title": "Privacybeleid",
   "intro": "We verzamelen alleen wat nodig is om u te antwoorden. Geen doorverkoop, geen profilering, geen advertentiecookie zonder uw akkoord.",
   "updatedLabel": "Laatst bijgewerkt",
   "sections": [
    {
     "h2": "Verwerkingsverantwoordelijke",
     "p": [
      "Apollon Group BV (Apollon Construction), Oudesmidsestraat 20, 1700 Dilbeek, België — BE 1025.392.245.",
      "Voor elke vraag over uw gegevens: info@apollonconstruction.be."
     ]
    },
    {
     "h2": "Welke gegevens we verzamelen",
     "p": [
      "Wanneer u het offerteformulier invult: uw naam, telefoonnummer, e-mailadres, uw profiel (particulier, architect, vastgoedmakelaar…), de betrokken dienst en het bericht dat u schrijft.",
      "Automatisch, bij het versturen: de pagina vanwaar u verstuurde, de website die u hierheen bracht, eventuele campagne-identificatoren (gclid, utm) en uw IP-adres.",
      "We vragen nooit gevoelige gegevens. Het formulier maakt geen account aan en vereist geen wachtwoord."
     ]
    },
    {
     "h2": "Waarom, en op welke rechtsgrond",
     "p": [
      "U antwoorden, het plaatsbezoek regelen en de offerte opstellen: precontractuele maatregelen op uw verzoek (art. 6.1.b AVG).",
      "Het IP-adres en de beperking van het aantal verzendingen: het formulier beschermen tegen geautomatiseerde verzendingen — ons gerechtvaardigd belang (art. 6.1.f).",
      "Campagne-identificatoren en advertentiemeting: uitsluitend met uw toestemming (art. 6.1.a), die u op elk moment kunt intrekken."
     ]
    },
    {
     "h2": "Wie uw gegevens ontvangt",
     "p": [
      "Uw aanvraag komt per e-mail toe in de mailbox info@apollonconstruction.be, gehost door Hostinger. Ze wordt gelezen door het team van Apollon Construction, en door niemand anders.",
      "De website wordt gehost door Vercel Inc. (Verenigde Staten), dat de technische gegevens voor het tonen van de pagina's verwerkt onder de modelcontractbepalingen van de Europese Commissie.",
      "Als u de advertentiemeting aanvaardde, ontvangt Google Ireland Limited meetgegevens.",
      "We verkopen, verhuren of ruilen geen enkel gegeven."
     ]
    },
    {
     "h2": "Hoelang we ze bewaren",
     "p": [
      "Aanvraag zonder gevolg: 12 maanden, daarna verwijderd.",
      "Aanvaarde offerte en uitgevoerde werf: de dossierstukken worden 7 jaar bewaard, conform de Belgische boekhoudplicht."
     ]
    },
    {
     "h2": "Cookies en meting",
     "p": [
      "De website plaatst geen enkele advertentiecookie zolang u de toestemmingsbanner niet beantwoord hebt.",
      "Wij tellen de bezoeken aan de website met Vercel Web Analytics, zonder cookies: bekeken pagina, herkomst, land en stad bij benadering, type toestel en browser. Deze cijfers dienen enkel voor algemene statistieken; bezoekers worden onderscheiden met een technische code die na 24 uur wordt verwijderd. Rechtsgrond: ons gerechtvaardigd belang (art. 6.1.f).",
      "Vóór uw antwoord draaien de tags in modus « geweigerd » (Consent Mode v2 van Google): er wordt geen identificerend gegeven opgeslagen.",
      "Uw keuze wordt bewaard in de lokale opslag van uw browser, op uw toestel. Wis de sitegegevens in uw browser om ze te wijzigen.",
      "Is er geen meet-identificator ingesteld, dan wordt er helemaal geen tag geladen."
     ]
    },
    {
     "h2": "Uw rechten",
     "p": [
      "U kunt inzage vragen in uw gegevens, verbetering, wissing, beperking van de verwerking, bezwaar maken, en uw gegevens in een overdraagbaar formaat ontvangen.",
      "Schrijf naar info@apollonconstruction.be: wij antwoorden binnen een maand.",
      "Bent u niet tevreden met ons antwoord, dan kunt u klacht indienen bij de Gegevensbeschermingsautoriteit, Drukpersstraat 35, 1000 Brussel (gegevensbeschermingsautoriteit.be)."
     ]
    }
   ]
  }
 },
 "en": {
  "mentions": {
   "slug": "mentions-legales",
   "seoTitle": "Legal notice | Apollon Construction",
   "seoDesc": "Legal notice for Apollon Construction (Apollon Group SRL): publisher, registered office, company number, hosting, intellectual property and applicable law.",
   "kicker": "Legal information",
   "title": "Legal notice",
   "intro": "Who publishes this site, who hosts it, and what the information on it commits you to.",
   "updatedLabel": "Last updated",
   "sections": [
    {
     "h2": "Site publisher",
     "p": [
      "Apollon Group SRL, trading as Apollon Construction.",
      "Registered office: Oudesmidsestraat 20, 1700 Dilbeek, Belgium.",
      "Company number (CBE) and VAT: BE 1025.392.245.",
      "Phone: 0499 89 60 86 (FR · NL · EN). E-mail: info@apollonconstruction.be.",
      "Responsible for publication: the management of Apollon Group SRL."
     ]
    },
    {
     "h2": "Hosting",
     "p": [
      "The site is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States (vercel.com).",
      "The mailbox receiving quote requests is hosted by Hostinger."
     ]
    },
    {
     "h2": "Intellectual property",
     "p": [
      "The entire site — text, layout, logo, the Apollon Construction brand — is the property of Apollon Group SRL.",
      "The photographs published show our own projects and were taken by our team. They are not stock images.",
      "Any reproduction, in whole or in part, without prior written agreement is prohibited."
     ]
    },
    {
     "h2": "Status of the information published",
     "p": [
      "Service descriptions, lead times, VAT rates and grant amounts are indicative. Regional support and applicable rates change and depend on your Region, your situation and the age of the property.",
      "Only a dated and signed quote commits Apollon Group SRL to a price, a scope of works and a deadline."
     ]
    },
    {
     "h2": "Links to other sites",
     "p": [
      "This site links to third-party sites (social networks, regional grant portals, Google reviews). We have no control over their content and accept no responsibility for it."
     ]
    },
    {
     "h2": "Applicable law and disputes",
     "p": [
      "This site and our services are governed by Belgian law.",
      "In the event of a dispute, an amicable solution will be sought first: write to us at info@apollonconstruction.be.",
      "Failing agreement, a consumer may refer the matter to the Consumer Mediation Service, boulevard du Roi Albert II 8 box 1, 1000 Brussels (consumerombudsman.be). Otherwise, only the Belgian courts with jurisdiction over the company's registered office are competent."
     ]
    }
   ]
  },
  "privacy": {
   "slug": "confidentialite",
   "seoTitle": "Privacy policy (GDPR) | Apollon Construction",
   "seoDesc": "What data Apollon Construction collects through the quote form, why, how long it is kept and how to exercise your GDPR rights.",
   "kicker": "Privacy & GDPR",
   "title": "Privacy policy",
   "intro": "We collect only what is needed to reply to you. No resale, no profiling, no advertising cookie before you agree.",
   "updatedLabel": "Last updated",
   "sections": [
    {
     "h2": "Data controller",
     "p": [
      "Apollon Group SRL (Apollon Construction), Oudesmidsestraat 20, 1700 Dilbeek, Belgium — BE 1025.392.245.",
      "For any question about your data: info@apollonconstruction.be."
     ]
    },
    {
     "h2": "What we collect",
     "p": [
      "When you fill in the quote form: your name, phone number, e-mail address, your profile (homeowner, architect, estate agent…), the service concerned and the message you write.",
      "Automatically, when the form is sent: the page you sent it from, the site that brought you here, any advertising campaign identifiers (gclid, utm) and your IP address.",
      "We never ask for sensitive data. The form creates no account and requires no password."
     ]
    },
    {
     "h2": "Why, and on what legal basis",
     "p": [
      "To reply, arrange the site visit and draw up the quote: pre-contractual steps taken at your request (art. 6.1.b GDPR).",
      "The IP address and the limit on the number of submissions: protecting the form against automated submissions — our legitimate interest (art. 6.1.f).",
      "Campaign identifiers and advertising measurement: only with your consent (art. 6.1.a), which you may withdraw at any time."
     ]
    },
    {
     "h2": "Who receives your data",
     "p": [
      "Your request arrives by e-mail in the info@apollonconstruction.be mailbox, hosted by Hostinger. It is read by the Apollon Construction team, and by no one else.",
      "The site is hosted by Vercel Inc. (United States), which processes the technical data needed to serve the pages under the European Commission's standard contractual clauses.",
      "If you accepted measurement, Google Ireland Limited receives advertising measurement data.",
      "We do not sell, rent or exchange any data."
     ]
    },
    {
     "h2": "How long we keep it",
     "p": [
      "Request with no follow-up: 12 months, then deleted.",
      "Accepted quote and completed project: the file is kept for 7 years, in line with Belgian accounting obligations."
     ]
    },
    {
     "h2": "Cookies and measurement",
     "p": [
      "The site sets no advertising cookie until you have answered the consent banner.",
      "We count visits to the site with Vercel Web Analytics, without cookies: page viewed, referring site, approximate country and city, device type and browser. These figures are used only for overall statistics; visitors are told apart by a technical code deleted after 24 hours. Legal basis: our legitimate interest (Art. 6.1.f).",
      "Before you answer, the tags run in « denied » mode (Google Consent Mode v2): no identifying data is stored.",
      "Your choice is kept in your browser's local storage, on your device. To change it, clear the site data in your browser.",
      "If no measurement identifier is configured, no tag is loaded at all."
     ]
    },
    {
     "h2": "Your rights",
     "p": [
      "You may request access to your data, its correction, its erasure, restriction of processing, object to processing, and receive your data in a portable format.",
      "Write to info@apollonconstruction.be: we reply within one month.",
      "If our answer does not satisfy you, you may lodge a complaint with the Data Protection Authority, rue de la Presse 35, 1000 Brussels (dataprotectionauthority.be)."
     ]
    }
   ]
  }
 }
};

export function localizeService(s, lang, i) {
  const pick = (v) => (v && typeof v === "object" && !Array.isArray(v) && lang in v ? v[lang] : v);
  return {
    id: s.id, img: s.img, primes: s.primes, focus: s.focus, related: s.related,
    num: String((i ?? 0) + 1).padStart(2, "0"),
    name: s.name[lang], tag: s.tag[lang], intro: s.intro[lang],
    seoTitle: s.seoTitle[lang], seoDesc: s.seoDesc[lang], h1: s.h1[lang], badges: s.badges[lang],
    includesTitle: s.includesTitle[lang],
    includes: s.includes[lang].map((text, k) => ({ n: String(k + 1).padStart(2, "0"), text })),
    body: s.body[lang], process: s.process[lang], faq: s.faq[lang], caseStudy: s.caseStudy[lang],
    formOptions: s.formOptions[lang], ctaTitle: s.ctaTitle[lang], ctaText: s.ctaText[lang],
    gallery: s.gallery.map((img) => ({ img }))
  };
}

const PLACES = { "Bruxelles": { fr: "Bruxelles", nl: "Brussel", en: "Brussels" }, "Brabant flamand": { fr: "Brabant flamand", nl: "Vlaams-Brabant", en: "Flemish Brabant" }, "Brabant wallon": { fr: "Brabant wallon", nl: "Waals-Brabant", en: "Walloon Brabant" } };
export function localizeProject(p, lang, i) {
  const s = SERVICES.find((x) => x.id === p.cat);
  return { img: p.img, cat: p.cat, catName: s ? s.name[lang] : "", title: p.title[lang], place: (PLACES[p.place] || {})[lang] || p.place, num: String((i ?? 0) + 1).padStart(2, "0") };
}

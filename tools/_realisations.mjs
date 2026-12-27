// Avant / après par chantier : blocs de la page Réalisations et des pages de service.
// Importé par tools/compose-data.mjs, qui écrit BA_UI, BA_GROUPS et BA_SERVICE dans lib/site-data.js.
// Photos : public/uploads/realisations/ (curseurs déjà recadrés au format indiqué par `ratio`).
const tri = (fr, nl, en) => ({ fr, nl, en });
const RE = (n) => `/uploads/realisations/${n}.jpg`;
const UP = (n) => `/uploads/${n}.jpg`;

// Curseur : `during` = étiquette « Pendant » à gauche au lieu de « Avant » ; tagB / tagA = étiquettes sur mesure.
const sl = (id, before, after, view, opt = {}) => ({ id, before, after, view, ...opt });
const ph = (img, cap) => ({ img: RE(img), cap });
// Photo fixe à la place d'un curseur : la grande photo d'un chantier sans paire avant/après.
const st = (id, img, view, opt = {}) => ({ id, img, view, ...opt });
// Vidéo d'une bande `media` : <nom>.mp4 et son image de couverture <nom>-poster.jpg, sans son.
const VD = (n) => `/uploads/realisations/${n}.mp4`;
const vd = (name, cap) => ({ video: VD(name), poster: RE(name + "-poster"), cap });
// Vidéo à la place d'un curseur : mise en avant, à la taille des curseurs.
const vm = (id, video, poster, view, opt = {}) => ({ id, video, poster, view, ...opt });

export const BA_UI = {
  fr: { photos: "Le chantier en photos", photosVideo: "Le chantier en photos et en vidéo", during: "Pendant", all: "Voir toutes les réalisations" },
  nl: { photos: "De werf in beeld", photosVideo: "De werf in foto's en video", during: "Tijdens", all: "Bekijk alle realisaties" },
  en: { photos: "The job in pictures", photosVideo: "The job in pictures and on video", during: "During", all: "See all projects" }
};

// ---------------------------------------------------------------- escalier, Zaventem
const S_ESC = [
  sl("hall", RE("esc-hall-avant"), RE("esc-hall-apres"), tri("Le hall et l'escalier", "De hal en de trap", "The hall and the staircase")),
  sl("depart", RE("esc-depart-avant"), RE("esc-depart-apres"), tri("Les premières marches", "De eerste treden", "The first steps"))
];
const G_ESCALIER = {
  id: "escalier-zaventem",
  title: tri("Hall et escalier remis à neuf, sur deux niveaux", "Hal en trap vernieuwd, over twee verdiepingen", "Hall and staircase renewed, over two storeys"),
  place: tri("Maison à Zaventem", "Woning in Zaventem", "House in Zaventem"),
  text: tri(
    "Un hall ouvert sur deux niveaux, où tout a été repris : murs refaits depuis un échafaudage monté dans la cage d'escalier, nouveau sol, suspension en cascade au-dessus de l'entrée. L'escalier tournant, dont le vernis sombre s'écaillait dès les premières marches, a été poncé à blanc puis remis en teinte bois naturel ; contremarches, limons, rampe et balustres sont passés en noir mat.",
    "Een hal die over twee verdiepingen open is en waar alles is aangepakt: muren vernieuwd vanop een stelling in het trappenhuis, een nieuwe vloer en een trapsgewijze hanglamp boven de inkom. De houten draaitrap, waarvan de donkere vernis al vanaf de eerste treden afbladderde, is kaal geschuurd en opnieuw afgewerkt in een natuurlijke houttint; stootborden, trapbomen, leuning en spijlen kregen een matzwarte afwerking.",
    "A hall open over two storeys, where everything was redone: walls renewed from a scaffold set up in the stairwell, new flooring and a cascading pendant light above the entrance. The winding timber staircase, whose dark varnish was flaking from the very first steps, was sanded back to bare wood and refinished in a natural wood tone; risers, strings, handrail and balusters were painted matt black."
  ),
  ratio: "4/5",
  sliders: S_ESC,
  photos: [
    ph("esc-t-poteau", tri("Avant : vernis écaillé", "Voor: afgebladderde vernis", "Before: flaking varnish")),
    ph("esc-t-echafaudage", tri("Pendant : échafaudage pour les murs", "Tijdens: stelling voor de muren", "During: scaffold for the walls")),
    ph("esc-t-poncage", tri("Marches poncées à blanc", "Treden kaal geschuurd", "Treads sanded to bare wood")),
    ph("esc-t-limon", tri("Première marche et nouveau sol", "Eerste trede en nieuwe vloer", "First step and new floor")),
    ph("esc-t-palier", tri("Depuis le palier : rampe et suspension", "Vanop de overloop: leuning en hanglamp", "From the landing: handrail and pendant light")),
    ph("esc-t-porte", tri("Le hall vu depuis la porte d'entrée", "De hal gezien vanaf de voordeur", "The hall seen from the front door"))
  ]
};

// ---------------------------------------------------------------- appartement rénové de A à Z
const AZ = {
  sdb: sl("sdb", RE("az-sdb-avant"), RE("az-sdb-apres"), tri("Salle de bain", "Badkamer", "Bathroom")),
  cuisine: sl("cuisine", RE("az-cuisine-avant"), RE("az-cuisine-apres"), tri("Cuisine", "Keuken", "Kitchen")),
  couloir: sl("couloir", RE("az-couloir-pendant"), RE("az-couloir-apres"), tri("Couloir", "Gang", "Hallway"), { during: true }),
  salon: sl("salon", RE("az-salon-pendant"), RE("az-salon-apres"), tri("Salon", "Woonkamer", "Living room"), { during: true })
};
const AZ_TITLE = tri("Appartement rénové de A à Z", "Appartement gerenoveerd van A tot Z", "Apartment renovated from A to Z");
const AZ_PLACE = tri("Bruxelles", "Brussel", "Brussels");
const G_AZ = {
  id: "appartement-a-z",
  title: AZ_TITLE,
  place: AZ_PLACE,
  text: tri(
    "Cuisine équipée, salle de bain avec douche à la place de l'ancienne baignoire, carrelage grand format dans le couloir, sol stratifié dans le salon et les chambres, et peinture de tout l'appartement.",
    "Ingerichte keuken, badkamer met douche in plaats van het oude bad, grootformaattegels in de gang, laminaat in de woonkamer en de slaapkamers, en schilderwerk in het hele appartement.",
    "Fitted kitchen, bathroom with a shower replacing the old bathtub, large-format tiles in the hallway, laminate flooring in the living room and bedrooms, and the whole apartment repainted."
  ),
  ratio: "8/7",
  sliders: [AZ.sdb, AZ.cuisine, AZ.couloir, AZ.salon],
  photos: [
    ph("az-t-sdb-carrelage", tri("Salle de bain : carrelage posé", "Badkamer: tegels geplaatst", "Bathroom: tiles laid")),
    ph("az-t-cuisine-nu", tri("Cuisine : mise à nu", "Keuken: gestript", "Kitchen: stripped out")),
    ph("az-t-cuisine-fenetre", tri("Cuisine : côté fenêtre", "Keuken: raamzijde", "Kitchen: window side")),
    ph("az-t-couloir-dalles", tri("Couloir : premières dalles", "Gang: de eerste tegels", "Hallway: first tiles down")),
    ph("az-t-couloir-peinture", tri("Couloir : peinture en cours", "Gang: schilderwerk bezig", "Hallway: painting in progress")),
    ph("az-t-entree", tri("Entrée : deux teintes", "Inkom: twee tinten", "Entrance: two tones"))
  ]
};

// ---------------------------------------------------------------- sous les toits, Molenbeek
const MB_PLACE = tri("Molenbeek-Saint-Jean", "Sint-Jans-Molenbeek", "Molenbeek-Saint-Jean");
const MB = {
  sejour: sl("sejour", RE("mb-sejour-pendant"), RE("mb-sejour-apres"), tri("Séjour sous les toits", "Woonkamer onder het dak", "Living room under the roof"), { during: true }),
  chambre: sl("chambre", RE("mb-chambre-pendant"), RE("mb-chambre-apres"), tri("Chambre et dressing", "Slaapkamer en kleerkast", "Bedroom and wardrobe"), { during: true }),
  combles: sl("combles", RE("mb-combles-pendant"), RE("mb-combles-apres"), tri("Combles de rangement", "Bergzolder", "Storage loft"),
    { tagB: tri("Isolation", "Isolatie", "Insulation"), tagA: tri("Plaques et plancher", "Platen en vloer", "Boards and floor") })
};
const MB_CAP = {
  sejourVide: tri("Séjour terminé, encore vide", "Woonkamer klaar, nog leeg", "Living room finished, still empty"),
  chambreMeublee: tri("Chambre meublée : le dressing", "Slaapkamer ingericht: de kleerkast", "Bedroom furnished: the wardrobe"),
  hallEchelle: tri("Hall : l'échelle vers les combles", "Hal: de ladder naar de zolder", "Hall: the ladder to the loft")
};
const G_MOLENBEEK = {
  id: "sous-les-toits-molenbeek",
  title: tri("Sous les toits : séjour, chambre et combles de rangement", "Onder het dak: woonkamer, slaapkamer en bergzolder", "Under the roof: living room, bedroom and storage loft"),
  place: MB_PLACE,
  text: tri(
    "Séjour sous la pente : plancher refait sur lambourdes, pente et muret replaqués, sol neuf et peinture. Chambre : plafond isolé et refermé avec spots encastrés, murs et sol refaits, dressing sur toute la longueur du mur. Au-dessus, les combles ont été isolés, plaqués et équipés d'un plancher pour servir de rangement, avec une échelle escamotable dans le hall.",
    "Woonkamer onder de dakhelling: vloer vernieuwd op balkjes, schuine wand en kniemuur opnieuw bekleed, nieuwe vloer en schilderwerk. Slaapkamer: plafond geïsoleerd en dichtgemaakt met inbouwspots, muren en vloer vernieuwd, kleerkast over de volledige lengte van de muur. Daarboven is de zolder geïsoleerd, met platen afgewerkt en van een vloer voorzien om als berging te dienen, met een vlizotrap in de hal.",
    "Living room under the slope: floor rebuilt on battens, sloping wall and knee wall re-boarded, new flooring and paint. Bedroom: ceiling insulated and closed up with recessed spotlights, walls and floor redone, wardrobe along the full length of the wall. Above, the loft was insulated, boarded and given a floor to serve as storage, with a fold-away ladder in the hall."
  ),
  ratio: "1/1",
  thumbRatio: "6/5",
  sliders: [MB.sejour, MB.chambre, MB.combles],
  photos: [
    ph("mb-t-sejour-vide", MB_CAP.sejourVide),
    ph("mb-t-chambre-plafond", tri("Chambre : plafond ouvert et isolé", "Slaapkamer: plafond open en geïsoleerd", "Bedroom: ceiling opened up and insulated")),
    ph("mb-t-chambre-meublee", MB_CAP.chambreMeublee),
    ph("mb-t-hall-echelle", MB_CAP.hallEchelle)
  ]
};

// ---------------------------------------------------------------- électricité, Zaventem et Etterbeek
const G_ELEC = {
  id: "tableaux-electriques",
  title: tri("Électricité : quatre tableaux refaits, dans deux maisons", "Elektriciteit: vier verdeelborden vernieuwd, in twee woningen", "Electrics: four consumer units replaced, in two houses"),
  place: tri("Zaventem et Etterbeek", "Zaventem en Etterbeek", "Zaventem and Etterbeek"),
  text: tri(
    "À Zaventem, les deux anciens tableaux posés côte à côte laissent place à deux tableaux neufs, l'un de quatre rangées, l'autre de trois, où chaque circuit est repéré. À Etterbeek, dans une autre maison, deux tableaux sont refaits : le tableau principal, où des disjoncteurs compacts tiennent en deux rangées dans leur caisson, et le tableau du haut, qui regroupe les circuits d'une partie de la maison.",
    "In Zaventem maken de twee oude verdeelborden die naast elkaar hingen plaats voor twee nieuwe borden, één van vier rijen en één van drie, waarop elke kring gemarkeerd is. In Etterbeek, in een andere woning, zijn twee borden vernieuwd: het hoofdbord, waar compacte automaten in twee rijen in hun kast passen, en het bord op de verdieping, dat de kringen van een deel van de woning groepeert.",
    "In Zaventem, the two old boards that hung side by side give way to two new consumer units, one with four rows and one with three, with every circuit labelled. In Etterbeek, in another house, two boards were replaced: the main board, where compact breakers fit in two rows inside their casing, and the upstairs board, which groups the circuits for part of the house."
  ),
  ratio: "4/5",
  thumbRatio: "4/5",
  // Zaventem : curseur large (les deux tableaux), à la même hauteur que le curseur 4/5 d'Etterbeek à côté.
  sliders: [
    sl("zaventem", RE("el-zav2-avant"), RE("el-zav2-apres"),
      tri("Zaventem : les deux anciens tableaux, puis les deux nouveaux (deux photos réunies)", "Zaventem: de twee oude borden, daarna de twee nieuwe (twee foto's samengevoegd)", "Zaventem: the two old boards, then the two new ones (two photos joined)"),
      { ratio: "1500/918", span: 8 }),
    sl("etterbeek", RE("el-ett-avant"), RE("el-ett-apres"), tri("Etterbeek : tableau principal", "Etterbeek: hoofdbord", "Etterbeek: main board"), { span: 4 })
  ],
  photos: [
    ph("el-t-zav-quatre", tri("Zaventem : le tableau de quatre rangées", "Zaventem: het bord met vier rijen", "Zaventem: the four-row unit")),
    ph("el-t-zav-second", tri("Zaventem : le second tableau, trois rangées", "Zaventem: het tweede bord, drie rijen", "Zaventem: the second unit, three rows")),
    ph("el-t-zav-cablage", tri("Zaventem : le câblage, capot retiré", "Zaventem: de bedrading, zonder afdekkap", "Zaventem: the wiring, cover removed")),
    ph("el-t-ett-cablage", tri("Etterbeek : le câblage du tableau principal", "Etterbeek: de bedrading van het hoofdbord", "Etterbeek: wiring of the main board")),
    ph("el-t-haut-avant", tri("Etterbeek, tableau du haut : avant", "Etterbeek, bord op de verdieping: voor", "Etterbeek, upstairs board: before")),
    ph("el-t-haut-nouveau", tri("Etterbeek, tableau du haut : le nouveau, en cours de pose", "Etterbeek, bord op de verdieping: het nieuwe, in opbouw", "Etterbeek, upstairs board: the new one, being fitted"))
  ]
};

// ---------------------------------------------------------------- cuisine de Zaventem (bloc déjà en ligne)
const G_CUISINE_ZAV = {
  id: "cuisine-zaventem",
  title: tri("Cuisine — plafond, éclairage et peinture", "Keuken — plafond, verlichting en schilderwerk", "Kitchen — ceiling, lighting and painting"),
  place: tri("Maison à Zaventem", "Woning in Zaventem", "House in Zaventem"),
  text: tri(
    "Nouveau plafond avec caisson lumineux intégré, spots encastrés, corniches, climatisation encastrée et mise en peinture complète des murs. Mobilier et plans de travail protégés du premier au dernier jour.",
    "Nieuw plafond met geïntegreerde lichtkoof, inbouwspots, sierlijsten, ingebouwde airco en volledig schilderwerk van de muren. Meubels en werkbladen beschermd van de eerste tot de laatste dag.",
    "New ceiling with integrated light box, recessed spots, cornices, built-in air conditioning and full repainting of the walls. Units and worktops protected from the first day to the last."
  ),
  ratio: "4/3",
  sliders: [
    sl("fenetre", UP("avant3"), UP("apres1"), tri("Vue vers la fenêtre", "Zicht naar het raam", "View towards the window")),
    sl("fond", UP("avant2"), UP("apres2"), tri("Vue vers le mur de fond", "Zicht naar de achterwand", "View towards the back wall")),
    sl("porte", UP("avant4"), UP("apres3"), tri("Vue depuis la porte", "Zicht vanaf de deur", "View from the door"))
  ],
  photos: []
};

// ---------------------------------------------------------------- salle de bain recomposée
// La photo d'avant est petite (491 px de large à l'origine) : curseurs sur 4 colonnes, pas plus grands.
const G_SDB_COMPO = {
  id: "salle-de-bain-recomposee",
  title: tri("Salle de bain entièrement recomposée", "Badkamer volledig heringericht", "Bathroom completely rearranged"),
  text: tri(
    "La douche d'angle à rideau et le lave-linge coincé entre la douche et le lavabo ont laissé place à une autre disposition : une douche en niche, carrelée de carreaux sombres posés à la verticale et fermée par une porte coulissante à cadre doré, un meuble-vasque en bois avec miroir et appliques, un nouveau sol, et une niche séparée pour le lave-linge, raccordements prêts.",
    "De hoekdouche met gordijn en de wasmachine tussen douche en wastafel hebben plaatsgemaakt voor een andere indeling: een douche in een nis, betegeld met donkere, verticaal geplaatste tegels en afgesloten met een schuifdeur met goudkleurig kader, een houten wastafelmeubel met spiegel en wandlampen, een nieuwe vloer en een aparte nis voor de wasmachine, met de aansluitingen klaar.",
    "The corner shower with its curtain and the washing machine squeezed between shower and basin have given way to a new layout: a shower set in a niche, tiled with dark tiles laid vertically and closed by a sliding door with a gold-finish frame, a timber vanity unit with mirror and wall lights, new flooring, and a separate niche for the washing machine with its connections ready."
  ),
  ratio: "4/5",
  thumbRatio: "4/5",
  cols: 3,
  sliders: [
    sl("avant-apres", RE("sdb2-avant"), RE("sdb2-apres"), tri("Avant et après, vus depuis la porte", "Voor en na, gezien vanaf de deur", "Before and after, seen from the door")),
    sl("pendant-apres", RE("sdb2-pendant"), RE("sdb2-apres2"), tri("La douche : carrelage posé, puis terminée", "De douche: tegels geplaatst, daarna afgewerkt", "The shower: tiles laid, then finished"), { during: true })
  ],
  photos: [
    ph("sdb2-t-carrelage", tri("Pendant : carrelage posé, arrivées d'eau en attente", "Tijdens: tegels geplaatst, wateraansluitingen klaar", "During: tiles laid, water feeds waiting")),
    ph("sdb2-t-sol", tri("Pendant : sol préparé, niche du lave-linge", "Tijdens: vloer voorbereid, nis voor de wasmachine", "During: floor prepared, washing-machine niche")),
    ph("sdb2-t-meuble", tri("Meuble-vasque, miroir et applique", "Wastafelmeubel, spiegel en wandlamp", "Vanity unit, mirror and wall light")),
    ph("sdb2-t-machine", tri("Niche du lave-linge, raccordements prêts", "Nis voor de wasmachine, aansluitingen klaar", "Washing-machine niche, connections ready"))
  ]
};

// ---------------------------------------------------------------- châssis
// Pas de page de service « châssis » pour l'instant : le bloc est montré sur Réalisations et sur Isolation & façade.
const G_CHASSIS = {
  id: "chassis-imitation-bois",
  title: tri("Châssis remplacés : imitation bois dehors, blanc dedans", "Ramen vervangen: houtlook buiten, wit binnen", "Windows replaced: wood look outside, white inside"),
  text: tri(
    "Dans cette maison en briques, les anciens châssis foncés ont été déposés et remplacés par des châssis neufs, avec volets roulants assortis : imitation bois côté extérieur, blanc côté pièce. La teinte se choisit avec le client.",
    "In deze bakstenen woning zijn de oude donkere ramen uitgebroken en vervangen door nieuwe ramen met bijpassende rolluiken: houtlook aan de buitenkant, wit aan de binnenkant. De kleur wordt samen met de klant gekozen.",
    "In this brick house, the old dark frames were taken out and replaced with new windows and matching roller shutters: wood look on the outside, white on the room side. The colour is chosen with the client."
  ),
  ratio: "4/5",
  thumbRatio: "4/5",
  // Photo de façade large, à la même hauteur que le curseur 4/5 à côté.
  sliders: [
    st("facade", RE("ch-facade"), tri("Côté extérieur : châssis imitation bois et volet assorti", "Buitenkant: ramen in houtlook met bijpassend rolluik", "Outside: wood-look frames and matching shutter"), { ratio: "1500/918", span: 8 }),
    sl("angle", RE("ch-angle-avant"), RE("ch-angle-apres"),
      tri("Dans l'angle de la pièce : les anciens châssis, puis les nouveaux posés", "In de hoek van de kamer: de oude ramen, daarna de nieuwe geplaatst", "In the corner of the room: the old frames, then the new ones fitted"),
      { span: 4, tagA: tri("Posés", "Geplaatst", "Fitted") })
  ],
  photos: [
    ph("ch-t-baie-avant", tri("Avant : l'ancienne baie", "Voor: het oude raam", "Before: the old bay")),
    ph("ch-t-pose", tri("Pendant la pose : un ouvrant mis en place", "Tijdens de plaatsing: een raamvleugel wordt geplaatst", "During fitting: a sash going in")),
    ph("ch-t-baie", tri("La nouvelle baie en trois parties, volet intégré", "Het nieuwe driedelige raam met ingebouwd rolluik", "The new three-part window with built-in shutter")),
    ph("ch-t-simple", tri("Fenêtre simple, côté intérieur", "Enkel raam, binnenzijde", "Single window, room side")),
    ph("ch-t-teinte", tri("Détail : la finition imitation bois", "Detail: de afwerking in houtlook", "Detail: the wood-look finish"))
  ],
  video: {
    src: VD("ch-v-ouverture"), poster: RE("ch-v-ouverture-poster"),
    cap: tri("En vidéo : essai d'ouverture après la pose", "In beeld: het raam getest na plaatsing", "On video: testing the opening after fitting")
  }
};

// Page Réalisations : tous les chantiers, dans cet ordre.
export const BA_GROUPS = [G_ESCALIER, G_SDB_COMPO, G_AZ, G_MOLENBEEK, G_ELEC, G_CHASSIS, G_CUISINE_ZAV];

// ---------------------------------------------------------------- pages de service
const G_AZ_CUISINE = {
  id: "a-z-cuisine",
  title: tri("Appartement rénové de A à Z : la cuisine", "Appartement gerenoveerd van A tot Z: de keuken", "Apartment renovated from A to Z: the kitchen"),
  place: AZ_PLACE,
  ratio: "8/7",
  sliders: [{ ...AZ.cuisine, view: tri("Avant et après : glissez pour comparer", "Voor en na: schuif om te vergelijken", "Before and after: drag to compare") }],
  photos: [
    ph("az-t-cuisine-nu", tri("Mise à nu, avant la pose", "Gestript, voor de plaatsing", "Stripped out, before fitting")),
    ph("az-t-cuisine-fenetre", tri("Côté fenêtre : colonnes et four", "Raamzijde: kolomkasten en oven", "Window side: tall units and oven")),
    ph("az-t-cuisine-evier", tri("Évier, plan de travail et crédence", "Spoelbak, werkblad en spatwand", "Sink, worktop and splashback"))
  ],
  video: {
    src: "/uploads/realisations/az-cuisine.mp4", poster: RE("az-cuisine-poster"),
    cap: tri("En vidéo : la cuisine terminée", "In beeld: de afgewerkte keuken", "On video: the finished kitchen")
  }
};
const G_AZ_SDB = {
  id: "a-z-salle-de-bain",
  title: tri("Appartement rénové de A à Z : la salle de bain", "Appartement gerenoveerd van A tot Z: de badkamer", "Apartment renovated from A to Z: the bathroom"),
  place: AZ_PLACE,
  ratio: "8/7",
  sliders: [{ ...AZ.sdb, view: tri("Avant et après : la baignoire laisse place à la douche", "Voor en na: het bad maakt plaats voor de douche", "Before and after: the bathtub gives way to the shower") }],
  photos: [
    ph("az-t-sdb-mural", tri("Pose du carrelage mural", "Plaatsing van de wandtegels", "Wall tiles going up")),
    ph("az-t-sdb-carrelage", tri("Carrelage posé, receveur protégé", "Tegels geplaatst, douchebak afgeschermd", "Tiles laid, shower tray protected")),
    ph("az-t-sdb-porte", tri("Terminée, vue depuis le couloir", "Afgewerkt, gezien vanuit de gang", "Finished, seen from the hallway")),
    ph("az-t-sdb-douche", tri("Douche et meuble-vasque", "Douche en badkamermeubel", "Shower and vanity unit"))
  ]
};

// Sous les toits, à Molenbeek — versions des pages de service : photos et vidéos du chantier en plus
// (elles ne sont pas sur la page Réalisations). Vidéos découpées, sans son : public/uploads/realisations/mb-v-*.mp4.
const MB_VID = {
  chambrePendant: vd("mb-v-chambre-pendant", tri("Chambre, pendant : plafond ouvert et isolé", "Slaapkamer, tijdens: plafond open en geïsoleerd", "Bedroom, during: ceiling opened up and insulated")),
  chambreApres: vd("mb-v-chambre-apres", tri("Chambre, après : peinture et sol neuf", "Slaapkamer, na: schilderwerk en nieuwe vloer", "Bedroom, after: fresh paint and new floor")),
  cuisinePose: vd("mb-v-cuisine-pose", tri("Cuisine en cours de pose", "Keuken in opbouw", "Kitchen being fitted"))
};
const G_MB_CUISINE = {
  id: "sous-les-toits-cuisine",
  title: tri("Sous les toits, à Molenbeek : la cuisine sous pente", "Onder het dak in Molenbeek: de keuken onder de dakhelling", "Under the roof in Molenbeek: the kitchen under the slope"),
  place: MB_PLACE,
  text: tri(
    "Une cuisine en L logée sous la pente du toit et sa fenêtre : meubles bas et hauts, plan de travail sombre et crédence carrelée dans le même ton.",
    "Een L-vormige keuken onder de dakhelling en het dakraam: onder- en bovenkasten, een donker werkblad en een betegelde spatwand in dezelfde tint.",
    "An L-shaped kitchen tucked under the roof slope and its skylight: base and wall units, a dark worktop and a tiled splashback in the same tone."
  ),
  ratio: "8/7",
  sliders: [st("cuisine", RE("mb-cuisine-grand"), tri("La cuisine terminée", "De afgewerkte keuken", "The finished kitchen"))],
  photos: [
    ph("mb-t-cuisine-avant", tri("Avant la pose des meubles", "Voor de plaatsing van de kasten", "Before the units went in")),
    ph("mb-t-cuisine-pose", tri("Crédence en cours de pose", "Spatwand wordt geplaatst", "Splashback going up"))
  ],
  video: {
    src: MB_VID.cuisinePose.video, poster: MB_VID.cuisinePose.poster,
    cap: tri("En vidéo : la cuisine en cours de pose", "In beeld: de keuken in opbouw", "On video: the kitchen being fitted")
  }
};
const G_MB_INT = {
  ...G_MOLENBEEK,
  id: "sous-les-toits-interieur",
  photos: [],
  mediaRatio: "9/16",
  media: [
    ph("mb-s-sejour-pente", tri("Séjour, pendant : pente replaquée, muret mis à nu", "Woonkamer, tijdens: dakhelling opnieuw beplaat, kniemuur blootgelegd", "Living room, during: slope re-boarded, knee wall stripped back")),
    ph("mb-s-sejour-vide", MB_CAP.sejourVide),
    MB_VID.chambrePendant,
    MB_VID.chambreApres,
    ph("mb-s-chambre-meublee", MB_CAP.chambreMeublee),
    ph("mb-s-hall-echelle", MB_CAP.hallEchelle)
  ]
};
const G_MB_COMPLET = {
  id: "sous-les-toits-complet",
  title: tri("Appartement sous les toits, pièce par pièce", "Appartement onder het dak, kamer per kamer", "Apartment under the roof, room by room"),
  place: MB_PLACE,
  text: tri(
    "Séjour, chambre, cuisine, salle de bain et combles de rangement : les pièces de cet appartement sous les toits ont été refaites une à une, du plancher du séjour à l'isolation des combles.",
    "Woonkamer, slaapkamer, keuken, badkamer en bergzolder: de kamers van dit appartement onder het dak zijn één voor één vernieuwd, van de vloer van de woonkamer tot de isolatie van de zolder.",
    "Living room, bedroom, kitchen, bathroom and storage loft: the rooms of this apartment under the roof were redone one by one, from the living-room floor to the loft insulation."
  ),
  ratio: "1/1",
  sliders: [MB.sejour, MB.chambre],
  photos: [],
  mediaRatio: "9/16",
  media: [
    ph("mb-s-cuisine", tri("Cuisine sous la pente, terminée", "Keuken onder de dakhelling, afgewerkt", "Kitchen under the slope, finished")),
    MB_VID.cuisinePose,
    MB_VID.chambrePendant,
    MB_VID.chambreApres,
    ph("mb-s-sdb", tri("Salle de bain : marbre veiné et douche d'angle", "Badkamer: geaderd marmer en hoekdouche", "Bathroom: veined marble and corner shower")),
    ph("mb-s-combles", tri("Combles de rangement", "Bergzolder", "Storage loft"))
  ]
};

// Salle de bain effet marbre : la vidéo de la page Réalisations (VIDEOS, tools/compose-data.mjs), mise en avant
// sur la page Salle de bain, avec un curseur et deux vignettes tirés de cette vidéo.
const G_SDB_MARBRE = {
  id: "salle-de-bain-marbre",
  title: tri("Salle de bain effet marbre : avant, pendant, après", "Badkamer in marmerlook: voor, tijdens, na", "Marble-look bathroom: before, during, after"),
  text: tri(
    "Murs mis à nu et plomberie refaite, puis douche à l'italienne avec paroi vitrée, carrelage effet marbre du sol au plafond, meuble-vasque suspendu et sèche-serviettes.",
    "Muren tot op de steen gestript en sanitair vernieuwd, daarna een inloopdouche met glazen wand, tegels in marmerlook van vloer tot plafond, hangend wastafelmeubel en handdoekradiator.",
    "Walls stripped back and plumbing redone, then a walk-in shower with glass screen, marble-look tiles from floor to ceiling, wall-hung basin unit and towel radiator."
  ),
  ratio: "4/5",
  thumbRatio: "4/5",
  cols: 3,
  sliders: [
    vm("video", "/uploads/video-sdb.mp4", "/uploads/video-sdb-poster.jpg", tri("En vidéo : avant, pendant, après", "In beeld: voor, tijdens, na", "On video: before, during, after"), { ratio: "9/16" }),
    sl("avant-apres", RE("sdbm-avant"), RE("sdbm-apres"), tri("Avant et après (images tirées de la vidéo)", "Voor en na (beelden uit de video)", "Before and after (stills from the video)"))
  ],
  photos: [
    ph("sdbm-t-plaques", tri("Pendant : plaques hydrofuges posées", "Tijdens: vochtwerende platen geplaatst", "During: moisture-resistant boards fitted")),
    ph("sdbm-t-primaire", tri("Pendant : murs préparés avant le carrelage", "Tijdens: muren voorbereid voor het tegelwerk", "During: walls prepared before tiling")),
    ph("sdbm-t-apres1", tri("Après : douche, plan vasque et lave-linge", "Na: douche, wastafelblad en wasmachine", "After: shower, basin shelf and washing machine")),
    ph("sdbm-t-apres2", tri("Après : vue depuis la porte", "Na: gezien vanaf de deur", "After: seen from the door"))
  ]
};

// Autres cuisines : une photo par cuisine. Tuiles « D'autres cuisines réalisées » (page Cuisine) et cartes de la grille.
export const CUISINES_AUTRES = [
  { img: RE("cui-chene-marbre"), title: tri("Décor chêne et blanc, crédence effet marbre", "Eikdecor en wit, spatwand in marmerlook", "Oak finish and white, marble-look splashback") },
  { img: RE("cui-blanche-ilot"), title: tri("Cuisine blanche à cadres, avec îlot central", "Witte kaderkeuken met kookeiland", "White framed-front kitchen with a central island") },
  { img: RE("cui-blanc-chene"), title: tri("Cuisine en longueur, blanc et décor chêne, colonnes hautes", "Rechte keuken in wit en eikdecor, met hoge kasten", "Single-wall kitchen in white and oak finish, with tall units") },
  { img: RE("cui-grege-angle"), title: tri("Cuisine d'angle grège, étagères noires", "Hoekkeuken in greige met zwarte open kast", "Greige corner kitchen with black open shelving") },
  { img: RE("cui-gris-u"), title: tri("Cuisine en U sans poignées, gris mat", "Greeploze U-keuken in mat grijs", "Handleless U-shaped kitchen in matt grey") }
];

// `replaceGallery` : le bloc prend la place du bandeau de photos de la page de service.
export const BA_SERVICE = {
  "cuisine": {
    title: tri("Nos cuisines, avant et après.", "Onze keukens, voor en na.", "Our kitchens, before and after."),
    replaceGallery: true,
    groups: [G_AZ_CUISINE, G_MB_CUISINE],
    othersTitle: tri("D'autres cuisines réalisées", "Andere gerealiseerde keukens", "More kitchens we have fitted"),
    others: CUISINES_AUTRES.map((c) => ({ img: c.img, cap: c.title }))
  },
  "salle-de-bain": {
    title: tri("Nos salles de bain, avant et après.", "Onze badkamers, voor en na.", "Our bathrooms, before and after."),
    replaceGallery: true,
    groups: [G_SDB_MARBRE, G_SDB_COMPO, G_AZ_SDB],
    othersTitle: tri("Une autre salle de bain", "Nog een badkamer", "Another bathroom"),
    others: [
      { img: RE("mb-sdb"), cap: tri("Sous les toits, à Molenbeek : marbre veiné et douche d'angle", "Onder het dak in Molenbeek: geaderd marmer en hoekdouche", "Under the roof in Molenbeek: veined marble and corner shower") }
    ]
  },
  "electricite-rgie": {
    title: tri("Nos tableaux électriques, avant et après.", "Onze verdeelborden, voor en na.", "Our consumer units, before and after."),
    groups: [G_ELEC]
  },
  "renovation-interieure": {
    title: tri("Nos rénovations intérieures, avant et après.", "Onze binnenrenovaties, voor en na.", "Our interior renovations, before and after."),
    groups: [G_ESCALIER, G_MB_INT]
  },
  "isolation-facade": {
    title: tri("Nouveaux châssis : avant et après la pose.", "Nieuwe ramen: voor en na de plaatsing.", "New windows: before and after fitting."),
    groups: [G_CHASSIS]
  },
  "renovation-complete": {
    title: tri("Une rénovation complète, avant et après.", "Een volledige renovatie, voor en na.", "A full renovation, before and after."),
    groups: [G_AZ, G_MB_COMPLET]
  }
};

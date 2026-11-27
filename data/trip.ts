// Single source of truth for the trip. Every fact here comes from
// "08 DAYS DAHABIYA LUXOR & ASWAN.docx" (Treasure Egypt Tours). Copy has been
// polished into natural Italian; names and figures are unchanged.

export type Photo = { src: string; alt: string; credit?: string };

export type Optional = { title: string; text: string };

export type Day = {
  n: number;
  id: string;
  title: string;
  place: string;
  route: string[];
  intro: string;
  activities: string[];
  optional?: Optional[];
  meals?: string;
  night: string;
  photos: Photo[];
};

export const BRAND = {
  name: "Treasure Egypt Tours",
  site: "https://www.treasureegypttours.com",
  siteLabel: "www.treasureegypttours.com",
  email: "info@treasureegypttours.com",
  address: "02 Pyramids View Tower, Mansourya St, Mashaal – Haram, Giza, Egitto",
};

export const TRIP = {
  title: "8 giorni in dahabiya tra Luxor e Assuan",
  duration: "8 giorni · 7 notti",
  route: ["Luxor", "Esna", "Edfu", "Kom Ombo", "Assuan", "Il Cairo"],
};

export const DAYS: Day[] = [
  {
    n: 1,
    id: "giorno-1",
    title: "Luxor e i templi di Karnak",
    place: "Luxor",
    route: ["Luxor", "Karnak"],
    intro:
      "Il viaggio comincia nell'antica Tebe, dove il Nilo scorre tra templi che hanno attraversato tremila anni di storia.",
    activities: [
      "Arrivo a Luxor e accoglienza da parte del nostro rappresentante.",
      "Trasferimento e sistemazione in hotel.",
      "Nel pomeriggio, visita al complesso templare di Karnak, il più grande del mondo, con la sua foresta di colonne e le sue scene scolpite.",
      "Proseguimento per il Tempio di Luxor, con la splendida facciata ornata dalle colossali statue di Ramses II.",
    ],
    meals: "Pensione completa",
    night: "Pernottamento a Luxor",
    photos: [
      { src: "/img/karnak.jpg", alt: "Le colonne della grande sala ipostila di Karnak" },
      { src: "/img/luxor-temple.jpg", alt: "La facciata del Tempio di Luxor" },
    ],
  },
  {
    n: 2,
    id: "giorno-2",
    title: "La Riva Ovest e l'imbarco a Esna",
    place: "Luxor · Esna · Isola di El Hegz",
    route: ["West Bank", "Esna", "El Hegz"],
    intro:
      "Una mattina tra le tombe dei faraoni, poi il primo momento a bordo: le vele si aprono e comincia la navigazione.",
    activities: [
      "Colazione e partenza per la celebre Valle dei Re, dove sono state scoperte 62 tombe di grandi faraoni, con pareti interamente affrescate.",
      "Visita al tempio della regina Hatshepsut, l'unico costruito su tre terrazze a metà della collina.",
      "Sosta per ammirare i due giganteschi Colossi di Memnone, di fronte a ciò che resta del tempio di Amenhotep III.",
      "Trasferimento da Luxor a Esna, 60 km a sud, e check-in a bordo della nostra dahabiya a vela.",
      "Pranzo a bordo e tempo libero.",
      "Navigazione di 4–5 ore verso l'isola di El Hegz, una piccola isola a nord di Edfu.",
    ],
    meals: "Pensione completa",
    night: "Cena e pernottamento a bordo",
    photos: [
      { src: "/img/valley.jpg", alt: "Panorama della Valle dei Re", credit: "Vyacheslav Argenberg, CC BY 4.0" },
      { src: "/img/hatshepsut.jpg", alt: "Il tempio a terrazze della regina Hatshepsut", credit: "Vyacheslav Argenberg, CC BY 4.0" },
      { src: "/img/memnon.jpg", alt: "I Colossi di Memnone", credit: "MusikAnimal, CC BY-SA 4.0" },
    ],
  },
  {
    n: 3,
    id: "giorno-3",
    title: "El Kab e il tempio di Edfu",
    place: "El Kab · Edfu",
    route: ["El Kab", "Edfu"],
    intro:
      "Colazione in terrazza, il fiume che scorre lento e due tappe che raccontano l'Egitto più antico e quello più grandioso.",
    activities: [
      "Colazione in terrazza e navigazione verso El Kab, l'antica città di Nekheb, uno dei siti archeologici più antichi e significativi del Nilo.",
      "Visita ai resti dei templi e ad alcune tombe scavate nelle pareti rocciose.",
      "Rientro a bordo e navigazione verso Edfu (circa 5 ore), con pranzo a bordo.",
      "All'arrivo, partenza in carrozza per il tempio più grande d'Egitto, dedicato a Horus, il dio dalla testa di falco.",
      "Dopo la visita, si riprende la navigazione.",
    ],
    meals: "Pensione completa a bordo · cena barbecue",
    night: "Cena barbecue e pernottamento a bordo",
    photos: [
      { src: "/img/edfu.jpg", alt: "Il grande pilone del tempio di Horus a Edfu", credit: "Vyacheslav Argenberg, CC BY 4.0" },
      { src: "/img/elkab.jpg", alt: "Le tombe rupestri di El Kab", credit: "isawnyu, CC BY 2.0" },
    ],
  },
  {
    n: 4,
    id: "giorno-4",
    title: "Pesca a Bisaw e Gebel el-Silsila",
    place: "Isola di Bisaw · Gebel el-Silsila · Isola di Meneha",
    route: ["Bisaw", "El Silsila", "Meneha"],
    intro:
      "Una giornata lontana dalle rotte affollate: si pesca con chi il Nilo lo vive ogni giorno, poi le antiche cave da cui nacquero i templi.",
    activities: [
      "Partenza di buon mattino per l'isola di Bisaw, per un'esperienza di pesca insieme ai pescatori locali.",
      "Proseguimento per Gebel el-Silsila: le cappelle rupestri di Horemheb, Seti I, Ramses II e Merenptah e le antiche cave di arenaria.",
      "Navigazione di 4–5 ore fino all'isola di Meneha.",
    ],
    meals: "Pensione completa a bordo",
    night: "Cena e pernottamento a bordo",
    photos: [
      { src: "/img/silsila.jpg", alt: "Le cave di arenaria di Gebel el-Silsila", credit: "Panegyrics of Granovetter, CC BY-SA 2.0" },
      { src: "/img/sunset-sail.jpg", alt: "Una dahabiya al tramonto sul Nilo" },
    ],
  },
  {
    n: 5,
    id: "giorno-5",
    title: "Kom Ombo e la rotta verso Assuan",
    place: "Kom Ombo · Daraw · Assuan",
    route: ["Kom Ombo", "Daraw", "Assuan"],
    intro:
      "L'ultimo tratto di navigazione porta verso sud, dove il Nilo si fa più blu e le rocce di granito annunciano Assuan.",
    activities: [
      "Colazione e partenza per Kom Ombo.",
      "All'arrivo, visita a piedi del tempio dedicato al dio coccodrillo Sobek e al dio Haroeris.",
      "Rientro a bordo per il pranzo, poi partenza per Assuan: circa 5 ore di navigazione.",
    ],
    meals: "Pensione completa a bordo",
    night: "Cena e pernottamento a bordo",
    photos: [
      { src: "/img/komombo.jpg", alt: "Un portale del tempio di Kom Ombo", credit: "Olaf Tausch, CC BY 3.0" },
      { src: "/img/felucca.jpg", alt: "Feluche sul Nilo ad Assuan" },
    ],
  },
  {
    n: 6,
    id: "giorno-6",
    title: "Assuan e il tempio di Philae",
    place: "Assuan · Il Cairo",
    route: ["Assuan", "Philae", "Il Cairo"],
    intro:
      "La perla di Assuan, un tempio su un'isola dedicato a Iside, prima del volo verso il Cairo.",
    activities: [
      "Colazione e partenza per la visita di Assuan, iniziando dal magnifico tempio di Philae, la «perla di Assuan», dedicato alla dea Iside e situato su un'isola del Nilo.",
      "All'orario previsto, trasferimento all'aeroporto di Assuan per il volo verso il Cairo.",
      "Arrivo, assistenza e trasferimento in hotel.",
    ],
    optional: [
      {
        title: "Abu Simbel",
        text: "Partenza di buon mattino per i templi di Abu Simbel, di Ramses II e della sua amata sposa Nefertari, scavati nella roccia per oltre 30 metri di altezza. Rientro ad Assuan a mezzogiorno.",
      },
      {
        title: "Villaggio nubiano",
        text: "In motoscafo fino al villaggio nubiano, all'estremità di una delle isole del Nilo: un bagno nel fiume, la visita a una casa tradizionale e una lezione di arabo nella scuola del villaggio. Per chi lo desidera, anche una passeggiata in cammello.",
      },
    ],
    meals: "Pensione completa",
    night: "Pernottamento al Cairo",
    photos: [
      { src: "/img/philae.jpg", alt: "Il tempio di Philae sull'isola di Agilkia" },
      { src: "/img/abu-simbel.jpg", alt: "I colossi di Ramses II ad Abu Simbel (escursione facoltativa)" },
      { src: "/img/nubia.jpg", alt: "Barche sul Nilo davanti a un villaggio nubiano (escursione facoltativa)", credit: "Alberto-g-rovi, CC BY-SA 3.0" },
    ],
  },
  {
    n: 7,
    id: "giorno-7",
    title: "Le Piramidi di Giza e la Sfinge",
    place: "Giza · Il Cairo",
    route: ["Giza", "Il Cairo"],
    intro:
      "Il gran finale: l'unica delle sette meraviglie del mondo antico ancora in piedi, da vedere con i propri occhi, tutti insieme.",
    activities: [
      "Colazione in hotel e partenza per l'altopiano di Giza.",
      "Le piramidi: la Grande Piramide del faraone Cheope, risalente al XXVII secolo a.C., l'unica delle sette meraviglie del mondo antico ancora in piedi.",
      "Proseguimento con le piramidi di Chefren e Micerino.",
      "Conclusione accanto alla celebre ed enigmatica Sfinge, che raffigura lo stesso Chefren con testa umana e corpo di leone.",
      "Approfondimento sulle tecniche con cui gli antichi Egizi lavoravano il papiro.",
      "Rientro in hotel.",
    ],
    optional: [
      {
        title: "Grand Egyptian Museum (GEM)",
        text: "Visita al Grande Museo Egizio, una meraviglia di architettura moderna e storia antica, proprio accanto alle piramidi: destinato a diventare uno dei musei più grandi e rinomati al mondo.",
      },
      {
        title: "Suoni e luci a Giza",
        text: "Lo spettacolo di suoni e luci nell'area delle piramidi, con cena in un ristorante locale.",
      },
    ],
    meals: "Colazione",
    night: "Pernottamento al Cairo",
    photos: [
      { src: "/img/pyramids.jpg", alt: "Le piramidi di Giza" },
      { src: "/img/sphinx.jpg", alt: "La Sfinge di Giza" },
      { src: "/img/gem.jpg", alt: "Il Grand Egyptian Museum (escursione facoltativa)" },
    ],
  },
  {
    n: 8,
    id: "giorno-8",
    title: "Il Cairo, arrivederci",
    place: "Il Cairo",
    route: ["Il Cairo"],
    intro: "L'ultima colazione in Egitto, con le valigie piene di ricordi.",
    activities: [
      "Colazione e, all'orario previsto, trasferimento all'aeroporto del Cairo per il volo internazionale di rientro.",
    ],
    meals: "Colazione",
    night: "Volo di rientro",
    photos: [{ src: "/img/cairo.jpg", alt: "Il Cairo e il Nilo" }],
  },
];

export const HIGHLIGHTS: (Photo & { title: string; day: number; size: "lg" | "tall" | "wide" | "sm"; optional?: boolean })[] = [
  { title: "Navigare in dahabiya", day: 2, src: "/img/hero.jpg", alt: "Una dahabiya illuminata al tramonto", size: "lg" },
  { title: "Karnak", day: 1, src: "/img/karnak.jpg", alt: "Colonne di Karnak", size: "sm" },
  { title: "Colossi di Memnone", day: 2, src: "/img/memnon.jpg", alt: "I Colossi di Memnone", size: "sm", credit: "MusikAnimal, CC BY-SA 4.0" },
  { title: "Valle dei Re", day: 2, src: "/img/valley.jpg", alt: "La Valle dei Re", size: "sm", credit: "Vyacheslav Argenberg, CC BY 4.0" },
  { title: "Tempio di Horus a Edfu", day: 3, src: "/img/edfu.jpg", alt: "Il tempio di Edfu", size: "tall", credit: "Vyacheslav Argenberg, CC BY 4.0" },
  { title: "Le cave di Gebel el-Silsila", day: 4, src: "/img/silsila.jpg", alt: "Le antiche cave di arenaria di Gebel el-Silsila", size: "wide", credit: "Panegyrics of Granovetter, CC BY-SA 2.0" },
  { title: "Kom Ombo", day: 5, src: "/img/komombo.jpg", alt: "Il tempio di Kom Ombo", size: "sm", credit: "Olaf Tausch, CC BY 3.0" },
  { title: "Philae, la perla di Assuan", day: 6, src: "/img/philae.jpg", alt: "Il tempio di Philae", size: "wide" },
  { title: "Le Piramidi e la Sfinge", day: 7, src: "/img/pyramids.jpg", alt: "Le piramidi di Giza", size: "lg" },
  { title: "Abu Simbel", day: 6, src: "/img/abu-simbel.jpg", alt: "Abu Simbel", size: "wide", optional: true },
];

export const BOATS = {
  note: "Dahabiya in programma o simile, in base alla categoria scelta e alla disponibilità.",
  categories: [
    { cat: "Argento", boats: ["Queen Cleopatra", "Karnak"], luxor: ["Steigenberger Nile Palace", "Pyramisa Hotel Luxor"] },
    { cat: "Oro", boats: ["Royal Cleopatra", "Princess Cleopatra"], luxor: ["Sonesta St. George Hotel", "Winter Palace"] },
    { cat: "Diamante", boats: ["Flower of Life", "Nour El Nil"], luxor: ["Hilton Luxor Resort", "Jolie Ville Resort"] },
  ],
  photos: [
    { src: "/img/boat-queen-sunset.jpg", alt: "La dahabiya Queen Cleopatra al tramonto", caption: "Queen Cleopatra · Argento" },
    { src: "/img/boat-royal.jpg", alt: "La dahabiya Royal Cleopatra", caption: "Royal Cleopatra · Oro" },
    { src: "/img/boat-princess.jpg", alt: "La dahabiya Princess Cleopatra", caption: "Princess Cleopatra · Oro" },
  ],
};

export const STAYS = [
  { icon: "hotel", place: "Luxor", nights: "1 notte", text: "Hotel a Luxor con pernottamento e prima colazione." },
  { icon: "boat", place: "Sul Nilo", nights: "4 notti", text: "Crociera in dahabiya da Esna ad Assuan, con pensione completa." },
  { icon: "hotel", place: "Il Cairo", nights: "2 notti", text: "Hotel al Cairo con pernottamento e prima colazione." },
];

export const TRANSPORT = [
  { icon: "car", title: "Trasporti", text: "Tutti i trasferimenti previsti dall'itinerario, incluso il tragitto Luxor → Esna (60 km) per l'imbarco." },
  { icon: "sail", title: "Dahabiya a vela", text: "Quattro giorni di navigazione tra Esna, El Hegz, El Kab, Edfu, Gebel el-Silsila, Meneha, Kom Ombo e Assuan." },
  { icon: "carriage", title: "In carrozza a Edfu", text: "Il tempio di Horus si raggiunge in carrozza dall'approdo." },
];

export const INCLUDED = [
  "1 notte in hotel a Luxor con pernottamento e prima colazione",
  "4 notti di crociera sul Nilo in dahabiya con pensione completa",
  "2 notti in hotel al Cairo con pernottamento e prima colazione",
  "Biglietti d'ingresso alle attrazioni menzionate nel programma",
  "Trasporti secondo l'itinerario",
  "Tasse governative",
  "Mance obbligatorie (escluse le guide)",
];

export const EXCLUDED = [
  "Voli internazionali e nazionali",
  "Visto d'ingresso in Egitto (50 USD)",
  "Assicurazione sanitaria e bagaglio",
  "Tasse di frontiera o aeroportuali",
  "Pranzi e cene non indicati nel programma",
  "Bevande e spese personali",
  "Ingressi ad attrazioni non menzionate nell'itinerario",
  "Cena di gala di Natale o Capodanno, obbligatoria in alcuni hotel",
  "Tutto ciò che non è espressamente indicato tra i servizi inclusi",
];

export const PRICES = {
  basis: "Prezzo a persona in camera doppia o tripla",
  price: "499 €",
  was: "899 €",
  notes: [
    "Il prezzo si riferisce alla partenza in bassa stagione e si basa su un minimo di 2 persone.",
    "Supplemento del 20% in alta stagione: Natale e Capodanno, Pasqua (20/03 – 20/04).",
    "Una gratuità ogni 15 persone paganti (la 16ª).",
    "I prezzi possono variare senza preavviso in base alla disponibilità, ai costi d'ingresso ai siti o al prezzo del carburante.",
  ],
};

export const CHILDREN = [
  { age: "0 – 1 anno", rate: "Gratuito" },
  { age: "2 – 5 anni", rate: "25% della quota" },
  { age: "6 – 11 anni", rate: "50% della quota" },
  { age: "Dai 12 anni", rate: "Quota intera" },
];

export const CHILDREN_NOTES = [
  "Le riduzioni valgono per i bambini che condividono la camera con i genitori (massimo 1 bambino per camera).",
  "Se il pacchetto include voli, per ogni bambino accompagnato potrebbe essere applicato un supplemento.",
];

export const CANCELLATION = [
  "Le cancellazioni devono essere approvate per iscritto; quelle non autorizzate sono considerate mancata presentazione (100%).",
  "Nessuna penale fino a 15 giorni prima dell'arrivo.",
  "Da 14 a 3 giorni prima dell'arrivo: 50% del costo del pacchetto.",
  "Meno di 3 giorni prima dell'arrivo: 100% del prezzo.",
];

export const NOTES: { title: string; items: string[] }[] = [
  {
    title: "Documenti",
    items: ["È necessario un passaporto con validità di almeno 6 mesi dalla data di rientro."],
  },
  {
    title: "Voli interni",
    items: [
      "I voli dal Cairo verso Assuan e Luxor partono molto presto: quel giorno la colazione sarà leggera (pranzo al sacco).",
      "I biglietti aerei vengono emessi a tariffe promozionali con restrizioni e potrebbero non essere rimborsabili. Verificate sempre la franchigia bagaglio.",
    ],
  },
  {
    title: "Hotel e categorie",
    items: [
      "Categorie di riferimento: Economico = 3★, Turistico = 4★, Argento = 5★ standard, Oro = 5★ lusso, Diamante = 5★ super lusso.",
      "Gli hotel e le dahabiye indicati sono la nostra prima scelta; in caso di indisponibilità saranno sostituiti con strutture di pari categoria o superiore.",
      "Check-in dalle 15:00 del giorno di arrivo, check-out entro le 12:00 dell'ultimo giorno. Ingressi anticipati o uscite posticipate prevedono un supplemento.",
      "La colazione segue gli orari dell'hotel: se si parte prima dell'apertura, il servizio non viene effettuato né rimborsato.",
    ],
  },
  {
    title: "Organizzazione del tour",
    items: [
      "Per ragioni operative, l'ordine delle visite può variare senza preavviso.",
      "Il tour si svolge generalmente in gruppo, con viaggiatori di diverse nazionalità. Se non ci sono altri partecipanti nella data scelta, parte comunque individualmente o in piccoli gruppi, che possono variare di giorno in giorno.",
      "Eventuali costi di coincidenze o trasferimenti dovuti a ritardi o smarrimento del bagaglio sono a carico del passeggero; verrà rilasciata una ricevuta per il rimborso tramite assicurazione.",
    ],
  },
];

import { TRIP } from "@/data/trip";
import Icon from "./Icon";

export function Hero() {
  return (
    <section id="top" aria-label="Il vostro viaggio" className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink text-linen">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/hero.jpg"
          alt="Una dahabiya a vela illuminata al tramonto sul Nilo"
          fetchPriority="high"
          className="kenburns h-full w-full object-cover object-[60%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-ink/20 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-10 lg:pb-24 lg:pt-28">
        <p className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-[#e9b98f]/60 bg-ink/45 px-5 py-2 font-serif text-xl leading-tight text-linen backdrop-blur-sm sm:text-2xl">
          <em className="text-[#e9b98f]">FAM trip dal 17 al 24 maggio</em>
          <span aria-hidden="true">·</span>
          {TRIP.duration}
        </p>
        <h1 className="mt-7 max-w-4xl font-serif text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-[5.5rem]">
          Egitto, lungo il Nilo <em className="text-[#e9b98f]">a vela</em>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-linen/85 sm:text-lg">
          Da Luxor ad Assuan su una dahabiya, fino alle Piramidi di Giza: un itinerario pensato per scoprire insieme
          templi, villaggi e tramonti sul fiume, al ritmo lento della vela.
        </p>
        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-linen/75">
          {TRIP.route.map((r, i) => (
            <span key={r} className="flex items-center gap-3">
              {i > 0 && <span className="h-px w-4 bg-linen/40" aria-hidden="true" />}
              {r}
            </span>
          ))}
        </p>
        <div className="mt-8 inline-flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl border border-[#e9b98f]/50 bg-ink/55 px-5 py-4 backdrop-blur-sm sm:px-6">
          <div>
            <p className="eyebrow text-[0.62rem] text-[#e9b98f]">Tariffa riservata alle agenzie di viaggio</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-3">
              <span className="font-serif text-5xl leading-none text-linen sm:text-6xl">499 €</span>
              <span className="text-sm text-linen/75">
                a persona invece di <s className="decoration-[#e9b98f]">899 €</s>
              </span>
            </p>
          </div>
          <span className="rounded-full bg-terracotta px-3 py-1.5 text-sm font-bold tracking-wide text-linen">−44%</span>
        </div>
        <a
          href="#programma"
          className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-terracotta px-7 py-3 text-sm font-semibold tracking-wide text-linen transition-colors hover:bg-terracotta-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-linen"
        >
          Scoprite il programma
          <Icon name="arrowDown" className="h-4 w-4" />
        </a>
      </div>

      <a href="#benvenuti" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-linen/70" aria-label="Scorri verso il basso">
        <span className="cue block h-10 w-px bg-linen/60" />
      </a>
    </section>
  );
}

export function Welcome() {
  return (
    <section id="benvenuti" aria-labelledby="benvenuti-title" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-36">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
        <div className="reveal lg:col-span-6">
          <p className="eyebrow text-terracotta">Benvenuti</p>
          <h2 id="benvenuti-title" className="mt-4 font-serif text-4xl leading-[1.08] sm:text-5xl">
            Un viaggio da raccontare, <em>tutti insieme</em>
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-stone">
            <p>
              Cara famiglia, abbiamo preparato per voi otto giorni in cui l'Egitto si scopre con i tempi giusti. Si
              comincia a Luxor, tra le colonne di Karnak e le tombe affrescate della Valle dei Re, per poi salire a bordo
              di una dahabiya: una barca a vela tradizionale, intima e silenziosa, che risale il Nilo da Esna fino ad
              Assuan.
            </p>
            <p>
              Ci saranno colazioni in terrazza e una cena barbecue a bordo, una mattina di pesca con i pescatori dell'isola
              di Bisaw, l'arrivo in carrozza al tempio di Horus a Edfu e le antiche cave di Gebel el-Silsila. Poi Philae, la
              «perla di Assuan», e infine le Piramidi e la Sfinge: un finale che grandi e piccoli ricorderanno a lungo.
            </p>
          </div>
          <p className="mt-8 font-serif text-2xl italic text-ink">Buon viaggio — il team di Treasure Egypt Tours</p>
        </div>
        <div className="reveal relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/5]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/lounge.jpg" alt="Il salotto di una dahabiya affacciato sul Nilo" loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-8 -left-2 w-44 overflow-hidden rounded-2xl border-[6px] border-ivory shadow-xl sm:-left-8 sm:w-56">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/felucca.jpg" alt="Vele bianche sul Nilo ad Assuan" loading="lazy" className="aspect-square w-full object-cover" />
          </div>
          <p className="mt-12 text-right text-xs text-stone">Immagini illustrative di una dahabiya e del Nilo.</p>
        </div>
      </div>
    </section>
  );
}

const OVERVIEW = [
  { icon: "calendar", label: "Durata", value: "8 giorni · 7 notti", sub: "Dall'arrivo a Luxor alla partenza dal Cairo" },
  { icon: "map", label: "Destinazioni", value: "Luxor, il Nilo, Assuan, Il Cairo", sub: "Esna · El Kab · Edfu · Gebel el-Silsila · Kom Ombo · Giza" },
  { icon: "hotel", label: "Sistemazione", value: "1 notte a Luxor · 4 in dahabiya · 2 al Cairo", sub: "Hotel con colazione, dahabiya in pensione completa" },
  { icon: "car", label: "Trasporti", value: "Trasferimenti in programma", sub: "Voli internazionali e nazionali non inclusi" },
  { icon: "tag", label: "Tariffa agenzie", value: "499 € invece di 899 €", sub: "Sconto riservato alle agenzie di viaggio, a persona in doppia o tripla" },
  { icon: "pyramid", label: "Da non perdere", value: "Karnak, Valle dei Re, Edfu, Philae, Giza", sub: "Più Abu Simbel e il GEM come escursioni facoltative" },
];

export function Overview() {
  return (
    <section aria-labelledby="overview-title" className="border-t border-line bg-sand/50">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-olive">Il viaggio in breve</p>
            <h2 id="overview-title" className="mt-4 font-serif text-4xl sm:text-5xl">
              Tutto a colpo d'occhio
            </h2>
          </div>
          <p className="max-w-md text-stone">
            Una sintesi del programma di Treasure Egypt Tours: i dettagli di ogni giornata vi aspettano più in basso.
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {OVERVIEW.map((o) => (
            <li key={o.label} className="reveal rounded-2xl border border-line bg-linen p-6 shadow-[0_1px_2px_rgba(43,36,32,0.04)] sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                <Icon name={o.icon} className="h-5 w-5" />
              </span>
              <p className="eyebrow mt-5 text-[0.65rem] text-stone">{o.label}</p>
              <p className="mt-2 font-serif text-2xl leading-snug">{o.value}</p>
              <p className="mt-2 text-sm leading-relaxed text-stone">{o.sub}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

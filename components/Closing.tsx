import { BRAND } from "@/data/trip";
import Icon from "./Icon";

const CREDITS = [
  "Valle dei Re, Tempio di Hatshepsut, Edfu: Vyacheslav Argenberg (CC BY 4.0)",
  "Kom Ombo: Olaf Tausch (CC BY 3.0)",
  "Gebel el-Silsila: Panegyrics of Granovetter (CC BY-SA 2.0)",
  "El Kab: isawnyu (CC BY 2.0)",
  "Colossi di Memnone: MusikAnimal (CC BY-SA 4.0)",
  "Villaggio nubiano: Alberto-g-rovi (CC BY-SA 3.0)",
];

export function Closing() {
  return (
    <section aria-labelledby="closing-title" className="relative overflow-hidden bg-ink text-linen">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/sunset-sail.jpg" alt="Una dahabiya sul Nilo sotto un cielo al tramonto" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/45 to-ink/85" />
      <div className="relative mx-auto flex min-h-[90svh] max-w-4xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6">
        <p className="eyebrow reveal text-[#e9b98f]">Arrivederci sul Nilo</p>
        <h2 id="closing-title" className="reveal mt-6 font-serif text-4xl leading-[1.05] sm:text-6xl lg:text-7xl">
          Il Nilo vi aspetta. <em>Tutti insieme.</em>
        </h2>
        <p className="reveal mt-8 max-w-2xl text-lg leading-relaxed text-linen/85">
          Templi da esplorare, vele da guardare gonfiarsi al vento, cene sotto le stelle e un ultimo sguardo alla Sfinge:
          sono i ricordi che porterete a casa, da raccontare per anni. Noi ci occupiamo di tutto il resto.
        </p>
        <div className="reveal mt-10 flex flex-col gap-3 sm:flex-row">
          <a href="#programma" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-linen/50 px-7 py-3 text-sm font-semibold transition-colors hover:bg-linen hover:text-ink">
            <Icon name="arrowUp" className="h-4 w-4" />
            Torna al programma
          </a>
          <a
            href="#contatti"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-terracotta px-7 py-3 text-sm font-semibold transition-colors hover:bg-terracotta-dark"
          >
            <Icon name="mail" className="h-4 w-4" />
            Scriveteci
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-10">
        <div>
          <span className="inline-block rounded-md bg-linen px-2 py-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/treasure-logo.png" alt="Treasure Egypt Tours" className="h-9 w-auto" loading="lazy" width={110} height={36} />
          </span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone">
            Programma «8 giorni in dahabiya, Luxor e Assuan», preparato da {BRAND.name}.
          </p>
        </div>
        <address className="space-y-3 text-sm not-italic">
          <a href={`mailto:${BRAND.email}`} className="flex min-h-11 items-center gap-3 hover:text-terracotta">
            <Icon name="mail" className="h-4 w-4 text-terracotta" />
            {BRAND.email}
          </a>
          <a href={BRAND.site} target="_blank" rel="noopener" className="flex min-h-11 items-center gap-3 hover:text-terracotta">
            <Icon name="globe" className="h-4 w-4 text-terracotta" />
            {BRAND.siteLabel}
          </a>
          <p className="flex gap-3 text-stone">
            <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
            {BRAND.address}
          </p>
        </address>
        <div className="text-xs leading-relaxed text-stone">
          <p className="eyebrow text-[0.62rem]">Crediti fotografici</p>
          <p className="mt-3">
            Alcune foto provengono da Wikimedia Commons: {CREDITS.join(" · ")}. Le altre immagini sono illustrative e non
            rappresentano necessariamente le strutture confermate.
          </p>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-stone">© {new Date().getFullYear()} {BRAND.name}</div>
    </footer>
  );
}

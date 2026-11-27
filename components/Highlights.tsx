import { HIGHLIGHTS } from "@/data/trip";

const SPAN: Record<string, string> = {
  lg: "sm:col-span-2 sm:row-span-2",
  tall: "sm:row-span-2",
  wide: "sm:col-span-2",
  sm: "",
};

export default function Highlights() {
  return (
    <section id="highlights" aria-labelledby="highlights-title" className="bg-ink text-linen">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
        <div className="reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-[#e9b98f]">I momenti più belli</p>
            <h2 id="highlights-title" className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl">
              Le immagini del viaggio
            </h2>
          </div>
          <p className="max-w-md text-linen/70">
            Le esperienze che renderanno speciale ogni giornata, tutte tratte dal vostro programma.
          </p>
        </div>

        <ul className="mt-12 grid grid-flow-row-dense auto-rows-[220px] grid-cols-1 gap-3 sm:grid-cols-2 sm:auto-rows-[200px] lg:grid-cols-4 lg:auto-rows-[230px] lg:gap-4">
          {HIGHLIGHTS.map((h) => (
            <li key={h.title} className={`reveal group relative overflow-hidden rounded-2xl bg-ink ${SPAN[h.size]}`}>
              <a href={`#giorno-${h.day}`} className="block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9b98f]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={h.src}
                  alt={h.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover opacity-90 transition duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-5">
                  <span className="eyebrow block text-[0.62rem] text-linen/70">
                    Giorno {h.day}
                    {h.optional ? " · facoltativa" : ""}
                  </span>
                  <span className="mt-1 block font-serif text-2xl leading-tight">{h.title}</span>
                </span>
                {h.credit && <span className="absolute right-2 top-2 rounded bg-ink/45 px-1.5 py-0.5 text-[0.6rem] text-linen/80">Foto: {h.credit}</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

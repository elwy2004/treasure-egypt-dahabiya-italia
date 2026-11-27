import { BOATS, STAYS, TRANSPORT } from "@/data/trip";
import Icon from "./Icon";
import Figure from "./Figure";

export default function Stays() {
  return (
    <section id="soggiorni" aria-labelledby="soggiorni-title" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
      <div className="reveal max-w-3xl">
        <p className="eyebrow text-terracotta">Soggiorni e trasporti</p>
        <h2 id="soggiorni-title" className="mt-4 font-serif text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
          Sette notti, <em>tre modi</em> di vivere l'Egitto
        </h2>
      </div>

      {/* Nights timeline */}
      <ol className="mt-12 grid gap-4 md:grid-cols-3">
        {STAYS.map((s, i) => (
          <li key={s.place} className="reveal relative rounded-2xl border border-line bg-linen p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-nile/10 text-nile">
                <Icon name={s.icon} />
              </span>
              <span className="eyebrow text-[0.65rem] text-stone">Tappa {i + 1}</span>
            </div>
            <p className="mt-5 font-serif text-3xl">{s.place}</p>
            <p className="eyebrow mt-1 text-[0.68rem] text-terracotta">{s.nights}</p>
            <p className="mt-3 text-sm leading-relaxed text-stone">{s.text}</p>
          </li>
        ))}
      </ol>

      {/* Dahabiya */}
      <div className="mt-20 grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="reveal lg:col-span-5">
          <p className="eyebrow text-olive">La dahabiya</p>
          <h3 className="mt-3 font-serif text-3xl sm:text-4xl">Quattro notti a bordo, a vela sul Nilo</h3>
          <p className="mt-5 leading-relaxed text-stone">
            L'imbarco è a Esna, il secondo giorno; lo sbarco ad Assuan, il sesto. A bordo vi aspettano la pensione
            completa, la colazione in terrazza e una cena barbecue. Le dahabiye indicate dal programma, per categoria:
          </p>
          <div className="mt-8 overflow-hidden rounded-2xl border border-line">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Dahabiye e hotel di Luxor in programma, per categoria</caption>
              <thead className="bg-sand/70">
                <tr>
                  <th scope="col" className="eyebrow px-4 py-3 text-[0.62rem] text-stone">Categoria</th>
                  <th scope="col" className="eyebrow px-4 py-3 text-[0.62rem] text-stone">Dahabiya</th>
                  <th scope="col" className="eyebrow px-4 py-3 text-[0.62rem] text-stone">Hotel a Luxor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line bg-linen">
                {BOATS.categories.map((c) => (
                  <tr key={c.cat} className="align-top">
                    <th scope="row" className="px-4 py-4 font-serif text-lg font-medium">{c.cat}</th>
                    <td className="px-4 py-4">{c.boats.join(" · ")}</td>
                    <td className="px-4 py-4 text-stone">{c.luxor.join(" · ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 flex gap-2 text-xs leading-relaxed text-stone">
            <Icon name="info" className="h-4 w-4 shrink-0" />
            {BOATS.note}
          </p>
        </div>

        <div className="reveal grid h-[520px] grid-cols-2 grid-rows-2 gap-4 sm:h-[640px] lg:col-span-7">
          {BOATS.photos.map((p, i) => (
            <div key={p.src} className={`relative ${i === 0 ? "row-span-2" : ""}`}>
              <Figure photo={p} className="h-full rounded-2xl" />
              <p className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-ink/60 px-3 py-1 text-xs text-linen backdrop-blur-sm">
                {p.caption}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Transport */}
      <div className="mt-20">
        <h3 className="reveal font-serif text-3xl sm:text-4xl">Come ci si sposta</h3>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRANSPORT.map((t) => (
            <li key={t.title} className="reveal rounded-2xl bg-sand/60 p-6">
              <Icon name={t.icon} className="h-6 w-6 text-terracotta" />
              <p className="mt-4 font-serif text-xl">{t.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-stone">{t.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import type { Day } from "@/data/trip";
import Icon from "./Icon";
import Figure from "./Figure";

export default function DayCard({ day, flip, last }: { day: Day; flip: boolean; last: boolean }) {
  const [main, ...rest] = day.photos;
  return (
    <li id={day.id} className={`scroll-mt-36 py-16 lg:py-24 ${last ? "" : "border-b border-line"}`}>
      <article aria-labelledby={`${day.id}-title`} className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
        {/* Photographs */}
        <div className={`reveal order-2 lg:col-span-6 ${flip ? "lg:order-2" : "lg:order-1"}`}>
          <Figure photo={main} className="aspect-[4/3] rounded-2xl" sizes="(min-width:1024px) 50vw, 100vw" />
          {rest.length > 0 && (
            <div className={`mt-4 grid gap-4 ${rest.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
              {rest.map((p) => (
                <Figure key={p.src} photo={p} className={`${rest.length > 1 ? "aspect-square" : "aspect-[16/9]"} rounded-xl`} />
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className={`reveal order-1 lg:col-span-6 ${flip ? "lg:order-1" : "lg:order-2"} lg:sticky lg:top-40`}>
          <div className="flex items-baseline gap-4">
            <span className="font-serif text-7xl leading-none text-terracotta/90 lg:text-8xl" aria-hidden="true">
              {String(day.n).padStart(2, "0")}
            </span>
            <div>
              <p className="eyebrow text-olive">Giorno {day.n}</p>
              <p className="mt-1 text-sm text-stone">{day.place}</p>
            </div>
          </div>
          <h3 id={`${day.id}-title`} className="mt-5 font-serif text-3xl leading-tight sm:text-4xl">
            {day.title}
          </h3>
          <p className="mt-4 font-serif text-xl italic leading-relaxed text-stone">{day.intro}</p>

          <ol className="mt-8 space-y-4">
            {day.activities.map((a, i) => (
              <li key={i} className="flex gap-4">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                <span className="leading-relaxed text-ink/90">{a}</span>
              </li>
            ))}
          </ol>

          {day.optional && (
            <div className="mt-8 rounded-2xl border border-dashed border-gold/70 bg-ivory p-5 sm:p-6">
              <p className="eyebrow text-gold">Escursioni facoltative · non incluse</p>
              <dl className="mt-4 space-y-4">
                {day.optional.map((o) => (
                  <div key={o.title}>
                    <dt className="font-serif text-xl">{o.title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-stone">{o.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <dl className="mt-8 grid gap-3 sm:grid-cols-2">
            {day.meals && (
              <div className="flex items-start gap-3 rounded-xl bg-sand/60 px-4 py-3">
                <Icon name="meal" className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
                <div>
                  <dt className="eyebrow text-[0.62rem] text-stone">Pasti</dt>
                  <dd className="text-sm">{day.meals}</dd>
                </div>
              </div>
            )}
            <div className="flex items-start gap-3 rounded-xl bg-sand/60 px-4 py-3">
              <Icon name={day.n === 8 ? "plane" : "moon"} className="mt-0.5 h-5 w-5 shrink-0 text-nile" />
              <div>
                <dt className="eyebrow text-[0.62rem] text-stone">{day.n === 8 ? "Partenza" : "Notte"}</dt>
                <dd className="text-sm">{day.night}</dd>
              </div>
            </div>
          </dl>
        </div>
      </article>
    </li>
  );
}

import { CANCELLATION, CHILDREN, CHILDREN_NOTES, EXCLUDED, INCLUDED, NOTES, PRICES } from "@/data/trip";
import Icon from "./Icon";

function Accordion({ title, icon, children, open = false }: { title: string; icon: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group rounded-2xl border border-line bg-linen [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-4 px-5 py-4 sm:px-6">
        <Icon name={icon} className="h-5 w-5 shrink-0 text-terracotta" />
        <span className="flex-1 font-serif text-xl sm:text-2xl">{title}</span>
        <Icon name="plus" className="h-5 w-5 shrink-0 text-stone transition-transform group-open:rotate-45" />
      </summary>
      <div className="px-5 pb-6 sm:px-6 sm:pl-15">{children}</div>
    </details>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-sm leading-relaxed text-stone">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function Info() {
  return (
    <section id="informazioni" aria-labelledby="info-title" className="border-t border-line bg-sand/50">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10 lg:py-32">
        <div className="reveal max-w-3xl">
          <p className="eyebrow text-olive">Informazioni utili</p>
          <h2 id="info-title" className="mt-4 font-serif text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
            Tutto quello che c'è da sapere
          </h2>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <div className="reveal rounded-2xl bg-linen p-6 sm:p-8">
            <p className="eyebrow text-olive">La quota comprende</p>
            <ul className="mt-6 space-y-3">
              {INCLUDED.map((t) => (
                <li key={t} className="flex gap-3 leading-relaxed">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-olive" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal rounded-2xl border border-line p-6 sm:p-8">
            <p className="eyebrow text-terracotta">La quota non comprende</p>
            <ul className="mt-6 space-y-3">
              {EXCLUDED.map((t) => (
                <li key={t} className="flex gap-3 leading-relaxed text-stone">
                  <Icon name="x" className="mt-0.5 h-5 w-5 shrink-0 text-terracotta/70" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="reveal mt-4 space-y-4">
          <Accordion title="Quota del viaggio" icon="calendar" open>
            <p className="eyebrow mb-3 inline-block rounded-full bg-terracotta/10 px-3 py-1 text-[0.62rem] text-terracotta">Sconto riservato alle agenzie di viaggio</p>
            <div className="flex flex-wrap items-end gap-x-5 gap-y-2">
              <p className="font-serif text-6xl leading-none text-terracotta">{PRICES.price}</p>
              <p className="pb-1 text-stone">
                invece di <s className="decoration-terracotta/60">{PRICES.was}</s>
              </p>
            </div>
            <p className="mt-3 text-sm text-stone">{PRICES.basis}</p>
            <div className="mt-5">
              <Bullets items={PRICES.notes} />
            </div>
          </Accordion>

          <Accordion title="Tariffe per i bambini" icon="child" open>
            <ul className="grid gap-3 sm:grid-cols-4">
              {CHILDREN.map((c) => (
                <li key={c.age} className="rounded-xl bg-sand/60 px-4 py-4">
                  <p className="eyebrow text-[0.62rem] text-stone">{c.age}</p>
                  <p className="mt-1 font-serif text-xl">{c.rate}</p>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <Bullets items={CHILDREN_NOTES} />
            </div>
          </Accordion>

          <Accordion title="Condizioni di cancellazione" icon="info">
            <Bullets items={CANCELLATION} />
          </Accordion>

          {NOTES.map((n) => (
            <Accordion key={n.title} title={n.title} icon="info">
              <Bullets items={n.items} />
            </Accordion>
          ))}
        </div>
      </div>
    </section>
  );
}

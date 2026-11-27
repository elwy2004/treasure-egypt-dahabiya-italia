"use client";

import { useEffect, useRef, useState } from "react";
import { DAYS } from "@/data/trip";
import DayCard from "./DayCard";

export default function Itinerary() {
  const [active, setActive] = useState(DAYS[0].id);
  const railRef = useRef<HTMLUListElement>(null);

  // Scroll-spy: highlight the day currently crossing the upper third of the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    DAYS.forEach((d) => {
      const el = document.getElementById(d.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Keep the active pill visible in the horizontal rail on small screens.
  useEffect(() => {
    const rail = railRef.current;
    const pill = rail?.querySelector<HTMLElement>(`[data-day="${active}"]`);
    if (rail && pill) {
      rail.scrollTo({ left: pill.offsetLeft - rail.clientWidth / 2 + pill.clientWidth / 2, behavior: "smooth" });
    }
  }, [active]);

  return (
    <section id="programma" aria-labelledby="programma-title" className="bg-linen">
      <div className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-10 lg:pt-32">
        <div className="reveal max-w-3xl">
          <p className="eyebrow text-terracotta">Il programma, giorno per giorno</p>
          <h2 id="programma-title" className="mt-4 font-serif text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            Dal tempio di Karnak <em className="text-terracotta">alle Piramidi</em>
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone">
            Otto giorni da sfogliare con calma. Toccate un giorno qui sotto per raggiungerlo subito.
          </p>
        </div>
      </div>

      <nav
        aria-label="Vai al giorno"
        className="sticky top-16 z-30 mt-10 border-y border-line bg-linen/95 backdrop-blur lg:top-20"
      >
        <ul ref={railRef} className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:justify-between lg:px-10">
          {DAYS.map((d) => {
            const on = d.id === active;
            return (
              <li key={d.id} className="shrink-0">
                <a
                  href={`#${d.id}`}
                  data-day={d.id}
                  aria-current={on ? "step" : undefined}
                  className={`flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                    on ? "border-terracotta bg-terracotta text-linen" : "border-line text-ink/75 hover:border-terracotta hover:text-terracotta"
                  }`}
                >
                  <span className="font-serif text-lg leading-none">{String(d.n).padStart(2, "0")}</span>
                  <span className="hidden whitespace-nowrap sm:inline">{d.route[0]}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <ol className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-10 lg:pb-32">
        {DAYS.map((d, i) => (
          <DayCard key={d.id} day={d} flip={i % 2 === 1} last={i === DAYS.length - 1} />
        ))}
      </ol>
    </section>
  );
}

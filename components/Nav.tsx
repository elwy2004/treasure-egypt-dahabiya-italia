"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#benvenuti", label: "Benvenuti" },
  { href: "#programma", label: "Programma" },
  { href: "#highlights", label: "Momenti" },
  { href: "#soggiorni", label: "Soggiorni" },
  { href: "#informazioni", label: "Informazioni" },
  { href: "#contatti", label: "Contatti" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid || open ? "bg-ivory/95 shadow-[0_1px_0_var(--color-line)] backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav aria-label="Navigazione principale" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-10">
        <a href="#top" className="flex items-center gap-3" aria-label="Treasure Egypt Tours, torna all'inizio">
          <span className={`rounded-md px-2 py-1 transition ${solid || open ? "" : "bg-linen/95"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/treasure-logo.png" alt="Treasure Egypt Tours" className="h-7 w-auto lg:h-8" width={106} height={35} />
          </span>
        </a>
        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`eyebrow transition-colors ${solid ? "text-ink/70 hover:text-terracotta" : "text-linen/90 hover:text-linen"}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="https://treasure-egypt-dahabiya-usa.vercel.app/"
          onClick={() => { try { localStorage.removeItem("te-lang"); } catch {} }}
          aria-label="English version"
          className={`ml-auto mr-2 rounded-full border px-3 py-1.5 text-xs font-semibold tracking-widest transition-colors lg:order-last lg:ml-8 lg:mr-0 ${
            solid || open ? "border-line text-ink/70 hover:border-terracotta hover:text-terracotta" : "border-linen/50 text-linen hover:bg-linen hover:text-ink"
          }`}
        >
          EN
        </a>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          className={`flex h-11 w-11 items-center justify-center rounded-full lg:hidden ${solid || open ? "text-ink" : "text-linen"}`}
        >
          <span className="sr-only">{open ? "Chiudi il menu" : "Apri il menu"}</span>
          <span className="relative block h-3 w-6">
            <span className={`absolute left-0 h-px w-6 bg-current transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-px w-6 bg-current transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>
      <div id="menu-mobile" hidden={!open} className="border-t border-line bg-ivory lg:hidden">
        <ul className="px-4 py-3">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-3 font-serif text-2xl text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

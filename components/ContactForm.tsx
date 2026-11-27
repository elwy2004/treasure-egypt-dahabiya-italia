"use client";

import { useState } from "react";
import { BRAND } from "@/data/trip";
import Icon from "./Icon";

// Web3Forms emails each submission to the inbox the access key was registered
// with — info@treasureegypttours.com. The key is public by design (client-side
// submit). File uploads are a Web3Forms Pro feature, so the form is text-only.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "eae67045-956e-411f-a510-c2a32c4d7c09";
const ENDPOINT = "https://api.web3forms.com/submit";

const field =
  "mt-2 block w-full rounded-xl border border-line bg-linen px-4 py-3 text-base text-ink placeholder:text-stone/60 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/20";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setError("");
    setSending(true);
    try {
      const data = new FormData(form);
      data.append("access_key", ACCESS_KEY);
      const res = await fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || "Invio non riuscito");
      form.reset();
      setSent(true);
    } catch {
      setError(`Non siamo riusciti a inviare il modulo. Riprovate tra poco oppure scriveteci a ${BRAND.email}.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contatti" aria-labelledby="contatti-title" className="border-t border-line bg-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-32">
        <div className="reveal lg:col-span-5">
          <p className="eyebrow text-terracotta">Restiamo in contatto</p>
          <h2 id="contatti-title" className="mt-4 font-serif text-4xl leading-[1.08] sm:text-5xl">
            Lasciateci i vostri <em>recapiti</em>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-stone">
            Compilate il modulo con i vostri recapiti: il team di {BRAND.name} vi ricontatterà al più presto.
          </p>
          <p className="mt-8 flex items-center gap-3 text-sm text-stone">
            <Icon name="mail" className="h-4 w-4 text-terracotta" />
            Oppure scriveteci a{" "}
            <a href={`mailto:${BRAND.email}`} className="text-ink underline decoration-line underline-offset-4 hover:text-terracotta">
              {BRAND.email}
            </a>
          </p>
        </div>

        <div className="reveal lg:col-span-7">
          {sent ? (
            <div role="status" className="rounded-3xl border border-line bg-linen p-8 sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-olive/10 text-olive">
                <Icon name="check" className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-serif text-3xl">Grazie, abbiamo ricevuto i vostri dati</h3>
              <p className="mt-3 leading-relaxed text-stone">Vi ricontatteremo al più presto.</p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-8 text-sm font-semibold text-terracotta underline underline-offset-4"
              >
                Invia un altro modulo
              </button>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="rounded-3xl border border-line bg-linen/60 p-6 sm:p-10"
            >
              <input type="hidden" name="subject" value="Nuovo contatto – Programma dahabiya Luxor e Assuan" />
              <input type="hidden" name="from_name" value="Sito Treasure Egypt – Italia" />
              <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block sm:col-span-2">
                  <span className="text-sm font-semibold">Nome e cognome *</span>
                  <input name="Nome" required autoComplete="name" className={field} placeholder="Mario Rossi" />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold">Telefono *</span>
                  <input name="Telefono" type="tel" required autoComplete="tel" inputMode="tel" pattern="[0-9+()\s.\-]{6,}" className={field} placeholder="+39 333 123 4567" />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold">Email *</span>
                  <input name="email" type="email" required autoComplete="email" className={field} placeholder="mario@esempio.it" />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-sm font-semibold">Azienda e ruolo *</span>
                  <input name="Azienda e ruolo" required autoComplete="organization-title" className={field} placeholder="es. Direttore commerciale, Agenzia Viaggi Rossi" />
                </label>

              </div>

              {error && (
                <p role="alert" className="mt-6 rounded-xl bg-terracotta/10 px-4 py-3 text-sm text-terracotta-dark">
                  {error}
                </p>
              )}
              <p className="mt-6 text-xs leading-relaxed text-stone">
                Inviando il modulo acconsentite a essere ricontattati da {BRAND.name} in merito a questo viaggio.
              </p>
              <button
                type="submit"
                disabled={sending}
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-terracotta px-8 py-3 text-sm font-semibold text-linen transition-colors hover:bg-terracotta-dark disabled:opacity-60 sm:w-auto"
              >
                <Icon name="mail" className="h-4 w-4" />
                {sending ? "Invio in corso…" : "Invia"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

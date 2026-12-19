import React from "react";
import { ButtonLink } from "../ui/Button";
import { ArrowRightIcon, CheckIcon } from "../ui/icons";

interface Stat {
  value: string;
  label: string;
}

const stats: readonly Stat[] = [
  { value: "75+", label: "anni di esperienza" },
  { value: "500+", label: "strumenti validati" },
  { value: "20", label: "paesi in Europa e LatAm" },
];

const highlights = [
  "Norme italiane aggiornate",
  "Scoring digitale incluso",
  "Crediti ECM sui corsi",
];

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-linear-to-br from-primary via-[#163f70] to-ink text-white"
    >
      {/* Decorazioni */}

      <div
        aria-hidden="true"
        className="absolute -top-32 -right-24 -z-10 size-112 rounded-full bg-accent/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -left-20 -z-10 size-96 rounded-full bg-accent/20 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.25fr_1fr] lg:px-8 lg:py-28">
        <div className="animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide ring-1 ring-white/20">
            <span
              className="size-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            Catalogo 2027 · Nuove edizioni disponibili
          </p>
          <h1
            id="hero-title"
            className="mt-6 text-4xl leading-[1.08] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Dove la scienza <span className="text-accent">incontra</span> le
            persone
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Test psicologici validati e corsi di formazione per psicologi,
            scuole e organizzazioni. Tutto ciò che serve per una valutazione
            affidabile, in un unico posto.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#catalogo" variant="light" size="lg">
              Esplora il catalogo
              <ArrowRightIcon width={18} height={18} />
            </ButtonLink>
            <ButtonLink href="#formazione" variant="outline-light" size="lg">
              Scopri la formazione
            </ButtonLink>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <CheckIcon width={16} height={16} className="text-accent" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <dl className="grid grid-cols-3 gap-3 sm:gap-4 lg:grid-cols-1">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className="animate-fade-up rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/15 backdrop-blur-sm sm:p-6 lg:flex lg:items-center lg:gap-5"
              style={{ animationDelay: `${150 + i * 100}ms` }}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-3xl font-extrabold text-accent sm:text-4xl lg:w-28">
                {s.value}
              </dd>
              <dd
                className="mt-1 text-xs text-white/80 sm:text-sm lg:mt-0"
                aria-hidden="true"
              >
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

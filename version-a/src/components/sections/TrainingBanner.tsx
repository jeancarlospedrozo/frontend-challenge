"use client";

import { useCatalog } from "@/src/context/CatalogContext";
import { ArrowRightIcon, CalendarIcon, PinIcon, PlayIcon } from "../ui/icons";
import { Button } from "../ui/Button";
import { scrollToCatalog } from "@/src/lib/scroll";

const points = [
  { Icon: PlayIcon, text: "Corsi online con lezioni on demand" },
  { Icon: PinIcon, text: "Workshop in presenza a Firenze e Milano" },
  { Icon: CalendarIcon, text: "Nuove edizioni ogni mese" },
];

export function TrainingBanner() {
  const { setCategory, setQuery } = useCatalog();

  return (
    <section
      id="formazione"
      aria-labelledby="formazione-title"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="relative isolate overflow-hidden rounded-3xl bg-white p-8 shadow-card ring-1 ring-slate-900/5 sm:p-12 lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-12">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-accent/15 blur-2xl"
        />
        <div>
          <p className="text-sm font-bold tracking-wider text-accent-strong uppercase">
            Formazione
          </p>
          <h2
            id="formazione-title"
            className="mt-2 text-3xl font-extrabold tracking-tight"
          >
            Aggiorna le tue competenze con i nostri esperti
          </h2>
          <p className="mt-3 text-ink-muted">
            Percorsi pratici sull&apos;uso dei test, dalla somministrazione
            all&apos;interpretazione, pensati per chi lavora ogni giorno in
            ambito clinico, scolastico e organizzativo.
          </p>
          <Button
            className="mt-6"
            onClick={() => {
              setQuery("");
              setCategory("formazione");
              scrollToCatalog();
            }}
          >
            Vedi i corsi in partenza
            <ArrowRightIcon width={18} height={18} />
          </Button>
        </div>
        <ul className="mt-8 space-y-3 lg:mt-0">
          {points.map(({ Icon, text }) => (
            <li
              key={text}
              className="flex items-center gap-3 rounded-xl bg-surface p-4 text-sm font-semibold"
            >
              <span className="grid size-9 place-items-center rounded-lg bg-white text-primary shadow-sm">
                <Icon width={18} height={18} />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

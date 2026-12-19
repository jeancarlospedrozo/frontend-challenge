import { levelDescriptions } from "../catalog/LevelBadge";

const levels = (
  Object.keys(levelDescriptions) as (keyof typeof levelDescriptions)[]
).map((level) => ({
  level,
  text: levelDescriptions[level],
}));

export function Resources() {
  return (
    <section
      id="risorse"
      aria-labelledby="risorse-title"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="max-w-2xl">
        <p className="text-sm font-bold tracking-wider text-accent-strong uppercase">
          Risorse
        </p>
        <h2
          id="risorse-title"
          className="mt-2 text-3xl font-extrabold tracking-tight"
        >
          Chi può acquistare i test?
        </h2>
        <p className="mt-3 text-ink-muted">
          Ogni test riporta il livello di qualifica richiesto, così sai subito
          se puoi acquistarlo. Lo trovi su ogni scheda del catalogo.
        </p>
      </div>
      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {levels.map(({ level, text }) => (
          <li
            key={level}
            className="rounded-2xl bg-white p-6 shadow-card ring-1 ring-slate-900/5"
          >
            <span className="grid size-12 place-items-center rounded-xl bg-linear-to-br from-primary to-ink text-xl font-extrabold text-white">
              {level}
            </span>
            <h3 className="mt-4 font-bold">Livello {level}</h3>
            <p className="mt-1 text-sm text-ink-muted">{text}.</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

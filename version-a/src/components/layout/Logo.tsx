export interface LogoProps {
  tone?: "dark" | "light";
  className?: string;
}

export function Logo({ tone = "dark", className = "" }: LogoProps) {
  const text = tone === "dark" ? "text-ink" : "text-white";
  return (
    <a
      href="#top"
      className={`group inline-flex items-center gap-2.5 rounded-lg ${className}`}
      aria-label="Giunti Psychometrics – torna all'inizio"
    >
      <span className={`flex flex-col leading-none ${text}`}>
        <span className="text-[1.05rem] font-extrabold tracking-tight">
          Giunti
        </span>
        <span className="text-[0.68rem] font-semibold tracking-[0.18em] uppercase opacity-80">
          Psychometrics
        </span>
      </span>
    </a>
  );
}

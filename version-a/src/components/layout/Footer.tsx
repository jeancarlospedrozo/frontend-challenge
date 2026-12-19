import { COPYRIGHT_YEAR, footerColumns } from "@/src/data/navigation";
import { MailIcon, PhoneIcon } from "../ui/icons";
import { SocialIcons } from "../ui/SocialIcons";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-white" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Informazioni sul sito
      </h2>
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)] lg:px-8">
        <div className="space-y-5">
          <Logo tone="light" />
          <p className="max-w-xs text-sm leading-relaxed text-white/75">
            Da oltre 75 anni sviluppiamo strumenti di valutazione psicologica e
            formazione per i professionisti in Europa e America Latina.
          </p>
          <ul className="space-y-2 text-sm text-white/85">
            <li className="flex items-center gap-2">
              <MailIcon width={16} height={16} className="text-accent" />
              <a href="mailto:info@example.it" className="hover:underline">
                info@example.it
              </a>
            </li>
            <li className="flex items-center gap-2">
              <PhoneIcon width={16} height={16} className="text-accent" />
              <a href="tel:+390550000000" className="hover:underline">
                055 000 0000
              </a>
            </li>
          </ul>
          <SocialIcons />
        </div>

        {footerColumns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="text-sm font-bold tracking-wider text-accent uppercase">
              {col.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/80 transition hover:text-white hover:underline underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {COPYRIGHT_YEAR} Giunti Psychometrics S.r.l. Tutti i diritti
            riservati.
          </p>
          <p>Progetto dimostrativo · Dati e prodotti fittizi</p>
        </div>
      </div>
    </footer>
  );
}

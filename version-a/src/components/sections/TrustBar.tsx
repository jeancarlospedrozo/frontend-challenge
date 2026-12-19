import React, { ComponentType, SVGProps } from "react";
import { HelpIcon, LockIcon, ShieldIcon, TruckIcon } from "../ui/icons";

interface TrustItem {
  title: string;
  text: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}

const items: readonly TrustItem[] = [
  {
    title: "Test validati",
    text: "Norme su campioni italiani",
    Icon: ShieldIcon,
  },
  {
    title: "Spedizione gratuita",
    text: "Per ordini oltre 50,00 €",
    Icon: TruckIcon,
  },
  {
    title: "Pagamenti sicuri",
    text: "Carta, bonifico, PayPal",
    Icon: LockIcon,
  },
  {
    title: "Assistenza dedicata",
    text: "Esperti a tua disposizione",
    Icon: HelpIcon,
  },
];

export function TrustBar() {
  return (
    <section
      aria-label="I nostri vantaggi"
      className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-slate-200/70 shadow-card ring-1 ring-slate-900/5 lg:grid-cols-4">
        {items.map(({ title, text, Icon }) => (
          <li
            key={title}
            className="flex items-center gap-3 bg-white p-4 sm:gap-4 sm:p-5"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary sm:size-11">
              <Icon width={20} height={20} />
            </span>
            <span>
              <span className="block text-sm font-bold">{title}</span>
              <span className="block text-xs text-ink-muted">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

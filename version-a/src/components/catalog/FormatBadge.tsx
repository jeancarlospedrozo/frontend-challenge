import { ProductFormat } from "@/src/types/product";
import React, { ComponentType, SVGProps } from "react";
import { BookIcon, MonitorIcon, PinIcon, PlayIcon } from "../ui/icons";

const styles: Record<
  ProductFormat,
  { className: string; Icon: ComponentType<SVGProps<SVGSVGElement>> }
> = {
  Cartaceo: {
    className: "text-amber-800 [--dot:var(--color-amber-500)]",
    Icon: BookIcon,
  },
  Digitale: {
    className: "text-sky-800 [--dot:var(--color-sky-500)]",
    Icon: MonitorIcon,
  },
  "Corso online": {
    className: "text-violet-800 [--dot:var(--color-violet-500)]",
    Icon: PlayIcon,
  },
  "In presenza": {
    className: "text-emerald-800 [--dot:var(--color-emerald-500)]",
    Icon: PinIcon,
  },
};

export interface FormatBadgeProps {
  format: ProductFormat;
  className?: string;
}

export default function FormatBadge({ format, className }: FormatBadgeProps) {
  const { className: tone, Icon } = styles[format];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-white/95 py-1 pr-3 pl-1 text-xs font-bold shadow-sm ring-1 ring-black/5 backdrop-blur ${tone} ${className}`}
    >
      <span className="grid size-5 place-items-center rounded-full bg-[var(--dot)] text-white">
        <Icon width={12} height={12} strokeWidth={2.5} />
      </span>
      <span className="sr-only">Formato: </span>
      {format}
    </span>
  );
}

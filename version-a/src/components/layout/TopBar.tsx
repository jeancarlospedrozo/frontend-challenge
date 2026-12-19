import { TruckIcon } from "../ui/icons";

export function TopBar() {
  return (
    <div className="bg-ink text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-xs font-medium sm:justify-between sm:px-6 lg:px-8">
        <p className="flex items-center gap-2">
          <TruckIcon width={16} height={16} className="text-accent" />
          Spedizione gratuita per ordini superiori a 50,00 €
        </p>
        <p className="hidden text-white/80 sm:block">
          Assistenza:{" "}
          <a
            href="tel:+390550000000"
            className="font-semibold text-white underline-offset-2 hover:underline"
          >
            055 000 0000
          </a>{" "}
          · Lun–Ven 9–18
        </p>
      </div>
    </div>
  );
}

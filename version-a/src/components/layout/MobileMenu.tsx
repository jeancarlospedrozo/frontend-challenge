"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CloseIcon, MenuIcon, UserIcon } from "../ui/icons";
import { mainNav } from "@/src/data/navigation";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onResize = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [open]);
  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Chiudi menu" : "Apri menu"}
        className="grid size-10 place-items-center rounded-full text-ink transition hover:bg-primary-50"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      <div
        id={panelId}
        ref={panelRef}
        hidden={!open}
        className="absolute inset-x-0 top-full border-t border-slate-200 bg-white shadow-xl"
      >
        <nav
          aria-label="Navigazione mobile"
          className="mx-auto max-w-7xl px-4 py-4 sm:px-6"
        >
          <ul className="grid gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-semibold text-ink hover:bg-primary-50 hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary font-semibold text-white sm:hidden"
          >
            <UserIcon width={18} height={18} />
            Accedi
          </button>
        </nav>
      </div>
    </div>
  );
}

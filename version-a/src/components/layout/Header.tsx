"use client";

import { useCatalog } from "@/src/context/CatalogContext";
import { mainNav } from "@/src/data/navigation";
import { scrollToCatalog } from "@/src/lib/scroll";
import React, { useEffect, useState } from "react";
import { SearchInput } from "../ui/SearchInput";
import { Logo } from "./Logo";
import { UserIcon } from "../ui/icons";
import { CartButton } from "../cart/CartButton";
import { MobileMenu } from "./MobileMenu";

export default function Header() {
  const { query, setQuery } = useCatalog();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (value: string) => {
    const wasEmpty = query.trim() === "";
    setQuery(value);
    if (wasEmpty && value.trim() !== "")
      scrollToCatalog({ onlyIfHidden: true });
  };

  const search = (
    <SearchInput
      value={query}
      onChange={handleSearch}
      onSubmit={() => scrollToCatalog()}
    />
  );
  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white/90 backdrop-blur-md transition-shadow supports-backdrop-filter:bg-white/80 ${
        scrolled
          ? "border-slate-200 shadow-[0_6px_24px_-12px_rgb(15_45_82/0.25)]"
          : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        <Logo className="shrink-0" />

        <nav aria-label="Navigazione principale" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative rounded-full px-3.5 py-2 text-sm font-semibold text-ink/80 transition hover:bg-primary-50 hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto hidden w-full max-w-xs md:block xl:max-w-sm">
          {search}
        </div>

        <div className="ml-auto flex items-center gap-1.5 md:ml-0">
          <button
            type="button"
            className="hidden h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold text-primary ring-1 ring-primary/25 ring-inset transition hover:bg-primary-50 sm:inline-flex"
          >
            <UserIcon width={18} height={18} />
            Accedi
          </button>
          <CartButton />
          <MobileMenu />
        </div>
      </div>

      <div className="px-4 pb-3 sm:px-6 md:hidden">{search}</div>
    </header>
  );
}

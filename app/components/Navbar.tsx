"use client";
import React from "react";
import type { Lang } from "../page";

interface NavbarProps {
  lang: Lang;
  setLang: React.Dispatch<React.SetStateAction<Lang>>;
  t: { nav: { name: string; id: string }[]; switchTo: string; hero: { name: string } };
}

const Navbar = ({ lang, setLang, t }: NavbarProps) => (
  <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
    <div className="mx-auto max-w-5xl px-5 py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
      <a href="#Home" className="font-bold text-lg tracking-tight">{t.hero.name}</a>
      <nav aria-label={lang === "ar" ? "التنقل" : "Main"} className="order-3 sm:order-2 w-full sm:w-auto">
        <ul className="flex items-center gap-5 text-sm text-muted">
          {t.nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className="py-1 hover:text-ink hover:underline underline-offset-4">{n.name}</a>
            </li>
          ))}
        </ul>
      </nav>
      <button
        type="button"
        onClick={() => setLang(lang === "ar" ? "en" : "ar")}
        className="order-2 sm:order-3 text-sm border border-line rounded-md px-3 py-1 hover:border-ink"
        aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
      >
        {t.switchTo}
      </button>
    </div>
  </header>
);

export default Navbar;

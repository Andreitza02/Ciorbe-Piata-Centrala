"use client";

import { Menu, Soup, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["Acasă", "#acasa"], ["Meniu", "#meniu"], ["Despre noi", "#despre"],
  ["Galerie", "#galerie"], ["Locație", "#locatie"], ["Contact", "#contact"]
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="section-shell pt-4 sm:pt-6">
        <div className="flex h-[68px] items-center justify-between rounded-2xl border border-white/30 bg-[#fffaf1]/90 px-4 shadow-lg shadow-stone-900/5 backdrop-blur-md sm:px-5">
          <a href="#acasa" className="flex items-center gap-2.5" aria-label="Ciorbe Piața Centrală — Acasă">
            <span className="grid size-9 place-items-center rounded-xl bg-paprika text-white shadow-md shadow-paprika/25"><Soup size={20} /></span>
            <span className="font-display text-lg font-bold leading-[.9] tracking-tight">Ciorbe<br/><span className="text-sm text-paprika">Piața Centrală</span></span>
          </a>
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Navigație principală">
            {links.map(([label, href]) => <a key={href} href={href} className="text-sm font-bold text-stone-600 transition hover:text-paprika">{label}</a>)}
          </nav>
          <a href="#meniu" className="button-primary hidden min-h-10 px-4 py-2 sm:inline-flex">Vezi meniul</a>
          <button type="button" className="grid size-10 place-items-center rounded-xl text-ink transition hover:bg-orange-50 lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Închide meniul" : "Deschide meniul"} aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <div className={`origin-top overflow-hidden transition-all duration-300 lg:hidden ${open ? "mt-2 max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
          <nav className="rounded-2xl border border-stone-200 bg-[#fffaf1] p-3 shadow-soft" aria-label="Navigație mobilă">
            {links.map(([label, href]) => <a key={href} href={href} onClick={close} className="block rounded-xl px-4 py-3 text-sm font-bold text-stone-700 transition hover:bg-orange-50 hover:text-paprika">{label}</a>)}
          </nav>
        </div>
      </div>
    </header>
  );
}

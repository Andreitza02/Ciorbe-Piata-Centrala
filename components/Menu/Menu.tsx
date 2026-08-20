"use client";

import Image from "next/image";
import { Check, Plus, ShoppingBag } from "lucide-react";
import { useMemo, useState } from "react";
import { menuCategories, menuItems } from "@/data/menu";
import type { MenuCategory } from "@/types";
import { Reveal } from "@/components/ui/Reveal";

export function Menu() {
  const [category, setCategory] = useState<MenuCategory>("Ciorbe");
  const [added, setAdded] = useState<string | null>(null);
  const items = useMemo(() => menuItems.filter((item) => item.category === category), [category]);
  const addItem = (id: string) => {
    setAdded(id);
    window.setTimeout(() => setAdded(null), 1500);
  };
  return (
    <section id="meniu" className="relative bg-[#f7ead7] py-20 sm:py-28">
      <div className="pointer-events-none absolute left-0 top-0 h-40 w-full bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,.72),transparent_70%)]" />
      <div className="section-shell relative">
        <Reveal className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div><span className="eyebrow">Meniu</span><h2 className="section-title mt-5">Alege ce îți face poftă.</h2><p className="section-copy">Un exemplu vizual al meniului. Produsele, descrierile și prețurile de mai jos sunt <strong>date demonstrative</strong>, nu oferta verificată a restaurantului.</p></div>
          <div className="flex items-center gap-2 rounded-2xl bg-white/70 px-4 py-3 text-sm text-stone-600"><ShoppingBag size={18} className="text-paprika"/><span>Adăugarea este demonstrativă</span></div>
        </Reveal>
        <div className="mt-9 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
          {menuCategories.map((item) => <button type="button" key={item} onClick={() => setCategory(item)} className={`shrink-0 rounded-full px-5 py-3 text-sm font-extrabold transition ${category === item ? "bg-paprika text-white shadow-lg shadow-paprika/20" : "border border-stone-200 bg-white text-stone-600 hover:border-saffron/50 hover:text-paprika"}`}>{item}</button>)}
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item, index) => (
            <article key={item.id} className="group overflow-hidden rounded-[1.4rem] border border-white bg-[#fffdf8] p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft" style={{ transitionDelay: `${index * 35}ms` }}>
              <div className="flex min-h-[150px] gap-4">
                {item.image ? <div className="relative w-[118px] shrink-0 overflow-hidden rounded-xl"><Image fill sizes="118px" src={item.image} className="object-cover transition duration-500 group-hover:scale-110" alt={`${item.name}, fotografie demonstrativă`} /></div> : <div className="grid w-[86px] shrink-0 place-items-center rounded-xl bg-[#f7ead7] text-4xl">🥣</div>}
                <div className="flex min-w-0 flex-1 flex-col py-1 pr-1"><div className="flex items-start justify-between gap-3"><h3 className="font-display text-xl font-bold leading-6 text-ink">{item.name}</h3><span className="shrink-0 text-sm font-extrabold text-paprika">{item.price} lei</span></div><p className="mt-2 text-sm leading-5 text-stone-500">{item.description}</p><div className="mt-auto flex items-center justify-between"><span className="text-[10px] font-bold uppercase tracking-wider text-saffron">Demo</span><button type="button" onClick={() => addItem(item.id)} className={`grid size-9 place-items-center rounded-full transition ${added === item.id ? "bg-sage text-white" : "bg-[#fff1dc] text-paprika hover:bg-paprika hover:text-white"}`} aria-label={`Adaugă ${item.name} demonstrativ`}>{added === item.id ? <Check size={17}/> : <Plus size={18}/>}</button></div></div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-stone-500">Pentru publicare: actualizează <code className="rounded bg-white px-1.5 py-1 text-stone-700">data/menu.ts</code> cu datele validate ale restaurantului.</p>
      </div>
    </section>
  );
}

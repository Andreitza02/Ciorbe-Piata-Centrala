"use client";

import { MapPin, Phone, UtensilsCrossed } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { mapLinks } from "@/lib/maps/links";

export function MobileActions() {
  return <nav aria-label="Acțiuni rapide" className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-3 overflow-hidden rounded-2xl border border-white/30 bg-[#fffaf1]/95 p-1 shadow-lift backdrop-blur lg:hidden">{restaurant.phone ? <a href={`tel:${restaurant.phone}`} className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-extrabold text-ink transition hover:bg-orange-50"><Phone size={18} className="text-paprika"/>Sună</a> : <button type="button" disabled title="Telefon indisponibil până la verificare" className="flex min-h-14 cursor-not-allowed flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-extrabold text-stone-400"><Phone size={18}/>Sună</button>}<a href="#meniu" className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-extrabold text-ink transition hover:bg-orange-50"><UtensilsCrossed size={18} className="text-paprika"/>Meniu</a><a href={mapLinks.directions} target="_blank" rel="noreferrer" className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-extrabold text-ink transition hover:bg-orange-50"><MapPin size={18} className="text-paprika"/>Locație</a></nav>;
}

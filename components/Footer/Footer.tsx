import { Soup } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { mapLinks } from "@/lib/maps/links";

export function Footer() {
  return <footer className="border-t border-stone-200 bg-[#fffaf1] pb-24 pt-10 sm:pb-10"><div className="section-shell flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><div className="flex items-center gap-2"><span className="grid size-8 place-items-center rounded-lg bg-paprika text-white"><Soup size={17}/></span><span className="font-display text-lg font-bold">Ciorbe Piața Centrală</span></div><p className="mt-3 text-xs text-stone-500">© {new Date().getFullYear()} Ciorbe Piața Centrală · Strada Movilei, Galați</p></div><div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-stone-500"><a className="transition hover:text-paprika" href="#meniu">Meniu</a><a className="transition hover:text-paprika" href="#locatie">Locație</a><a className="transition hover:text-paprika" href={mapLinks.exactGoogleMaps} target="_blank" rel="noreferrer">Google Maps</a><span className="text-stone-400">Date de localizare verificate</span></div></div></footer>;
}

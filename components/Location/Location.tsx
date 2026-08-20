import { Compass, ExternalLink, MapPinned, Navigation } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { mapLinks } from "@/lib/maps/links";
import { Map } from "@/components/Map/Map";
import { Reveal } from "@/components/ui/Reveal";

export function Location() {
  return (
    <section id="locatie" className="bg-[#f7ead7] py-20 sm:py-28">
      <div className="section-shell">
        <Reveal className="mb-9"><span className="eyebrow"><MapPinned size={14}/> Locație</span><h2 className="section-title mt-5">Ne găsești în Galați.</h2><p className="section-copy">Un loc ușor de reperat în zona Pieței Centrale. Deschide harta pentru traseul exact.</p></Reveal>
        <div className="overflow-hidden rounded-[2rem] bg-white shadow-soft lg:grid lg:grid-cols-[.85fr_1.15fr]">
          <Reveal className="p-7 sm:p-10"><div className="grid size-12 place-items-center rounded-2xl bg-[#fff1dc] text-paprika"><Compass size={23}/></div><h3 className="mt-6 font-display text-4xl font-bold leading-9 tracking-tight text-ink">{restaurant.name}</h3><address className="mt-5 not-italic text-lg font-semibold leading-8 text-stone-600">{restaurant.address.street}<br/>{restaurant.address.locality}, {restaurant.address.country}</address><div className="mt-8 rounded-2xl border border-orange-100 bg-[#fffaf1] p-4"><p className="text-[10px] font-bold uppercase tracking-[.16em] text-stone-500">Coordonate verificate</p><p className="mt-1 font-mono text-sm font-bold text-ink">{restaurant.coordinates.latitude}, {restaurant.coordinates.longitude}</p></div><div className="mt-6 grid gap-3"><a href={mapLinks.exactGoogleMaps} target="_blank" rel="noreferrer" className="button-primary"><ExternalLink size={18}/> Deschide în Google Maps</a><a href={mapLinks.directions} target="_blank" rel="noreferrer" className="button-secondary"><Navigation size={18}/> Navighează până aici</a></div></Reveal>
          <div className="min-h-[400px] bg-[#f4e6d2]"><Map /></div>
        </div>
        <p className="mt-4 text-center text-xs text-stone-500">Harta folosește OpenStreetMap până când este configurată cheia Google Maps. Poziția este fixată la coordonatele furnizate.</p>
      </div>
    </section>
  );
}

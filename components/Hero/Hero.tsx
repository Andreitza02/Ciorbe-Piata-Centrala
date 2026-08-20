import Image from "next/image";
import { ArrowDown, MapPin, Phone, Route, UtensilsCrossed } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { mapLinks } from "@/lib/maps/links";

export function Hero() {
  return (
    <section id="acasa" className="relative isolate min-h-[760px] overflow-hidden bg-ink pt-28 text-white sm:min-h-[790px]">
      <Image priority fill sizes="100vw" className="object-cover object-center opacity-70" src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=2000&q=85" alt="Bol de ciorbă, fotografie de prezentare" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#281913]/95 via-[#382018]/75 to-[#281913]/25" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#fffaf1] to-transparent" />
      <div className="section-shell relative z-10 flex min-h-[630px] items-center pb-20 pt-14 sm:min-h-[670px] sm:pt-20">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold tracking-wide text-orange-100 backdrop-blur-sm"><span className="size-2 rounded-full bg-[#f8b255]"/> Braserie · Galați</div>
          <h1 className="font-display text-5xl font-bold leading-[.92] tracking-[-.055em] text-white sm:text-7xl lg:text-8xl">Ciorbe<br/><span className="text-[#f3b55b]">Piața Centrală</span></h1>
          <p className="mt-7 max-w-xl text-xl font-semibold leading-8 text-orange-50 sm:text-2xl">🥣 Ciorbe gustoase, fierbinți și făcute cu suflet</p>
          <p className="mt-4 max-w-xl text-sm leading-6 text-orange-100/85 sm:text-base">Un popas pentru gusturi românești simple și consistente, chiar în zona Pieței Centrale din Galați.</p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#fffaf1]/12 px-3 py-2 text-sm font-bold text-orange-50 backdrop-blur"><MapPin size={17} className="text-[#f3b55b]"/> {restaurant.address.street}, {restaurant.address.locality}</div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#meniu" className="button-primary bg-[#d95732] hover:bg-[#b94326]"><UtensilsCrossed size={18}/> Vezi meniul</a>
            <a href={mapLinks.directions} target="_blank" rel="noreferrer" className="button-secondary border-white/20 bg-white/10 text-white hover:border-white/50 hover:bg-white/20"><Route size={18}/> Cum ajungi?</a>
            {restaurant.phone ? <a href={`tel:${restaurant.phone}`} className="button-secondary border-white/20 bg-white/10 text-white hover:border-white/50 hover:bg-white/20"><Phone size={18}/> Sună acum</a> : <button type="button" disabled title="Telefonul restaurantului nu a fost verificat încă" className="inline-flex min-h-12 cursor-not-allowed items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-extrabold text-white/50" aria-describedby="phone-unavailable"><Phone size={18}/> Sună acum</button>}
          </div>
          {!restaurant.phone && <p id="phone-unavailable" className="mt-2 text-xs text-orange-100/65">Butonul de apel va deveni activ când va fi adăugat un număr verificat.</p>}
        </div>
      </div>
      <a href="#despre" className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-ink/60 sm:flex"><ArrowDown size={16}/> Descoperă</a>
    </section>
  );
}

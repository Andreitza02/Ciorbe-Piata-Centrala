import Image from "next/image";
import { Heart, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="despre" className="bg-cream py-20 sm:py-28">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md lg:order-2 lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft">
            <Image fill sizes="(min-width: 1024px) 42vw, 90vw" className="object-cover" src="https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1100&q=85" alt="Supă servită la masă, fotografie de prezentare" />
          </div>
          <div className="absolute -bottom-5 -left-5 max-w-[210px] rounded-2xl bg-paprika p-4 text-white shadow-lift sm:-left-8 sm:p-5"><Heart size={21} fill="currentColor"/><p className="mt-2 font-display text-xl font-bold leading-5">Pentru o pauză bună, în oraș.</p></div>
        </Reveal>
        <Reveal>
          <span className="eyebrow"><Sparkles size={14}/> Bun venit</span>
          <h2 className="section-title mt-5">Cald, simplu și aproape de piață.</h2>
          <p className="section-copy">Poftă de o ciorbă caldă și gustoasă? Ciorbe Piața Centrală este locul unde găsești preparate românești simple, consistente și pline de gust, chiar în zona Pieței Centrale din Galați.</p>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-stone-500">Această prezentare se bazează pe identitatea și localizarea verificate din listarea indicată. Detaliile despre preparate vor fi confirmate odată cu publicarea meniului restaurantului.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-orange-100 bg-white p-5"><span className="text-2xl">📍</span><p className="mt-3 text-sm font-extrabold text-ink">În zona Pieței Centrale</p><p className="mt-1 text-sm text-stone-500">Strada Movilei, Galați</p></div>
            <div className="rounded-2xl border border-orange-100 bg-white p-5"><span className="text-2xl">🥣</span><p className="mt-3 text-sm font-extrabold text-ink">Ciorbe & gusturi românești</p><p className="mt-1 text-sm text-stone-500">Prezentare de meniu în pregătire</p></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

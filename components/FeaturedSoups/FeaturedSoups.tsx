import Image from "next/image";
import { ArrowUpRight, Soup } from "lucide-react";
import { featuredSoups } from "@/data/menu";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedSoups() {
  return (
    <section className="bg-cream py-20 sm:py-28" aria-labelledby="featured-title">
      <div className="section-shell">
        <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><span className="eyebrow"><Soup size={14}/> Selecție</span><h2 id="featured-title" className="section-title mt-5">Ciorbe în prim-plan.</h2></div><p className="max-w-sm text-sm leading-6 text-stone-500">Selecție demonstrativă, creată pentru a arăta cum poate arăta oferta restaurantului.</p></Reveal>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {featuredSoups.map((soup, index) => <Reveal key={soup.id} className="h-full" >
            <article className="group relative h-[410px] overflow-hidden rounded-[1.75rem] bg-ink shadow-soft">
              {soup.image ? <Image fill sizes="(min-width: 768px) 33vw, 100vw" src={soup.image} className="object-cover transition duration-700 group-hover:scale-110" alt={`${soup.name}, fotografie demonstrativă`} /> : <div className="grid h-full place-items-center text-8xl">🥣</div>}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent"/>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white"><p className="text-[10px] font-bold uppercase tracking-[.17em] text-orange-200">Date demonstrative</p><div className="mt-2 flex items-end justify-between gap-4"><div><h3 className="font-display text-3xl font-bold leading-7">{soup.name}</h3><p className="mt-2 text-sm leading-5 text-orange-50/80">{soup.description}</p></div><span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-paprika transition group-hover:rotate-45"><ArrowUpRight size={19}/></span></div><p className="mt-4 text-base font-extrabold text-[#f3b55b]">{soup.price} lei</p></div>
            </article>
          </Reveal>)}
        </div>
      </div>
    </section>
  );
}

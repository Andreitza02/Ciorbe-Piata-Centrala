import Image from "next/image";
import { CheckCircle2, HeartHandshake, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function ValuePromise() {
  return (
    <section className="bg-[#fff1dc] py-20 sm:py-28" aria-labelledby="value-title">
      <div className="section-shell">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-paprika px-6 py-10 text-white shadow-lift sm:px-10 sm:py-14 lg:px-16">
          <div className="absolute inset-y-0 right-0 hidden w-[42%] lg:block">
            <Image fill sizes="42vw" className="object-cover opacity-35 mix-blend-multiply" src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=85" alt="Preparat generos, fotografie de prezentare" />
            <div className="absolute inset-0 bg-gradient-to-r from-paprika via-paprika/70 to-transparent" />
          </div>
          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[.14em] text-orange-100"><Sparkles size={14}/> O masă pe cinste</span>
            <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-2"><span className="font-display text-7xl font-bold leading-none tracking-[-.07em] sm:text-8xl">25</span><span className="pb-2 text-xl font-extrabold sm:text-2xl">de lei și pleci sătul.</span></div>
            <h2 id="value-title" className="mt-6 font-display text-4xl font-bold leading-[1.02] tracking-[-.045em] sm:text-5xl">Avem un mic avertisment, din prietenie.</h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-orange-50 sm:text-lg">Porțiile noastre sunt serioase. Suntem 100% convinși că, după felul 1, nu vei mai avea loc și pentru felul 2 — e multă mâncare, exact cum trebuie.</p>
            <div className="mt-7 flex flex-wrap gap-3 text-sm font-bold"><span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-paprika"><CheckCircle2 size={17}/> 25 lei pentru o masă sățioasă</span><span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-white"><HeartHandshake size={17}/> Vrem să pleci fericit</span></div>
            <p className="mt-5 text-xs text-orange-100/75">Fotografie de prezentare; oferta și porțiile se confirmă la locație.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

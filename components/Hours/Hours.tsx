import { CalendarClock, Info } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { Reveal } from "@/components/ui/Reveal";

export function Hours() {
  const hours = restaurant.openingHours;
  return (
    <section className="bg-cream py-20 sm:py-28" aria-labelledby="hours-title"><div className="section-shell"><Reveal className="mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-orange-100 bg-white shadow-soft"><div className="bg-paprika px-7 py-7 text-white sm:px-10"><CalendarClock size={26}/><h2 id="hours-title" className="mt-4 font-display text-4xl font-bold tracking-tight">Program</h2><p className="mt-2 text-sm text-orange-50">Te așteptăm de luni până vineri.</p></div>{hours ? <dl className="p-7 sm:p-10">{hours.map((entry) => <div key={entry.schemaDay} className="flex items-center justify-between border-b border-stone-100 py-3.5 text-sm last:border-0"><dt className="font-bold text-ink">{entry.day}</dt><dd className={`font-semibold ${entry.opens ? "text-sage" : "text-stone-500"}`}>{entry.display}</dd></div>)}</dl> : <div className="p-7 sm:p-10"><div className="flex gap-3 rounded-2xl bg-[#fff4e4] p-5 text-stone-700"><Info className="mt-0.5 shrink-0 text-saffron" size={20}/><div><p className="font-extrabold">Programul poate varia.</p><p className="mt-1 text-sm leading-6 text-stone-600">Verifică programul actual înainte de vizită. Orele nu sunt afișate până când nu sunt confirmate dintr-o sursă a restaurantului.</p></div></div><p className="mt-5 text-xs leading-5 text-stone-500">Pentru administrare: adaugă programul validat în <code className="rounded bg-stone-100 px-1.5 py-1">data/restaurant.ts</code>; el va apărea automat aici și în datele structurate.</p></div>}</Reveal></div></section>
  );
}

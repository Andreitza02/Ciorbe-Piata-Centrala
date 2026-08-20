import Image from "next/image";
import { Camera } from "lucide-react";
import { galleryImages } from "@/data/menu";
import { Reveal } from "@/components/ui/Reveal";

export function Gallery() {
  return (
    <section id="galerie" className="bg-[#2c2723] py-20 text-white sm:py-28">
      <div className="section-shell">
        <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><span className="border-white/15 bg-white/10 text-orange-200 eyebrow"><Camera size={14}/> Galerie</span><h2 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-[-.04em] sm:text-5xl">Pofta începe cu o privire.</h2></div><p className="max-w-sm text-sm leading-6 text-stone-300">Imaginile sunt fotografii de prezentare, nu fotografii ale restaurantului. Înlocuiește-le cu fotografii licențiate ale locației și preparatelor.</p></Reveal>
        <div className="mt-9 grid auto-rows-[175px] grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[155px]">
          {galleryImages.map((image, index) => <div key={image.src} className={`group relative overflow-hidden rounded-2xl ${image.span} ${index === 4 ? "col-span-2" : ""}`}><Image fill sizes="(min-width: 768px) 25vw, 50vw" src={image.src} alt={image.alt} className="object-cover transition duration-700 group-hover:scale-110" loading="lazy"/><div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition group-hover:opacity-100"/><span className="absolute bottom-3 left-3 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white opacity-0 backdrop-blur transition group-hover:opacity-100">Foto demo</span></div>)}
        </div>
      </div>
    </section>
  );
}

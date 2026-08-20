"use client";

import { MessageSquareQuote, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import type { ReviewSummary } from "@/types";
import { Stars } from "@/components/ui/Stars";
import { Reveal } from "@/components/ui/Reveal";

const demoReviews: ReviewSummary = {
  source: "demo", rating: 4.8, count: 128,
  reviews: [
    { author: "Andreea M.", rating: 5, text: "Text demonstrativ pentru modul în care poate arăta o recenzie verificată.", relativeTime: "acum 2 săptămâni", isDemo: true },
    { author: "Mihai P.", rating: 5, text: "Exemplu de conținut de dezvoltare. Nu reprezintă o recenzie reală a unui client.", relativeTime: "acum o lună", isDemo: true },
    { author: "Elena D.", rating: 4, text: "Text demonstrativ — va fi înlocuit automat cu date Google Places când integrarea este configurată.", relativeTime: "acum 2 luni", isDemo: true }
  ]
};

export function Reviews() {
  const [summary, setSummary] = useState<ReviewSummary>({ source: "unavailable", rating: 0, count: 0, reviews: [] });
  useEffect(() => {
    let active = true;
    fetch("/api/reviews").then((response) => response.ok ? response.json() : { source: "unavailable" }).then((data) => {
      if (!active) return;
      if (data.source === "google" && typeof data.rating === "number") setSummary({ source: "google", rating: data.rating, count: data.count ?? 0, reviews: data.reviews ?? [] });
      else if (process.env.NODE_ENV === "development") setSummary(demoReviews);
    }).catch(() => { if (active && process.env.NODE_ENV === "development") setSummary(demoReviews); });
    return () => { active = false; };
  }, []);

  return (
    <section className="bg-[#f8f0e4] py-20 sm:py-28" aria-labelledby="reviews-title"><div className="section-shell"><Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><span className="eyebrow"><MessageSquareQuote size={14}/> Recenzii</span><h2 id="reviews-title" className="section-title mt-5">Ce spun clienții.</h2></div>{summary.source === "google" && <a href="#locatie" className="button-secondary">Vezi locația</a>}</Reveal>{summary.source === "unavailable" ? <Reveal className="mt-8 rounded-[1.75rem] border border-dashed border-stone-300 bg-white/70 p-8 text-center sm:p-12"><RefreshCw className="mx-auto text-saffron" size={28}/><h3 className="mt-4 font-display text-2xl font-bold text-ink">Recenziile verificate vor apărea aici.</h3><p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-stone-600">Nu sunt afișate recenzii inventate. Configurează Google Places API pentru a publica ratingul și recenziile reale, conform permisiunilor API.</p></Reveal> : <><div className={`mt-8 flex items-center gap-5 rounded-2xl p-5 ${summary.source === "demo" ? "border border-dashed border-saffron/60 bg-[#fff4e4]" : "bg-white shadow-sm"}`}><div><p className="font-display text-4xl font-bold text-ink">{summary.rating.toFixed(1)}</p><p className="text-xs font-bold uppercase tracking-wider text-stone-500">din 5</p></div><div><Stars rating={summary.rating}/><p className="mt-1 text-sm text-stone-600">{summary.count} {summary.count === 1 ? "recenzie" : "recenzii"}</p></div>{summary.source === "demo" && <span className="ml-auto rounded-full bg-saffron/15 px-3 py-1.5 text-xs font-extrabold text-[#9b5d13]">DATE DEMONSTRATIVE</span>}</div><div className="mt-5 grid gap-4 lg:grid-cols-3">{summary.reviews.slice(0, 3).map((review, index) => <Reveal key={`${review.author}-${index}`} className="h-full"><article className="flex h-full flex-col rounded-[1.5rem] bg-white p-6 shadow-sm"><Stars rating={review.rating}/><blockquote className="mt-5 font-display text-xl font-bold leading-7 text-ink">“{review.text}”</blockquote><footer className="mt-auto flex items-center justify-between pt-6 text-sm"><span className="font-extrabold text-stone-700">{review.author}</span><span className="text-stone-500">{review.relativeTime}</span></footer></article></Reveal>)}</div></>}</div></section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { restaurant } from "@/data/restaurant";

let loadingPromise: Promise<void> | undefined;

function loadGoogleMaps(apiKey: string) {
  if (window.google?.maps) return Promise.resolve();
  if (loadingPromise) return loadingPromise;
  loadingPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&v=weekly`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Google Maps failed to load"));
    document.head.appendChild(script);
  });
  return loadingPromise;
}

export function GoogleMap({ apiKey }: { apiKey: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    loadGoogleMaps(apiKey).then(() => {
      if (!active || !ref.current) return;
      const position = { lat: restaurant.coordinates.latitude, lng: restaurant.coordinates.longitude };
      const map = new window.google.maps.Map(ref.current, { center: position, zoom: 17, mapTypeControl: false, streetViewControl: false, fullscreenControl: false, gestureHandling: "cooperative" });
      new window.google.maps.Marker({ map, position, title: restaurant.name });
    }).catch(() => active && setError(true));
    return () => { active = false; };
  }, [apiKey]);
  if (error) return <div className="grid h-full min-h-[360px] place-items-center bg-[#f4e6d2] px-6 text-center text-sm font-bold text-stone-500">Harta Google nu a putut fi încărcată. Verifică cheia API și restricțiile de domeniu.</div>;
  return <div ref={ref} className="h-full min-h-[360px] w-full" aria-label={`Hartă interactivă: ${restaurant.name}`} role="application" />;
}

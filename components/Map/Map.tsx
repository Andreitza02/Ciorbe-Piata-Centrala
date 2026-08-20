"use client";

import dynamic from "next/dynamic";
import { restaurant } from "@/data/restaurant";

const LeafletMap = dynamic(() => import("./LeafletMap").then((module) => module.LeafletMap), { ssr: false, loading: () => <MapLoading /> });
const GoogleMap = dynamic(() => import("./GoogleMap").then((module) => module.GoogleMap), { ssr: false, loading: () => <MapLoading /> });

function MapLoading() { return <div className="grid h-full min-h-[360px] place-items-center bg-[#f4e6d2] text-sm font-bold text-stone-500">Se încarcă harta…</div>; }

/** Uses Google Maps only when the public Maps JavaScript key is supplied. */
export function Map() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  return apiKey ? <GoogleMap apiKey={apiKey} /> : <LeafletMap latitude={restaurant.coordinates.latitude} longitude={restaurant.coordinates.longitude} name={restaurant.name} />;
}

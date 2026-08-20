import type { MenuCategory, MenuItem } from "@/types";

/**
 * DEVELOPMENT DEMO DATA ONLY. Replace these entries with the restaurant's
 * verified menu before publishing. Keeping this data here makes edits simple.
 */
export const menuCategories: MenuCategory[] = [
  "Ciorbe",
  "Supe",
  "Feluri principale",
  "Garnituri",
  "Extra",
  "Băuturi"
];

export const menuItems: MenuItem[] = [
  { id: "perisoare", category: "Ciorbe", name: "Ciorbă de perișoare", description: "O porție caldă, servită cu verdeață.", price: 24, image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80", isDemo: true },
  { id: "burta", category: "Ciorbe", name: "Ciorbă de burtă", description: "Text demonstrativ — compoziția se confirmă în meniu.", price: 25, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80", isDemo: true },
  { id: "fasole", category: "Ciorbe", name: "Ciorbă de fasole", description: "Text demonstrativ — preparat de actualizat.", price: 23, image: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=900&q=80", isDemo: true },
  { id: "pui", category: "Supe", name: "Supă de pui cu tăiței", description: "Text demonstrativ — porția și ingredientele se confirmă.", price: 21, image: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=900&q=80", isDemo: true },
  { id: "legume", category: "Supe", name: "Supă de legume", description: "Text demonstrativ — preparat de actualizat.", price: 19, isDemo: true },
  { id: "tocanita", category: "Feluri principale", name: "Tocăniță de casă", description: "Text demonstrativ — disponibilitatea se confirmă la locație.", price: 32, image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80", isDemo: true },
  { id: "snitel", category: "Feluri principale", name: "Șnițel cu garnitură", description: "Text demonstrativ — preparat de actualizat.", price: 34, isDemo: true },
  { id: "cartofi", category: "Garnituri", name: "Cartofi copți", description: "Text demonstrativ — garnitură de actualizat.", price: 10, isDemo: true },
  { id: "orez", category: "Garnituri", name: "Orez cu legume", description: "Text demonstrativ — garnitură de actualizat.", price: 10, isDemo: true },
  { id: "paine", category: "Extra", name: "Pâine", description: "Text demonstrativ — produs de actualizat.", price: 2, isDemo: true },
  { id: "smantana", category: "Extra", name: "Smântână", description: "Text demonstrativ — produs de actualizat.", price: 3, isDemo: true },
  { id: "apa", category: "Băuturi", name: "Apă plată", description: "Text demonstrativ — produs de actualizat.", price: 7, isDemo: true },
  { id: "limonada", category: "Băuturi", name: "Limonadă", description: "Text demonstrativ — produs de actualizat.", price: 12, isDemo: true }
];

export const featuredSoups = menuItems.filter((item) => item.category === "Ciorbe").slice(0, 3);

/** Development-only stock imagery. Replace with licensed restaurant photographs. */
export const galleryImages = [
  { src: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80", alt: "Bol cu supă, fotografie demonstrativă", span: "md:col-span-2 md:row-span-2" },
  { src: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=900&q=80", alt: "Masă cu preparate, fotografie demonstrativă", span: "" },
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80", alt: "Preparat cald, fotografie demonstrativă", span: "" },
  { src: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=80", alt: "Ingrediente proaspete, fotografie demonstrativă", span: "" },
  { src: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80", alt: "Mâncare servită la masă, fotografie demonstrativă", span: "" }
] as const;

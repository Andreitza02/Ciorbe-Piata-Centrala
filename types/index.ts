export type MenuCategory = "Ciorbe" | "Supe" | "Feluri principale" | "Garnituri" | "Extra" | "Băuturi";

export type MenuItem = {
  id: string;
  category: MenuCategory;
  name: string;
  description: string;
  price: number;
  image?: string;
  isDemo: true;
};

export type Review = {
  author: string;
  rating: number;
  text: string;
  relativeTime: string;
  isDemo?: boolean;
};

export type ReviewSummary = {
  rating: number;
  count: number;
  reviews: Review[];
  source: "google" | "demo" | "unavailable";
};

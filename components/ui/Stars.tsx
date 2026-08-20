import { Star } from "lucide-react";

export function Stars({ rating, className = "" }: { rating: number; className?: string }) {
  return (
    <div className={`flex items-center gap-0.5 text-saffron ${className}`} aria-label={`${rating} din 5 stele`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} size={16} fill={index < Math.round(rating) ? "currentColor" : "none"} strokeWidth={2.2} />
      ))}
    </div>
  );
}

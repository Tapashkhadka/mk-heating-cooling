import { Star, StarHalf } from "lucide-react";

export const StarRating = ({ count }: { count: number }) => {
  const fullStars = Math.floor(count);
  const hasHalf = count % 1 >= 0.5;

  return (
    <div className="flex gap-1">
      {Array.from({ length: fullStars }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      ))}
      {hasHalf && (
        <StarHalf className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      )}
    </div>
  );
};

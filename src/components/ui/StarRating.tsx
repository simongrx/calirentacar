import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number; // 1-5
  className?: string;
}

/** Row of 5 stars, filled up to `rating`. */
export function StarRating({ rating, className = '' }: StarRatingProps) {
  return (
    <div
      className={`flex gap-0.5 ${className}`}
      role="img"
      aria-label={`${rating} de 5 estrellas`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-5 w-5 ${
            i < rating
              ? 'fill-yellow-accent text-yellow-accent'
              : 'fill-gray-border text-gray-border'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

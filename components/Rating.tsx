interface RatingProps {
  value: number;
  reviewsCount?: number;
}

export default function Rating({ value, reviewsCount }: RatingProps) {
  const stars = Math.round(value);

  return (
    <div className="flex items-center gap-1">
      <span className="text-sm">★</span>
      <span className="text-sm font-medium text-zinc-800">{value.toFixed(1)}</span>
      {reviewsCount !== undefined && (
        <span className="text-sm text-zinc-500 ml-1">({reviewsCount} reseñas)</span>
      )}
    </div>
  );
}
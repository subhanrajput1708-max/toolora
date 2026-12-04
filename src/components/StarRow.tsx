import { Star } from 'lucide-react';

export function StarRow({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const cls = size === 'md' ? 'w-5 h-5' : 'w-4 h-4';
  const rounded = Math.round(rating);
  return (
    <div className="inline-flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${cls} ${
            star <= rounded
              ? 'fill-[#F59E0B] text-[#F59E0B]'
              : 'fill-transparent text-[#94A8C0] dark:text-[#4F6B8E]'
          }`}
        />
      ))}
    </div>
  );
}

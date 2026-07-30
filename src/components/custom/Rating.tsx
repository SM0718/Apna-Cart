import { Star, StarHalf } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatRating } from '@/lib/formatters';

interface RatingProps {
  value: number;
  count?: number;
  size?: 'sm' | 'md';
  showCount?: boolean;
  className?: string;
}

export default function Rating({
  value,
  count,
  size = 'sm',
  showCount = true,
  className,
}: RatingProps) {
  const fullStars = Math.floor(value);
  const hasHalf = value - fullStars >= 0.3;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className={cn('inline-flex items-center gap-1.5', className)}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star
            key={`full-${i}`}
            className={cn('fill-amber-400 text-amber-400', size === 'sm' ? 'h-3 w-3' : 'h-4 w-4')}
          />
        ))}
        {hasHalf && (
          <StarHalf
            className={cn('fill-amber-400 text-amber-400', size === 'sm' ? 'h-3 w-3' : 'h-4 w-4')}
          />
        )}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <Star
            key={`empty-${i}`}
            className={cn('text-muted-foreground/30', size === 'sm' ? 'h-3 w-3' : 'h-4 w-4')}
          />
        ))}
      </div>
      <span className={cn('text-muted-foreground', size === 'sm' ? 'text-xs' : 'text-sm')}>
        {formatRating(value)}
        {showCount && count !== undefined && ` (${count})`}
      </span>
    </div>
  );
}

import type { Product } from '@/types/product';
import ProductCard from './ProductCard';
import { cn } from '@/lib/utils';

interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4;
  loading?: boolean;
  skeletonCount?: number;
  className?: string;
}

function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[4/5] rounded-xl bg-muted" />
      <div className="mt-3 space-y-2">
        <div className="h-3 w-16 rounded bg-muted" />
        <div className="h-4 w-3/4 rounded bg-muted" />
        <div className="h-3 w-20 rounded bg-muted" />
        <div className="h-4 w-24 rounded bg-muted" />
      </div>
    </div>
  );
}

export default function ProductGrid({
  products,
  columns = 4,
  loading,
  skeletonCount = 8,
  className,
}: ProductGridProps) {
  if (loading) {
    return (
      <div
        className={cn(
          'grid gap-4 md:gap-6',
          {
            'grid-cols-2 md:grid-cols-3 lg:grid-cols-4': columns === 4,
            'grid-cols-2 md:grid-cols-3': columns === 3,
            'grid-cols-2': columns === 2,
          },
          className,
        )}
      >
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'grid gap-4 md:gap-6',
        {
          'grid-cols-2 md:grid-cols-3 lg:grid-cols-4': columns === 4,
          'grid-cols-2 md:grid-cols-3': columns === 3,
          'grid-cols-2': columns === 2,
        },
        className,
      )}
    >
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}

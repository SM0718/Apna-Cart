import { useState } from 'react';
import { useNavigate, useSearch } from '@tanstack/react-router';
import { Search, X } from 'lucide-react';
import { useSearchProducts } from '@/hooks/useQueryHooks';
import { useDebounce } from '@/hooks/useCountdown';
import ProductGrid from '@/features/product/ProductGrid';

export default function SearchPage() {
  const navigate = useNavigate();
  const search = useSearch({ from: '/search' }) as { q?: string };
  const [input, setInput] = useState(search.q || '');
  const debounced = useDebounce(input, 300);
  const { data, isLoading } = useSearchProducts(debounced);

  const handleSearch = () => {
    if (input.trim()) {
      navigate({ to: '/search', search: { q: input.trim() } as any });
    }
  };

  return (
    <div className="pt-20 md:pt-24">
      <div className="container py-8 md:py-12">
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search products..."
              className="w-full h-14 pl-12 pr-12 bg-transparent border-b-2 border-foreground/20 focus:border-foreground text-xl outline-none transition-colors"
              autoFocus
            />
            {input && (
              <button
                onClick={() => setInput('')}
                className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 md:mt-12">
          {debounced && (
            <p className="text-sm text-muted-foreground mb-6">
              {data?.length || 0} results for "
              <span className="text-foreground font-medium">{debounced}</span>"
            </p>
          )}
          {data && data.length === 0 ? (
            <div className="text-center py-16">
              <Search className="mx-auto h-12 w-12 text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground font-medium">No results found</p>
              <p className="text-sm text-muted-foreground/60 mt-1">
                Try different keywords or browse our categories.
              </p>
            </div>
          ) : (
            <ProductGrid products={data || []} loading={isLoading} columns={4} skeletonCount={8} />
          )}
        </div>
      </div>
    </div>
  );
}

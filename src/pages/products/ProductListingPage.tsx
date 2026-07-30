import { useState } from 'react';
import { useNavigate, useSearch } from '@tanstack/react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, Grid3X3, List, ChevronDown, X } from 'lucide-react';
import { useProducts } from '@/hooks/useQueryHooks';
import { categories } from '@/data/categories';
import { brands } from '@/data/brands';
import ProductGrid from '@/features/product/ProductGrid';
import Breadcrumb from '@/components/custom/Breadcrumb';
import { cn } from '@/lib/utils';

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Highest Rated', value: 'rating' },
];

const priceRanges = [
  { label: 'Under ₹5,000', min: 0, max: 5000 },
  { label: '₹5,000 - ₹15,000', min: 5000, max: 15000 },
  { label: '₹15,000 - ₹30,000', min: 15000, max: 30000 },
  { label: 'Above ₹30,000', min: 30000, max: Infinity },
];

export default function ProductListingPage() {
  const navigate = useNavigate();
  const search = useSearch({ from: '/products' }) as Record<string, string | undefined>;
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const activeCategory = search.category || '';
  const activeBrand = search.brand || '';
  const activeSort = search.sort || 'newest';
  const activePrice = search.price || '';

  const { data, isLoading } = useProducts({
    category: activeCategory,
    brand: activeBrand,
    sort: activeSort,
    minPrice: activePrice ? Number(activePrice.split('-')[0]) : undefined,
    maxPrice: activePrice ? Number(activePrice.split('-')[1]) : undefined,
  });

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(window.location.search);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    navigate({ to: '/products', search: params.toString() as any });
  };

  const clearFilters = () => navigate({ to: '/products' });

  const activeFiltersCount = [activeCategory, activeBrand, activePrice].filter(Boolean).length;

  return (
    <div className="pt-20 md:pt-24">
      <div className="container py-6">
        <Breadcrumb items={[{ label: 'Products' }]} />
      </div>

      <div className="container pb-12 md:pb-20">
        <div className="flex items-start gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-64 shrink-0 space-y-6">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold">Categories</h3>
              <div className="space-y-1">
                <button
                  onClick={() => updateFilter('category', '')}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                    !activeCategory
                      ? 'bg-foreground/5 text-foreground font-medium'
                      : 'text-muted-foreground hover:text-foreground hover:bg-foreground/5',
                  )}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    onClick={() => updateFilter('category', cat.slug)}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                      activeCategory === cat.slug
                        ? 'bg-foreground/5 text-foreground font-medium'
                        : 'text-muted-foreground hover:text-foreground hover:bg-foreground/5',
                    )}
                  >
                    {cat.name}
                    <span className="float-right text-xs text-muted-foreground/60">
                      {cat.productCount}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold">Price Range</h3>
              <div className="space-y-1">
                {priceRanges.map((range) => (
                  <button
                    key={range.label}
                    onClick={() => updateFilter('price', `${range.min}-${range.max}`)}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                      activePrice === `${range.min}-${range.max}`
                        ? 'bg-foreground/5 text-foreground font-medium'
                        : 'text-muted-foreground hover:text-foreground hover:bg-foreground/5',
                    )}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold">Brands</h3>
              <div className="space-y-1">
                {brands.slice(0, 6).map((brand) => (
                  <button
                    key={brand.slug}
                    onClick={() => updateFilter('brand', brand.slug)}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                      activeBrand === brand.slug
                        ? 'bg-foreground/5 text-foreground font-medium'
                        : 'text-muted-foreground hover:text-foreground hover:bg-foreground/5',
                    )}
                  >
                    {brand.name}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-lg border border-border/50 text-sm hover:bg-foreground/5 transition-colors"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-background text-[10px] font-medium">
                      {activeFiltersCount}
                    </span>
                  )}
                </button>
                <p className="text-sm text-muted-foreground">{data?.total || 0} Products</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden md:flex items-center border border-border/50 rounded-lg">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={cn(
                      'p-1.5 transition-colors rounded-l-lg',
                      viewMode === 'grid' ? 'bg-foreground/5' : '',
                    )}
                    aria-label="Grid view"
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={cn(
                      'p-1.5 transition-colors rounded-r-lg',
                      viewMode === 'list' ? 'bg-foreground/5' : '',
                    )}
                    aria-label="List view"
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>

                <div className="relative">
                  <select
                    value={activeSort}
                    onChange={(e) => updateFilter('sort', e.target.value)}
                    className="appearance-none px-3 py-2 pr-8 rounded-lg border border-border/50 text-sm bg-background cursor-pointer outline-none focus:border-foreground/30 transition-colors"
                  >
                    {sortOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Active filters */}
            {activeFiltersCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {activeCategory && (
                  <button
                    onClick={() => updateFilter('category', '')}
                    className="flex items-center gap-1 px-3 py-1 rounded-full bg-foreground/5 text-xs font-medium hover:bg-foreground/10 transition-colors"
                  >
                    {categories.find((c) => c.slug === activeCategory)?.name}{' '}
                    <X className="h-3 w-3" />
                  </button>
                )}
                {activeBrand && (
                  <button
                    onClick={() => updateFilter('brand', '')}
                    className="flex items-center gap-1 px-3 py-1 rounded-full bg-foreground/5 text-xs font-medium hover:bg-foreground/10 transition-colors"
                  >
                    {brands.find((b) => b.slug === activeBrand)?.name} <X className="h-3 w-3" />
                  </button>
                )}
                <button
                  onClick={clearFilters}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors px-2"
                >
                  Clear all
                </button>
              </div>
            )}

            {data?.data.length === 0 && !isLoading ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground font-medium">No products found</p>
                <p className="text-sm text-muted-foreground/60 mt-1">Try adjusting your filters</p>
                <button onClick={clearFilters} className="mt-4 text-sm text-accent hover:underline">
                  Clear all filters
                </button>
              </div>
            ) : (
              <ProductGrid
                products={data?.data || []}
                loading={isLoading}
                columns={viewMode === 'grid' ? 3 : 2}
                skeletonCount={6}
              />
            )}

            {data && data.total > 12 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                {Array.from({ length: Math.ceil(data.total / 12) }).map((_, i) => (
                  <button
                    key={i}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors hover:bg-foreground/5 data-[active=true]:bg-foreground data-[active=true]:text-background"
                    data-active={i === 0}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 bottom-0 z-[60] w-80 max-w-[85vw] bg-background border-r border-border/50 shadow-2xl overflow-y-auto p-6 lg:hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold">Filters</h3>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 rounded-lg hover:bg-foreground/5"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="text-sm text-muted-foreground">Filter options here</p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
